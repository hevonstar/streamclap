'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Identity } from '@clockworklabs/spacetimedb-sdk'
import * as moduleBindings from '../spacetime_module_bindings'
import type { 
  Submission, 
  QueueEntry, 
  PlayerState, 
  Spotlight, 
  Reviewer,
  PlaybackStatus,
  SubmissionStatus,
  QueueEntryStatus,
  PaymentPurpose
} from '../spacetime_module_bindings'

type DbConnection = moduleBindings.DbConnection
type EventContext = moduleBindings.EventContext

interface SpacetimeDBState {
  connected: boolean
  identity: Identity | null
  statusMessage: string
  submissions: ReadonlyMap<string, Submission>
  queue: ReadonlyMap<string, QueueEntry>
  playerState: PlayerState | null
  spotlights: ReadonlyMap<string, Spotlight>
  isReviewer: boolean
  connection: DbConnection | null
}

interface SpacetimeDBActions {
  submitTrack: (data: {
    artistName: string
    trackTitle: string
    description: string
    genre: string
    durationSecs: number
    soundcloudUrl: string
    spotifyUrl: string
    appleMusicUrl: string
    youtubeUrl: string
    bandcampUrl: string
    otherUrl: string
    twitterUrl: string
    instagramUrl: string
    tiktokUrl: string
    websiteUrl: string
    fileUploadKey: string
    fileUrl: string
    fileMime: string
    fileSizeBytes: number
  }) => void
  registerAsReviewer: (displayName: string) => void
  acceptSubmissionToQueue: (submissionId: bigint, priority: number) => void
  playNext: () => void
  skipCurrent: () => void
  featureInSpotlight: (submissionId: bigint, message: string) => void
  recordPayment: (data: {
    amountCents: bigint
    currency: string
    provider: string
    providerTxId: string
    purpose: PaymentPurpose
    submissionId: bigint
    positionId: bigint
    note: string
  }) => void
}

