import React from 'react'
import { Card, CTAButton, SectionHeader, BulletList } from '../components/ui'

const RequestIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
)

const bullets = [
  'Research & account intelligence',
  'Custom one-pagers or decks',
  'Event support & coordination',
  'Tailored outreach sequences',
]

export default function SpecificRequest() {
  return (
    <div>
      <SectionHeader
        title="Specific Request"
        subtitle="Need something that doesn't fit the above? Submit it here and we'll take it from there."
      />

      <div className="max-w-xl space-y-5">
        <Card>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-db-red flex-shrink-0">
              <RequestIcon />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-db-navy mb-1.5">Ad Hoc Request</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Need something that doesn't fit the above? Research, one-pager, event support, custom outreach — submit it here.
              </p>
              <CTAButton href="https://docs.google.com/forms/d/1S_yrxOZRVx5nJ9i_jssf4RFVkg-nB7ejw6hgSlNKScU/viewform">
                Submit a request
              </CTAButton>
            </div>
          </div>
        </Card>

        <div className="p-5 rounded-2xl bg-db-navy/5 border border-db-navy/10">
          <h4 className="text-sm font-bold text-db-navy mb-4">Examples of what you can request</h4>
          <BulletList items={bullets} />
        </div>
      </div>
    </div>
  )
}
