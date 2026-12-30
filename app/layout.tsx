import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './_refresh/refresh.css';
import type { Metadata } from 'next';
import { site } from './data';
import { VisibleTextSanitizer } from './site-client';

import "./site-chrome-fixes.css";
import "./typography.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Outsourcing Assistant | Filipino Talent Staffing', template: '%s | Outsourcing Assistant' },
  description: 'Plan a well-scoped role for Filipino talent, with clear SOPs, access limits, onboarding steps, and owner review.',
  icons: { icon: '/logo.svg', shortcut: '/logo.svg', apple: '/logo.svg' },
  openGraph: { title: 'Outsourcing Assistant', description: 'Practical role and handoff planning for teams hiring Filipino talent.', url: site.url, siteName: 'Outsourcing Assistant', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.brand, url: site.url };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.brand, url: site.url, publisher: { '@id': `${site.url}/#organization` } };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([org, website]) }} />{children}<VisibleTextSanitizer/><AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsourcing-assistant',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_9crb3wcnug91vs"
    data-domain="outsourcingassistant.com"
    strategy="afterInteractive"
  /><PostCoverAssets /></body></html>;
}

import PostCoverAssets from "./PostCoverAssets";
