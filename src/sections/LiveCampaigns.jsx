import React from 'react'
import { Badge, Card, CTAButton, LinkItem, SectionHeader } from '../components/ui'

const GTM_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdbpPUKw1SFddxCvpnUhXywaGTcfPMQO7AVBAZwkfeidcsCtA/viewform'

export default function LiveCampaigns() {
  return (
    <div>
      <SectionHeader
        title="Live GTM Campaigns"
        subtitle="Current marketing campaigns you can leverage for your accounts. Updated regularly as new campaigns launch."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-5xl">
        {/* EMEA Learning Festival */}
        <Card>
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="text-base font-bold text-db-navy">EMEA Learning Festival</h3>
            <Badge type="live" />
          </div>

          <p className="text-xs font-bold text-db-red uppercase tracking-widest">April 28 & 29</p>

          <p className="text-sm text-gray-500 leading-relaxed">
            Two days of virtual and hands-on sessions covering Data Engineering, Analytics, Lakebase, and AI Agents.
          </p>

          <div className="flex flex-col gap-2.5">
            <LinkItem href="https://docs.google.com/presentation/d/1FOyhjuq8pdDBaUSC4vBGMR3EmhbZfTr9S6b-VaahDIg">
              View internal deck
            </LinkItem>
            <LinkItem href="https://www.databricks.com/resources/webinar/emea-learning-festival-april?utm_medium=sales&utm_campaign=701vp00000jj2aeiay&utm_source=databricks">
              Registration page
            </LinkItem>
          </div>

          <div className="mt-auto pt-3 border-t border-gray-100">
            <CTAButton href={GTM_FORM}>Get support for this campaign</CTAButton>
          </div>
        </Card>

        {/* DAIS */}
        <Card>
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="text-base font-bold text-db-navy">DAIS — Data + AI Summit</h3>
            <Badge type="upcoming" />
          </div>

          <p className="text-sm text-gray-500 leading-relaxed">
            The biggest Data & AI event of the year.
          </p>

          <div className="flex flex-col gap-2.5">
            <LinkItem href="https://docs.google.com/presentation/d/1x0qQ5wFLYya_4iI2T0tt5LCDEdqM_k8WrfoZjt7IdRA">
              View internal deck
            </LinkItem>
            <LinkItem href="https://www.databricks.com/dataaisummit">
              Registration page
            </LinkItem>
            <LinkItem href="https://sites.google.com/databricks.com/data-ai-summit-internal-info/home">
              GTM hub
            </LinkItem>
          </div>

          <div className="mt-auto pt-3 border-t border-gray-100">
            <CTAButton href={GTM_FORM}>Get support for this campaign</CTAButton>
          </div>
        </Card>

        {/* Other Events */}
        <Card>
          <div>
            <h3 className="text-base font-bold text-db-navy">Other Events & Webinars</h3>
          </div>

          <p className="text-sm text-gray-500 leading-relaxed">
            Browse upcoming events in your region and flag anything you'd like to leverage.
          </p>

          <div className="flex flex-col gap-2.5">
            <LinkItem href="https://www.databricks.com/events?event_type=all&region=middle-east-and-africa">
              Middle East & Africa Events
            </LinkItem>
            <LinkItem href="https://www.databricks.com/events?event_type=all&region=middle-east-and-africa">
              Virtual Events & Webinars
            </LinkItem>
          </div>

          <div className="mt-auto pt-3 border-t border-gray-100">
            <CTAButton href={GTM_FORM}>Get support for an event</CTAButton>
          </div>
        </Card>
      </div>
    </div>
  )
}
