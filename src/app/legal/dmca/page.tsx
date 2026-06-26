'use client'

import { Navigation } from '@/components/Navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Copyright, AlertTriangle } from 'lucide-react'

export default function DMCAPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Copyright className="w-8 h-8 text-brand-400" />
          <h1 className="text-3xl font-bold text-white">DMCA & Copyright Policy</h1>
        </div>

        <Card className="bg-gray-900/50 border-white/5">
          <CardContent className="p-8 prose prose-invert max-w-none">
            <p className="text-gray-400 text-sm mb-6">Last updated: January 2026</p>

            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-xl font-bold text-white mb-3">1. Copyright Policy</h2>
                <p>STREAMCLAP respects the intellectual property rights of others and expects users to do the same. In accordance with the Digital Millennium Copyright Act (DMCA), we will respond expeditiously to claims of copyright infringement committed using the Platform.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">2. Reporting Copyright Infringement</h2>
                <p>If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement, please submit a DMCA notice with the following information:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>A physical or electronic signature of the copyright owner or authorized agent.</li>
                  <li>Identification of the copyrighted work claimed to be infringed.</li>
                  <li>Identification of the material claimed to be infringing, with sufficient detail for us to locate it.</li>
                  <li>Your contact information (name, address, phone number, email).</li>
                  <li>A statement that you have a good faith belief that use of the material is not authorized.</li>
                  <li>A statement that the information in the notification is accurate, under penalty of perjury.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">3. Counter-Notification</h2>
                <p>If you believe your content was removed by mistake, you may file a counter-notification including:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your physical or electronic signature.</li>
                  <li>Identification of the removed content and its prior location.</li>
                  <li>A statement under penalty of perjury that the content was removed by mistake.</li>
                  <li>Your consent to jurisdiction of the appropriate court.</li>
                  <li>Your contact information.</li>
                </ul>
              </section>

              <section>
                <div className="flex items-start gap-3 p-4 bg-yellow-900/20 border border-yellow-600/30 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-bold text-white mb-3">4. Repeat Infringers</h2>
                    <p className="text-yellow-100">STREAMCLAP will terminate the accounts of users who are determined to be repeat infringers. A repeat infringer is a user who has been notified of infringing activity more than twice or has had content removed more than twice.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">5. Good Faith Belief</h2>
                <p>Filing a false DMCA notice or counter-notification may result in legal liability. Before filing a notice, consider whether the use of your copyrighted work may be considered fair use.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">6. Blockchain & Immutability</h2>
                <div className="p-4 bg-red-900/20 border border-red-600/30 rounded-lg">
                  <p className="font-bold text-red-300 mb-2">Important Notice:</p>
                  <p>Content uploaded to decentralized storage networks (Arweave/IPFS) is immutable and cannot be removed by STREAMCLAP. While we can remove content from our front-end interface, the underlying data may persist on the blockchain. Users acknowledge this limitation before uploading content.</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">7. User Responsibilities</h2>
                <p>Users are solely responsible for ensuring they have the right to upload and sell all content. STREAMCLAP does not verify ownership or rights. Uploading infringing content may result in:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Content removal from the Platform.</li>
                  <li>Account suspension or termination.</li>
                  <li>Forfeiture of any pending payments.</li>
                  <li>Legal action from the copyright holder.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">8. Licensing Information</h2>
                <p>When uploading content, you must indicate the license type:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li><strong>All Rights Reserved:</strong> No use without explicit permission.</li>
                  <li><strong>Creative Commons:</strong> Specify which CC license applies.</li>
                  <li><strong>Royalty Free:</strong> Buyer can use without recurring royalties.</li>
                  <li><strong>Work for Hire:</strong> Full rights transfer to buyer.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">9. Contact</h2>
                <p>Send DMCA notices and counter-notifications to the contact email provided on our website. Please include &quot;DMCA Notice&quot; or &quot;DMCA Counter-Notification&quot; in the subject line.</p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