export function useSpacetimeDB(): SpacetimeDBState & SpacetimeDBActions {
  const [connected, setConnected] = useState(false)
  const [identity, setIdentity] = useState<Identity | null>(null)
  const [statusMessage, setStatusMessage] = useState('Connecting to STREAMCLAP...')
  const [submissions, setSubmissions] = useState<ReadonlyMap<string, Submission>>(new Map())
  const [queue, setQueue] = useState<ReadonlyMap<string, QueueEntry>>(new Map())
  const [playerState, setPlayerState] = useState<PlayerState | null>(null)
  const [spotlights, setSpotlights] = useState<ReadonlyMap<string, Spotlight>>(new Map())
  const [isReviewer, setIsReviewer] = useState(false)

  const connectionRef = useRef<DbConnection | null>(null)

  const subscribeToTables = useCallback(() => {
    if (!connectionRef.current) return

    const queries = [
      'SELECT * FROM submission',
      'SELECT * FROM playback_queue',
      'SELECT * FROM player_state',
      'SELECT * FROM spotlight',
      'SELECT * FROM reviewer'
    ]

    connectionRef.current
      .subscriptionBuilder()
      .onApplied(() => {
        console.log('STREAMCLAP subscription applied')
        processInitialCache()
      })
      .onError((error: Error) => {
        console.error('STREAMCLAP subscription error:', error)
        setStatusMessage(`Connection Error: ${error.message}`)
      })
      .subscribe(queries)
  }, [])

  const processInitialCache = useCallback(() => {
    if (!connectionRef.current) return

    // Process submissions
    const submissionMap = new Map<string, Submission>()
    for (const submission of connectionRef.current.db.submission.iter()) {
      submissionMap.set(submission.submissionId.toString(), submission)
    }
    setSubmissions(submissionMap)

    // Process queue
    const queueMap = new Map<string, QueueEntry>()
    for (const entry of connectionRef.current.db.playbackQueue.iter()) {
      queueMap.set(entry.positionId.toString(), entry)
    }
    setQueue(queueMap)

    // Process player state
    const state = connectionRef.current.db.playerState.singletonId().find(1)
    if (state) {
      setPlayerState(state)
    }

    // Process spotlights
    const spotlightMap = new Map<string, Spotlight>()
    for (const spotlight of connectionRef.current.db.spotlight.iter()) {
      if (spotlight.active) {
        spotlightMap.set(spotlight.spotlightId.toString(), spotlight)
      }
    }
    setSpotlights(spotlightMap)

    // Check if current user is reviewer
    if (identity) {
      const reviewer = connectionRef.current.db.reviewer.identity().find(identity)
      setIsReviewer(!!reviewer)
    }
  }, [identity])

  const registerTableCallbacks = useCallback((currentIdentity: Identity) => {
    if (!connectionRef.current) return

    // Submission callbacks
    connectionRef.current.db.submission.onInsert((ctx: EventContext | undefined, submission: Submission) => {
      setSubmissions(prev => new Map(prev).set(submission.submissionId.toString(), submission))
    })

    connectionRef.current.db.submission.onUpdate((ctx: EventContext | undefined, _old: Submission, submission: Submission) => {
      setSubmissions(prev => new Map(prev).set(submission.submissionId.toString(), submission))
    })

    // Queue callbacks
    connectionRef.current.db.playbackQueue.onInsert((ctx: EventContext | undefined, entry: QueueEntry) => {
      setQueue(prev => new Map(prev).set(entry.positionId.toString(), entry))
    })

    connectionRef.current.db.playbackQueue.onUpdate((ctx: EventContext | undefined, _old: QueueEntry, entry: QueueEntry) => {
      setQueue(prev => new Map(prev).set(entry.positionId.toString(), entry))
    })

    connectionRef.current.db.playbackQueue.onDelete((ctx: EventContext, entry: QueueEntry) => {
      setQueue(prev => {
        const newMap = new Map(prev)
        newMap.delete(entry.positionId.toString())
        return newMap
      })
    })

    // Player state callbacks
    connectionRef.current.db.playerState.onInsert((ctx: EventContext | undefined, state: PlayerState) => {
      setPlayerState(state)
    })

    connectionRef.current.db.playerState.onUpdate((ctx: EventContext | undefined, _old: PlayerState, state: PlayerState) => {
      setPlayerState(state)
    })

    // Spotlight callbacks
    connectionRef.current.db.spotlight.onInsert((ctx: EventContext | undefined, spotlight: Spotlight) => {
      if (spotlight.active) {
        setSpotlights(prev => new Map(prev).set(spotlight.spotlightId.toString(), spotlight))
      }
    })

    connectionRef.current.db.spotlight.onUpdate((ctx: EventContext | undefined, _old: Spotlight, spotlight: Spotlight) => {
      if (spotlight.active) {
        setSpotlights(prev => new Map(prev).set(spotlight.spotlightId.toString(), spotlight))
      } else {
        setSpotlights(prev => {
          const newMap = new Map(prev)
          newMap.delete(spotlight.spotlightId.toString())
          return newMap
        })
      }
    })

    // Reviewer callbacks
    connectionRef.current.db.reviewer.onInsert((ctx: EventContext | undefined, reviewer: Reviewer) => {
      if (reviewer.identity.toHexString() === currentIdentity.toHexString()) {
        setIsReviewer(true)
      }
    })
  }, [])

  useEffect(() => {
    if (connectionRef.current) {
      return
    }

    const dbHost = 'wss://maincloud.spacetimedb.com'
    const dbName = process.env.NEXT_PUBLIC_SPACETIME_MODULE_NAME || 'streamclap_module'

    const onConnect = (connection: DbConnection, id: Identity, token: string) => {
      console.log('Connected to STREAMCLAP!')
      connectionRef.current = connection
      setIdentity(id)
      setConnected(true)
      localStorage.setItem('auth_token', token)
      setStatusMessage(`Connected as ${id.toHexString().substring(0, 8)}...`)

      subscribeToTables()
      registerTableCallbacks(id)
    }

    const onDisconnect = (ctx: any, reason?: Error | null) => {
      const reasonStr = reason ? reason.message : 'Connection lost'
      console.log('Disconnected from STREAMCLAP:', reasonStr)
      setStatusMessage(`Disconnected: ${reasonStr}`)
      connectionRef.current = null
      setIdentity(null)
      setConnected(false)
      setIsReviewer(false)
    }

    moduleBindings.DbConnection.builder()
      .withUri(dbHost)
      .withModuleName(dbName)
      .withToken(localStorage.getItem('auth_token') || '')
      .onConnect(onConnect)
      .onDisconnect(onDisconnect)
      .build()
  }, [subscribeToTables, registerTableCallbacks])

  // Action functions
  const submitTrack = useCallback((data: {
    artistName: string
    trackTitle: string
    description: string
    genre: string
    durationSecs: number
    soundcloudUrl: string
    spotifyUrl: string
    appleMusicUrl: string
    youtubeUrl: string
    bandcampUrl: string
    otherUrl: string
    twitterUrl: string
    instagramUrl: string
    tiktokUrl: string
    websiteUrl: string
    fileUploadKey: string
    fileUrl: string
    fileMime: string
    fileSizeBytes: number
  }) => {
    if (!connectionRef.current || !connected) return

    connectionRef.current.reducers.submitTrack(
      data.artistName,
      data.trackTitle,
      data.description,
      data.genre,
      data.durationSecs,
      data.soundcloudUrl,
      data.spotifyUrl,
      data.appleMusicUrl,
      data.youtubeUrl,
      data.bandcampUrl,
      data.otherUrl,
      data.twitterUrl,
      data.instagramUrl,
      data.tiktokUrl,
      data.websiteUrl,
      data.fileUploadKey,
      data.fileUrl,
      data.fileMime,
      BigInt(data.fileSizeBytes)
    )
  }, [connected])

  const registerAsReviewer = useCallback((displayName: string) => {
    if (!connectionRef.current || !connected) return
    connectionRef.current.reducers.registerReviewer(displayName)
  }, [connected])

  const acceptSubmissionToQueue = useCallback((submissionId: bigint, priority: number) => {
    if (!connectionRef.current || !connected || !isReviewer) return
    connectionRef.current.reducers.acceptSubmissionToQueue(submissionId, priority)
  }, [connected, isReviewer])

  const playNext = useCallback(() => {
    if (!connectionRef.current || !connected || !isReviewer) return
    connectionRef.current.reducers.playNext()
  }, [connected, isReviewer])

  const skipCurrent = useCallback(() => {
    if (!connectionRef.current || !connected || !isReviewer) return
    connectionRef.current.reducers.skipCurrent()
  }, [connected, isReviewer])

  const featureInSpotlight = useCallback((submissionId: bigint, message: string) => {
    if (!connectionRef.current || !connected || !isReviewer) return
    connectionRef.current.reducers.featureInSpotlight(submissionId, message)
  }, [connected, isReviewer])

  const recordPayment = useCallback((data: {
    amountCents: bigint
    currency: string
    provider: string
    providerTxId: string
    purpose: PaymentPurpose
    submissionId: bigint
    positionId: bigint
    note: string
  }) => {
    if (!connectionRef.current || !connected) return
    connectionRef.current.reducers.recordPayment(
      data.amountCents,
      data.currency,
      data.provider,
      data.providerTxId,
      data.purpose,
      data.submissionId,
      data.positionId,
      data.note
    )
  }, [connected])

  return {
    connected,
    identity,
    statusMessage,
    submissions,
    queue,
    playerState,
    spotlights,
    isReviewer,
    connection: connectionRef.current,
    submitTrack,
    registerAsReviewer,
    acceptSubmissionToQueue,
    playNext,
    skipCurrent,
    featureInSpotlight,
    recordPayment
  }
}