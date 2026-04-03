import React from 'react'
import { Card, CTAButton, SectionHeader } from '../components/ui'

const TrackerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <path d="M14 17h7M17.5 14v7" />
  </svg>
)

const statusSteps = [
  { label: 'Received', color: 'bg-slate-400', ring: 'ring-slate-200' },
  { label: 'In Progress', color: 'bg-amber-400', ring: 'ring-amber-100' },
  { label: 'Done', color: 'bg-emerald-500', ring: 'ring-emerald-100' },
]

export default function TrackRequests() {
  return (
    <div>
      <SectionHeader
        title="Track Your Requests"
        subtitle="See the status of all submitted requests. Updated regularly."
      />

      <div className="max-w-xl space-y-5">
        <Card>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-db-red flex-shrink-0">
              <TrackerIcon />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-db-navy mb-1.5">Request Tracker</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                All submitted requests are logged here with their current status. Check back regularly for updates.
              </p>
              <CTAButton href="https://docs.google.com/spreadsheets/d/1R8vw5NVe5abcYEWeZkpdeduygFmZNpw7S3TmOc83oG4">
                Open the tracker
              </CTAButton>
            </div>
          </div>
        </Card>

        {/* Status Legend */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
          <h4 className="text-sm font-bold text-db-navy mb-6">Status Legend</h4>

          {/* Step flow */}
          <div className="flex items-center mb-6">
            {statusSteps.map((step, i) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full ${step.color} ring-4 ${step.ring} flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
                    {i + 1}
                  </div>
                  <span className="text-xs text-gray-600 mt-2 font-semibold text-center whitespace-nowrap">
                    {step.label}
                  </span>
                </div>
                {i < statusSteps.length - 1 && (
                  <div className="flex-1 h-0.5 bg-gray-200 mx-2 mb-5" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* On Hold */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50 border border-red-100">
            <div className="w-3 h-3 rounded-full bg-db-red flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-600 leading-relaxed">
              <span className="font-bold text-db-red">On Hold</span> — Request is paused pending additional information or capacity. Check the tracker for details or reach out to your BDR manager.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
