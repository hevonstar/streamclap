'use client'

import { Navigation } from '@/components/Navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Scale, AlertTriangle } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Scale className="w-8 h-8 text-brand-400" />
          <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
        </div>

        <Card className="bg-gray-900/50 border-white/5">
          <CardContent className="p-8 prose prose-invert max-w-none">
            <p className="text-gray-400 text-sm mb-6">Last updated: January 2026</p>

            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
                <p>By accessing or using STREAMCLAP (the &quot;Platform&quot;), you agree to be bound by these Terms of Service. If you do not agree, do not use the Platform. We reserve the right to modify these terms at any time.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">2. Description of Service</h2>
                <p>STREAMCLAP is a Web3 platform that enables artists and creators to showcase, share, sell, and promote their creative works including but not limited to music, digital art, films, game assets, and related services. The Platform operates on the Solana blockchain.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">3. User Responsibilities</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You must be at least 18 years old to use the Platform.</li>
                  <li>You are solely responsible for all content you upload, share, or sell.</li>
                  <li>You must have the legal right to all content you upload.</li>
                  <li>You must not upload content that infringes on intellectual property rights.</li>
                  <li>You must comply with all applicable laws and regulations.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">4. User Content</h2>
                <p>You retain ownership of all content you upload to STREAMCLAP. By uploading content, you grant STREAMCLAP a non-exclusive, worldwide, royalty-free license to display, distribute, and promote your content on the Platform.</p>
                <p className="mt-2">You are solely responsible for the content you upload. STREAMCLAP does not endorse any user content and is not responsible for any content posted by users.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">5. Sales and Transactions</h2>
                <p>All transactions on STREAMCLAP are conducted using cryptocurrency (SOL or USDC) on the Solana blockchain. You acknowledge that:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>All sales are final unless otherwise specified by the seller.</li>
                  <li>STREAMCLAP charges a platform fee on all sales.</li>
                  <li>Refunds are at the discretion of the seller.</li>
                  <li>Blockchain transactions are irreversible.</li>
                  <li>You are responsible for all taxes on your earnings.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">6. Prohibited Content</h2>
                <p>The following content is strictly prohibited on STREAMCLAP:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Content that infringes on copyrights, trademarks, or other intellectual property rights.</li>
                  <li>Content that is illegal, harmful, threatening, abusive, or defamatory.</li>
                  <li>Content that promotes violence, discrimination, or hatred.</li>
                  <li>Content that contains malware, viruses, or malicious code.</li>
                  <li>Content that violates the privacy of others.</li>
                </ul>
              </section>

              <section>
                <div className="flex items-start gap-3 p-4 bg-yellow-900/20 border border-yellow-600/30 rounded-lg mb-4">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-bold text-white mb-3">7. Disclaimer of Warranties</h2>
                    <p className="text-yellow-100"><strong>THE PLATFORM IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. STREAMCLAP DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</strong></p>
                  </div>
                </div>
                <p>STREAMCLAP does not warrant that the Platform will be uninterrupted, error-free, or secure. We are not responsible for the accuracy of any content posted by users.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">8. Limitation of Liability</h2>
                <div className="p-4 bg-red-900/20 border border-red-600/30 rounded-lg">
                  <p className="font-bold text-red-300 mb-2">TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>IN NO EVENT SHALL STREAMCLAP, ITS OWNERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.</li>
                    <li>IN NO EVENT SHALL STREAMCLAP BE LIABLE FOR ANY LOSS OF PROFITS, DATA, USE, OR GOODWILL.</li>
                    <li>IN NO EVENT SHALL STREAMCLAP&apos;S TOTAL LIABILITY EXCEED THE AMOUNT YOU PAID TO STREAMCLAP IN THE TWELVE (12) MONTHS PRIOR TO THE CLAIM.</li>
                    <li>STREAMCLAP IS NOT LIABLE FOR ANY DAMAGES ARISING FROM TRANSACTIONS BETWEEN USERS.</li>
                    <li>STREAMCLAP IS NOT LIABLE FOR ANY CONTENT POSTED BY USERS.</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">9. Indemnification</h2>
                <p>You agree to indemnify, defend, and hold harmless STREAMCLAP and its owners, officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses (including reasonable attorneys&apos; fees) arising from:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your use of the Platform.</li>
                  <li>Your violation of these Terms.</li>
                  <li>Your violation of any rights of a third party.</li>
                  <li>Your content uploaded to the Platform.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">10. Third-Party Links</h2>
                <p>The Platform may contain links to third-party websites or services. STREAMCLAP is not responsible for the content or practices of any third-party sites. Use third-party sites at your own risk.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">11. Termination</h2>
                <p>STREAMCLAP reserves the right to suspend or terminate your account at any time, for any reason, without notice. You may terminate your account at any time by disconnecting your wallet.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">12. Governing Law</h2>
                <p>These Terms are governed by the laws of the applicable jurisdiction, without regard to its conflict of law provisions. Any disputes shall be resolved through binding arbitration.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">13. Changes to Terms</h2>
                <p>STREAMCLAP reserves the right to modify these Terms at any time. Changes will be effective upon posting. Your continued use of the Platform constitutes acceptance of any changes.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">14. Contact</h2>
                <p>For questions about these Terms, contact us through the Platform or at the email address provided on our website.</p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
