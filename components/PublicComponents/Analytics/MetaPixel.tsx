'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { trackEvent } from '@/lib/analytics'
import { CONSENT_EVENT, hasMarketingConsent } from '@/lib/consent'

export const FB_PIXEL_ID = '911738005183270'

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_EVENT, onChange)
}

const MetaPixel = () => {
  const consented = useSyncExternalStore(subscribe, hasMarketingConsent, () => false)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const hasTrackedInitialPageView = useRef(false)

  useEffect(() => {
    if (!hasTrackedInitialPageView.current) {
      hasTrackedInitialPageView.current = true
      return
    }

    trackEvent('PageView')
  }, [pathname, searchParams])

  // Load the pixel only after the visitor accepts cookies.
  if (!consented) return null

  return (
    <>
      <Script
        id="fb-pixel"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            if (!window.fbqInitialized) {
              window.fbqInitialized = true;
              fbq('init', '${FB_PIXEL_ID}');
              fbq('track', 'PageView');
            }
          `,
        }}
      />
    </>
  )
}

export default MetaPixel
