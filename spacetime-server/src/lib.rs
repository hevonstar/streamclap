// SpacetimeDB imports must be at the top
use spacetimedb::{table, reducer, ReducerContext, Identity, Table, Timestamp, SpacetimeType};

// ----------------------
// Custom Types
// ----------------------

#[derive(SpacetimeType, Clone, Debug, PartialEq)]
pub enum SubmissionStatus {
    Pending,
    CurrentlyPlaying,
    Played,
}

#[derive(SpacetimeType, Clone, Debug, PartialEq)]
pub enum QueueEntryStatus {
    Queued,
    Playing,
    Played,
    Skipped,
}

#[derive(SpacetimeType, Clone, Debug, PartialEq)]
pub enum PlaybackStatus {
    Stopped,
    Playing,
    Paused,
}

#[derive(SpacetimeType, Clone, Debug, PartialEq)]
pub enum PaymentPurpose {
    Skip,
    Tip,
    Spotlight,
}

// ----------------------
// Tables
// ----------------------

#[table(name = submission, public)]
#[derive(Clone)]
pub struct Submission {
    #[primary_key]
    #[auto_inc]
    submission_id: u64,
    submitter: Identity,
    artist_name: String,
    track_title: String,
    description: String,
    genre: String,
    duration_secs: u32,

    // Streaming/music platform links (empty string if not provided)
    soundcloud_url: String,
    spotify_url: String,
    apple_music_url: String,
    youtube_url: String,
    bandcamp_url: String,
    other_url: String,

    // Social media links (empty string if not provided)
    twitter_url: String,
    instagram_url: String,
    tiktok_url: String,
    website_url: String,

    // File upload handling (empty if not provided)
    file_upload_key: String,
    file_url: String,
    file_mime: String,
    file_size_bytes: u64,

    uploaded_at: Timestamp,
    status: SubmissionStatus,
    skip_count: u32,
    featured: bool,
}

#[table(name = playback_queue, public)]
#[derive(Clone)]
pub struct QueueEntry {
    #[primary_key]
    #[auto_inc]
    position_id: u64,
    submission_id: u64,
    added_by: Identity,
    added_at: Timestamp,
    status: QueueEntryStatus,
    // Higher priority appears sooner when selecting next
    priority: i32,
}

#[table(name = player_state, public)]
#[derive(Clone)]
pub struct PlayerState {
    #[primary_key]
    singleton_id: u8, // always 1
    current_position_id: u64,   // 0 if none
    current_submission_id: u64, // 0 if none
    playback_status: PlaybackStatus,
    started_at: Timestamp,
    position_seconds: u32,
}

#[table(name = payment, public)]
#[derive(Clone)]
pub struct Payment {
    #[primary_key]
    #[auto_inc]
    payment_id: u64,
    payer: Identity,
    amount_cents: u64,
    currency: String,
    provider: String,
    provider_tx_id: String,
    created_at: Timestamp,
    purpose: PaymentPurpose,
    // Optional linkage (0 if not linked)
    submission_id: u64,
    position_id: u64,
    note: String,
}

#[table(name = spotlight, public)]
#[derive(Clone)]
pub struct Spotlight {
    #[primary_key]
    #[auto_inc]
    spotlight_id: u64,
    submission_id: u64,
    featured_by: Identity,
    featured_at: Timestamp,
    message: String,
    active: bool,
}

#[table(name = reviewer, public)]
#[derive(Clone)]
pub struct Reviewer {
    #[primary_key]
    identity: Identity,
    display_name: String,
}

#[table(name = promotion_post, public)]
#[derive(Clone)]
pub struct PromotionPost {
    #[primary_key]
    #[auto_inc]
    post_id: u64,
    submission_id: u64,
    platform: String, // e.g., "twitter", "instagram"
    content: String,
    created_by: Identity,
    created_at: Timestamp,
    published: bool,
}

// ----------------------
// Helpers (internal)
// ----------------------

fn is_reviewer(ctx: &ReducerContext) -> bool {
    ctx.db.reviewer().identity().find(&ctx.sender).is_some()
}

fn get_player_state(ctx: &ReducerContext) -> PlayerState {
    if let Some(state) = ctx.db.player_state().singleton_id().find(1u8) {
        state
    } else {
        // Create default state if missing
        let state = PlayerState {
            singleton_id: 1u8,
            current_position_id: 0,
            current_submission_id: 0,
            playback_status: PlaybackStatus::Stopped,
            started_at: ctx.timestamp,
            position_seconds: 0,
        };
        ctx.db.player_state().insert(state.clone());
        state
    }
}

// ----------------------
// Lifecycle Reducers
// ----------------------

