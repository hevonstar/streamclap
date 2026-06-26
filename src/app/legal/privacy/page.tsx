'use client'

import { Navigation } from '@/components/Navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Shield, Lock } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-8 h-8 text-brand-400" />
          <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        </div>

        <Card className="bg-gray-900/50 border-white/5">
          <CardContent className="p-8 prose prose-invert max-w-none">
            <p className="text-gray-400 text-sm mb-6">Last updated: January 2026</p>

            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
                <p>We collect information you provide directly and information collected automatically:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li><strong>Wallet Address:</strong> Your public Solana wallet address when you connect.</li>
                  <li><strong>Profile Information:</strong> Display name, bio, and social links you choose to provide.</li>
                  <li><strong>Content:</strong> Music, art, files, and other content you upload.</li>
                  <li><strong>Transaction Data:</strong> Purchase and sale history on the Platform.</li>
                  <li><strong>Usage Data:</strong> Pages visited, features used, and interaction patterns.</li>
                  <li><strong>Device Information:</strong> Browser type, operating system, and IP address.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Provide and maintain the Platform.</li>
                  <li>Process transactions and send related information.</li>
                  <li>Send you technical notices and support messages.</li>
                  <li>Communicate with you about products, services, and promotions.</li>
                  <li>Monitor and analyze usage trends.</li>
                  <li>Detect, investigate, and prevent fraud and abuse.</li>
                  <li>Comply with legal obligations.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">3. Blockchain Transparency</h2>
                <div className="flex items-start gap-3 p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
                  <Lock className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-blue-300 mb-2">Important: Public Blockchain</p>
                    <p>Solana is a public blockchain. Your wallet address, transactions, and any NFTs or tokens you create are publicly visible. STREAMCLAP cannot control or hide blockchain data. Use a separate wallet for privacy-sensitive activities.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">4. Decentralized Storage</h2>
                <p>Content uploaded to STREAMCLAP may be stored on decentralized storage networks (Arweave/IPFS). Once uploaded to these networks, content cannot be removed and is publicly accessible via the blockchain. You consent to permanent, public storage of any content you upload.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">5. Information Sharing</h2>
                <p>We do not sell your personal information. We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li><strong>Other Users:</strong> Your profile name, avatar, and content are visible to all users.</li>
                  <li><strong>Service Providers:</strong> Third-party services that help operate the Platform.</li>
                  <li><strong>Legal Requirements:</strong> If required by law or to protect our rights.</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">6. Data Security</h2>
                <p>We implement reasonable security measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">7. Cookies and Tracking</h2>
                <p>STREAMCLAP uses cookies and similar tracking technologies to maintain session state and improve your experience. You can control cookies through your browser settings.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">8. Children&apos;s Privacy</h2>
                <p>STREAMCLAP is not intended for children under 18. We do not knowingly collect information from children. If you believe we have collected information from a child, contact us immediately.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">9. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Access the personal information we hold about you.</li>
                  <li>Correct inaccurate personal information.</li>
                  <li>Request deletion of your personal information.</li>
                  <li>Object to processing of your personal information.</li>
                  <li>Export your data in a portable format.</li>
                </ul>
                <p className="mt-2">Note: Due to the nature of blockchain technology, some information (wallet addresses, transactions) cannot be deleted.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">10. International Transfers</h2>
                <p>Your information may be transferred to and processed in countries other than your country of residence. By using the Platform, you consent to these transfers.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">11. Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy on the Platform and updating the &quot;Last updated&quot; date.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-3">12. Contact</h2>
                <p>For questions about this Privacy Policy, contact us through the Platform.</p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
