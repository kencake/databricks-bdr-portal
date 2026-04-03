import React from 'react'
import { Card, CTAButton, SectionHeader, BulletList } from '../components/ui'

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const bullets = [
  'Product updates & releases',
  'Upcoming events or webinars',
  'Customer success stories',
  'Market insights & industry news',
]

export default function Newsletter() {
  return (
    <div>
      <SectionHeader
        title="UAE Client Newsletter"
        subtitle="Each month, a curated newsletter goes out to our UAE client base. Contribute anything worth featuring — product updates, upcoming events, resources, or market insights."
      />

      <div className="max-w-xl space-y-5">
        <Card>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-db-red flex-shrink-0">
              <MailIcon />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-db-navy mb-1.5">Monthly Newsletter</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Submit your contribution before the monthly deadline. The BDR team curates and formats before sending.
              </p>
              <CTAButton href="https://docs.google.com/forms/d/e/1FAIpQLSeSU371Jrd5KKOdhLdEuCeWPpGlv_0MqAzdDjtxwF_WxU0sPA/viewform">
                Submit your contribution
              </CTAButton>
            </div>
          </div>
        </Card>

        <div className="p-5 rounded-2xl bg-db-navy/5 border border-db-navy/10">
          <h4 className="text-sm font-bold text-db-navy mb-4">What to contribute</h4>
          <BulletList items={bullets} />
        </div>
      </div>
    </div>
  )
}