#[reducer(init)]
pub fn init(ctx: &ReducerContext) -> Result<(), String> {
    if ctx.db.player_state().count() == 0 {
        let state = PlayerState {
            singleton_id: 1u8,
            current_position_id: 0,
            current_submission_id: 0,
            playback_status: PlaybackStatus::Stopped,
            started_at: ctx.timestamp,
            position_seconds: 0,
        };
        ctx.db.player_state().insert(state);
    }

    spacetimedb::log::info!("STREAMCLAP module initialized");
    Ok(())
}

#[reducer(client_connected)]
pub fn identity_connected(ctx: &ReducerContext) {
    spacetimedb::log::info!("Client connected: {}", ctx.sender);
}

#[reducer(client_disconnected)]
pub fn identity_disconnected(ctx: &ReducerContext) {
    spacetimedb::log::info!("Client disconnected: {}", ctx.sender);
}

// ----------------------
// Submission and Upload Reducers
// ----------------------

#[reducer]
pub fn submit_track(
    ctx: &ReducerContext,
    artist_name: String,
    track_title: String,
    description: String,
    genre: String,
    duration_secs: u32,

    soundcloud_url: String,
    spotify_url: String,
    apple_music_url: String,
    youtube_url: String,
    bandcamp_url: String,
    other_url: String,

    twitter_url: String,
    instagram_url: String,
    tiktok_url: String,
    website_url: String,

    file_upload_key: String,
    file_url: String,
    file_mime: String,
    file_size_bytes: u64,
) -> Result<(), String> {
    let new_submission = Submission {
        submission_id: 0,
        submitter: ctx.sender,
        artist_name,
        track_title,
        description,
        genre,
        duration_secs,

        soundcloud_url,
        spotify_url,
        apple_music_url,
        youtube_url,
        bandcamp_url,
        other_url,

        twitter_url,
        instagram_url,
        tiktok_url,
        website_url,

        file_upload_key,
        file_url,
        file_mime,
        file_size_bytes,

        uploaded_at: ctx.timestamp,
        status: SubmissionStatus::Pending,
        skip_count: 0,
        featured: false,
    };

    match ctx.db.submission().try_insert(new_submission) {
        Ok(row) => {
            spacetimedb::log::info!("Submission received: {}", row.submission_id);
            Ok(())
        }
        Err(e) => Err(format!("Failed to create submission: {}", e)),
    }
}

#[reducer]
pub fn attach_file_to_submission(
    ctx: &ReducerContext,
    submission_id: u64,
    file_upload_key: String,
    file_url: String,
    file_mime: String,
    file_size_bytes: u64,
) -> Result<(), String> {
    if let Some(mut sub) = ctx.db.submission().submission_id().find(submission_id) {
        // Allow submitter or reviewer to update
        if sub.submitter != ctx.sender && !is_reviewer(ctx) {
            return Err("Only the submitter or a reviewer can attach files".into());
        }

        sub.file_upload_key = file_upload_key;
        sub.file_url = file_url;
        sub.file_mime = file_mime;
        sub.file_size_bytes = file_size_bytes;
        ctx.db.submission().submission_id().update(sub);
        Ok(())
    } else {
        Err("Submission not found".into())
    }
}

// ----------------------
// Reviewer and Queue Management Reducers
// ----------------------

#[reducer]
pub fn register_reviewer(ctx: &ReducerContext, display_name: String) -> Result<(), String> {
    // Bootstrap: if no reviewers exist, anyone can register the first reviewer.
    if ctx.db.reviewer().count() == 0 || is_reviewer(ctx) {
        if ctx.db.reviewer().identity().find(&ctx.sender).is_some() {
            return Err("Reviewer already registered".into());
        }
        let row = Reviewer {
            identity: ctx.sender,
            display_name,
        };
        ctx.db.reviewer().insert(row);
        Ok(())
    } else {
        Err("Only a reviewer can register another reviewer".into())
    }
}

#[reducer]
pub fn add_to_queue(ctx: &ReducerContext, submission_id: u64, priority: i32) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can add to queue".into());
    }
    if ctx.db.submission().submission_id().find(submission_id).is_none() {
        return Err("Submission not found".into());
    }

    let entry = QueueEntry {
        position_id: 0,
        submission_id,
        added_by: ctx.sender,
        added_at: ctx.timestamp,
        status: QueueEntryStatus::Queued,
        priority,
    };

    match ctx.db.playback_queue().try_insert(entry) {
        Ok(row) => {
            spacetimedb::log::info!("Added to queue position: {}", row.position_id);
            Ok(())
        }
        Err(e) => Err(format!("Failed to add to queue: {}", e)),
    }
}

