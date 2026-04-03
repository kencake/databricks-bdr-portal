import React from 'react'

const SparkIcon = () => (
  <svg width="30" height="30" viewBox="0 0 100 100" fill="none">
    <polygon points="50,8 92,31 92,69 50,92 8,69 8,31" fill="#FF3621" />
    <polygon points="50,28 72,40.5 72,59.5 50,72 28,59.5 28,40.5" fill="white" opacity="0.95" />
    <polygon points="50,44 60,49.5 60,55.5 50,61 40,55.5 40,49.5" fill="#FF3621" />
  </svg>
)

const navItems = [
  {
    id: 'request-campaign',
    label: 'Request a Campaign',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'live-campaigns',
    label: 'Live GTM Campaigns',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'newsletter',
    label: 'UAE Client Newsletter',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: 'specific-request',
    label: 'Specific Request',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  {
    id: 'track',
    label: 'Track Your Requests',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
]

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-db-navy flex flex-col z-20 overflow-y-auto">
      {/* Branding */}
      <div className="px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <SparkIcon />
          <div className="min-w-0">
            <div className="text-white font-bold text-sm leading-tight tracking-tight">BDR Portal</div>
            <div className="text-white/45 text-xs font-medium mt-0.5">Databricks EMEA</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5">
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left cursor-pointer border-0 outline-none ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/55 hover:text-white/90 hover:bg-white/5'
              }`}
            >
              <span className={`flex-shrink-0 transition-colors ${isActive ? 'text-db-red' : 'text-white/35'}`}>
                {item.icon}
              </span>
              <span className="leading-snug flex-1">{item.label}</span>
              {isActive && (
                <span className="w-1 h-4 rounded-full bg-db-red flex-shrink-0" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-5 border-t border-white/10">
        <p className="text-white/25 text-xs leading-relaxed">
          Internal use only.<br />
          EMEA BDR Team · 2025
        </p>
      </div>
    </aside>
  )
}
