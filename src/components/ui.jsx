import React from 'react'

export const ArrowRightIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12,5 19,12 12,19" />
  </svg>
)

export const ExternalLinkIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15,3 21,3 21,9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

export const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20,6 9,17 4,12" />
  </svg>
)

export const Badge = ({ type }) => {
  if (type === 'live') return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
      <span className="live-dot w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
      Live now
    </span>
  )
  if (type === 'upcoming') return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
      Upcoming
    </span>
  )
  return null
}

export const CTAButton = ({ href, children, variant = 'primary' }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
      variant === 'primary'
        ? 'bg-db-red text-white hover:brightness-110 hover:shadow-lg hover:shadow-red-200'
        : 'bg-db-navy text-white hover:bg-db-navy-mid hover:shadow-lg'
    }`}
  >
    {children}
    <span className="opacity-75 flex-shrink-0"><ArrowRightIcon /></span>
  </a>
)

export const LinkItem = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-sm text-db-red font-medium hover:underline underline-offset-2"
  >
    {children}
    <span className="opacity-70 flex-shrink-0"><ExternalLinkIcon /></span>
  </a>
)

export const Card = ({ children, className = '' }) => (
  <div className={`bdr-card bg-white rounded-2xl border border-gray-100 shadow-card p-6 flex flex-col gap-4 ${className}`}>
    {children}
  </div>
)

export const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-8">
    <h1 className="text-2xl font-extrabold text-db-navy mb-2 tracking-tight">{title}</h1>
    {subtitle && (
      <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">{subtitle}</p>
    )}
  </div>
)

export const BulletList = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
        <span className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center text-db-red flex-shrink-0">
          <CheckIcon />
        </span>
        {item}
      </li>
    ))}
  </ul>
)