#[reducer]
pub fn move_queue_entry(ctx: &ReducerContext, position_id: u64, new_priority: i32) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can modify the queue".into());
    }
    if let Some(mut entry) = ctx.db.playback_queue().position_id().find(position_id) {
        entry.priority = new_priority;
        ctx.db.playback_queue().position_id().update(entry);
        Ok(())
    } else {
        Err("Queue entry not found".into())
    }
}

#[reducer]
pub fn remove_queue_entry(ctx: &ReducerContext, position_id: u64) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can modify the queue".into());
    }
    if ctx.db.playback_queue().position_id().find(position_id).is_some() {
        ctx.db.playback_queue().position_id().delete(position_id);
        Ok(())
    } else {
        Err("Queue entry not found".into())
    }
}

#[reducer]
pub fn set_playback_status(
    ctx: &ReducerContext,
    playback_status: PlaybackStatus,
    position_seconds: u32,
) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can control playback state".into());
    }

    if let Some(mut state) = ctx.db.player_state().singleton_id().find(1u8) {
        state.playback_status = playback_status;
        state.position_seconds = position_seconds;
        state.started_at = ctx.timestamp;
        ctx.db.player_state().singleton_id().update(state);
        Ok(())
    } else {
        Err("Player state not initialized".into())
    }
}

#[reducer]
pub fn play_next(ctx: &ReducerContext) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can control playback".into());
    }

    // Mark current playing entry as Played
    if let Some(mut state) = ctx.db.player_state().singleton_id().find(1u8) {
        if state.current_position_id != 0 {
            if let Some(mut current_entry) = ctx.db.playback_queue().position_id().find(state.current_position_id) {
                if current_entry.status == QueueEntryStatus::Playing {
                    current_entry.status = QueueEntryStatus::Played;
                    ctx.db.playback_queue().position_id().update(current_entry);
                }
            }
            // Mark submission as Played
            if state.current_submission_id != 0 {
                if let Some(mut current_sub) = ctx.db.submission().submission_id().find(state.current_submission_id) {
                    current_sub.status = SubmissionStatus::Played;
                    ctx.db.submission().submission_id().update(current_sub);
                }
            }
        }

        // Select next queued entry: highest priority then lowest position_id
        let mut chosen: Option<QueueEntry> = None;
        for entry in ctx.db.playback_queue().iter() {
            if entry.status == QueueEntryStatus::Queued {
                match &chosen {
                    None => chosen = Some(entry),
                    Some(best) => {
                        if entry.priority > best.priority
                            || (entry.priority == best.priority && entry.position_id < best.position_id)
                        {
                            chosen = Some(entry);
                        }
                    }
                }
            }
        }

        if let Some(mut next_entry) = chosen {
            // Update queue entry to Playing
            next_entry.status = QueueEntryStatus::Playing;
            let new_position_id = next_entry.position_id;
            let new_submission_id = next_entry.submission_id;
            ctx.db.playback_queue().position_id().update(next_entry);

            // Update submission status to CurrentlyPlaying
            if let Some(mut sub) = ctx.db.submission().submission_id().find(new_submission_id) {
                sub.status = SubmissionStatus::CurrentlyPlaying;
                ctx.db.submission().submission_id().update(sub);
            }

            // Update player state
            state.current_position_id = new_position_id;
            state.current_submission_id = new_submission_id;
            state.playback_status = PlaybackStatus::Playing;
            state.position_seconds = 0;
            state.started_at = ctx.timestamp;
            ctx.db.player_state().singleton_id().update(state);

            Ok(())
        } else {
            // Nothing queued, stop playback
            state.current_position_id = 0;
            state.current_submission_id = 0;
            state.playback_status = PlaybackStatus::Stopped;
            state.position_seconds = 0;
            state.started_at = ctx.timestamp;
            ctx.db.player_state().singleton_id().update(state);
            Ok(())
        }
    } else {
        Err("Player state not initialized".into())
    }
}

#[reducer]
pub fn skip_current(ctx: &ReducerContext) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can skip tracks".into());
    }

    if let Some(mut state) = ctx.db.player_state().singleton_id().find(1u8) {
        if state.current_position_id == 0 {
            return Err("No track is currently playing".into());
        }

        // Mark current entry as Skipped
        if let Some(mut playing_entry) = ctx.db.playback_queue().position_id().find(state.current_position_id) {
            playing_entry.status = QueueEntryStatus::Skipped;
            ctx.db.playback_queue().position_id().update(playing_entry);
        }

        // Increment submission skip_count and set status to Played
        if state.current_submission_id != 0 {
            if let Some(mut sub) = ctx.db.submission().submission_id().find(state.current_submission_id) {
                sub.skip_count = sub.skip_count.saturating_add(1);
                sub.status = SubmissionStatus::Played;
                ctx.db.submission().submission_id().update(sub);
            }
        }

        // Move on to the next item automatically
        drop(state); // Ensure no borrow-on-update conflicts
        play_next(ctx)
    } else {
        Err("Player state not initialized".into())
    }
}

