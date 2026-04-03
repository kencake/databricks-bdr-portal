import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import RequestCampaign from './sections/RequestCampaign'
import LiveCampaigns from './sections/LiveCampaigns'
import Newsletter from './sections/Newsletter'
import SpecificRequest from './sections/SpecificRequest'
import TrackRequests from './sections/TrackRequests'

const sections = {
  'request-campaign': <RequestCampaign />,
  'live-campaigns': <LiveCampaigns />,
  'newsletter': <Newsletter />,
  'specific-request': <SpecificRequest />,
  'track': <TrackRequests />,
}

export default function App() {
  const [active, setActive] = useState('request-campaign')

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar active={active} setActive={setActive} />

      <main className="ml-64 flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 py-10 md:px-12 md:py-12">
          {sections[active]}
        </div>
      </main>
    </div>
  )
}
