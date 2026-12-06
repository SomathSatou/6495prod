declare global {
  interface Window {
    _paq?: unknown[]
  }
}

const MATOMO_URL = (import.meta.env.VITE_MATOMO_URL as string | undefined)?.replace(/\/+$/, '')
const SITE_ID = import.meta.env.VITE_MATOMO_SITE_ID as string | undefined

const enabled = Boolean(MATOMO_URL && SITE_ID)
let booted = false
let lastUrl: string | undefined

function boot() {
  if (booted || !enabled) return
  booted = true
  const _paq = (window._paq = window._paq ?? [])
  // Sans cookies + IP anonymisée côté serveur → mesure d'audience exemptée CNIL
  _paq.push(
    ['disableCookies'],
    ['discardHashTag', false],
    ['enableLinkTracking'],
    ['enableHeartBeatTimer'],
    ['setTrackerUrl', `${MATOMO_URL}/matomo.php`],
    ['setSiteId', SITE_ID],
  )
  const script = document.createElement('script')
  script.async = true
  script.src = `${MATOMO_URL}/matomo.js`
  document.head.appendChild(script)
}

export function trackPageView() {
  if (!enabled) return
  boot()
  const url = window.location.href
  if (url === lastUrl) return
  if (lastUrl) window._paq!.push(['setReferrerUrl', lastUrl])
  window._paq!.push(
    ['setCustomUrl', url],
    ['setDocumentTitle', document.title],
    ['trackPageView'],
  )
  lastUrl = url
}