// ----------------------
// Payments and Monetization Reducers
// ----------------------

#[reducer]
pub fn record_payment(
    ctx: &ReducerContext,
    amount_cents: u64,
    currency: String,
    provider: String,
    provider_tx_id: String,
    purpose: PaymentPurpose,
    submission_id: u64,
    position_id: u64,
    note: String,
) -> Result<(), String> {
    let payment = Payment {
        payment_id: 0,
        payer: ctx.sender,
        amount_cents,
        currency,
        provider,
        provider_tx_id,
        created_at: ctx.timestamp,
        purpose: purpose.clone(),
        submission_id,
        position_id,
        note,
    };

    match ctx.db.payment().try_insert(payment) {
        Ok(row) => {
            spacetimedb::log::info!("Payment recorded: {}", row.payment_id);
        }
        Err(e) => return Err(format!("Failed to record payment: {}", e)),
    }

    // Apply effect for skip payments
    if purpose == PaymentPurpose::Skip {
        // If a specific queue position is given and matches current, skip it; otherwise, skip current
        if position_id != 0 {
            // If it's the current entry, skip
            if let Some(state) = ctx.db.player_state().singleton_id().find(1u8) {
                if state.current_position_id == position_id {
                    return skip_current(ctx);
                }
            }
        } else {
            return skip_current(ctx);
        }
    }

    Ok(())
}

// ----------------------
// Spotlight and Promotion Reducers
// ----------------------

#[reducer]
pub fn feature_in_spotlight(ctx: &ReducerContext, submission_id: u64, message: String) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can feature spotlight tracks".into());
    }
    if ctx.db.submission().submission_id().find(submission_id).is_none() {
        return Err("Submission not found".into());
    }

    // Insert spotlight entry
    let spotlight = Spotlight {
        spotlight_id: 0,
        submission_id,
        featured_by: ctx.sender,
        featured_at: ctx.timestamp,
        message,
        active: true,
    };
    match ctx.db.spotlight().try_insert(spotlight) {
        Ok(row) => {
            spacetimedb::log::info!("Spotlight created: {}", row.spotlight_id);
        }
        Err(e) => return Err(format!("Failed to create spotlight: {}", e)),
    }

    // Mark submission as featured
    if let Some(mut sub) = ctx.db.submission().submission_id().find(submission_id) {
        sub.featured = true;
        ctx.db.submission().submission_id().update(sub);
    }

    Ok(())
}

#[reducer]
pub fn deactivate_spotlight(ctx: &ReducerContext, spotlight_id: u64) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can modify spotlight".into());
    }
    if let Some(mut spot) = ctx.db.spotlight().spotlight_id().find(spotlight_id) {
        spot.active = false;
        ctx.db.spotlight().spotlight_id().update(spot);
        Ok(())
    } else {
        Err("Spotlight not found".into())
    }
}

#[reducer]
pub fn create_promotion_post(
    ctx: &ReducerContext,
    submission_id: u64,
    platform: String,
    content: String,
) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can create promotion posts".into());
    }
    if ctx.db.submission().submission_id().find(submission_id).is_none() {
        return Err("Submission not found".into());
    }

    let post = PromotionPost {
        post_id: 0,
        submission_id,
        platform,
        content,
        created_by: ctx.sender,
        created_at: ctx.timestamp,
        published: false,
    };
    match ctx.db.promotion_post().try_insert(post) {
        Ok(row) => {
            spacetimedb::log::info!("Promotion post created: {}", row.post_id);
            Ok(())
        }
        Err(e) => Err(format!("Failed to create promotion post: {}", e)),
    }
}

// ----------------------
// Convenience Reducers
// ----------------------

#[reducer]
pub fn accept_submission_to_queue(ctx: &ReducerContext, submission_id: u64, priority: i32) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can accept submissions".into());
    }
    if let Some(sub) = ctx.db.submission().submission_id().find(submission_id) {
        if sub.status != SubmissionStatus::Pending {
            spacetimedb::log::warn!("Submission {} is not pending", submission_id);
        }
        add_to_queue(ctx, submission_id, priority)
    } else {
        Err("Submission not found".into())
    }
}

#[reducer]
pub fn mark_submission_status(ctx: &ReducerContext, submission_id: u64, status: SubmissionStatus) -> Result<(), String> {
    if !is_reviewer(ctx) {
        return Err("Only reviewers can modify submission status".into());
    }
    if let Some(mut sub) = ctx.db.submission().submission_id().find(submission_id) {
        sub.status = status;
        ctx.db.submission().submission_id().update(sub);
        Ok(())
    } else {
        Err("Submission not found".into())
    }
}