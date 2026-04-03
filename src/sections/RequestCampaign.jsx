import React from 'react'
import { Card, CTAButton, SectionHeader } from '../components/ui'

const CampaignIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
)

const MigrationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
)

export default function RequestCampaign() {
  return (
    <div>
      <SectionHeader
        title="Request a Campaign"
        subtitle="Work with the marketing team to build tailored campaigns for your accounts — whether that's broad outreach or a focused product-led play."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl">
        <Card>
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-db-red">
            <CampaignIcon />
          </div>
          <div>
            <h3 className="text-base font-bold text-db-navy mb-1.5">Campaign Request</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Brief me on a campaign — generic outreach or focus campaign around a specific Databricks product.
            </p>
          </div>
          <div className="mt-auto pt-1">
            <CTAButton href="https://docs.google.com/forms/d/e/1FAIpQLSepc0EyvlW9F9zl0DXAeOWEV1zUcMmV4HH9exOcXbGyqpBZpQ/viewform">
              Submit a request
            </CTAButton>
          </div>
        </Card>

        <Card>
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-db-red">
            <MigrationIcon />
          </div>
          <div>
            <h3 className="text-base font-bold text-db-navy mb-1.5">Migration Campaign</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Submit an account for the active migration campaign. One submission per account.
            </p>
          </div>
          <div className="mt-auto pt-1">
            <CTAButton href="https://docs.google.com/forms/d/e/1FAIpQLSdCft9k64zS9ghqXyrzZ_YD_nMiOFq6r7xmZmy-Btq6Km4VCQ/viewform">
              Submit an account
            </CTAButton>
          </div>
        </Card>
      </div>
    </div>
  )
}
