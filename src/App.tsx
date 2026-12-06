import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import Home from './pages/Home'
import PortfolioIndex from './pages/PortfolioIndex'
import CategoryPage from './pages/CategoryPage'
import WorkPage from './pages/WorkPage'
import MissionsPage from './pages/MissionsPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'
import { seoFor } from './seo'
import { workBySlug } from './data/works'
import { trackPageView } from './matomo'

const normalize = (p: string) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p)

const currentRoute = () => normalize(window.location.pathname)

export default function App({ path }: { path?: string }) {
  const [route, setRoute] = useState(() => normalize(path ?? window.location.pathname))

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return
      const anchor = (e.target as Element).closest('a')
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (/\.[a-zA-Z0-9]+$/.test(url.pathname)) return
      e.preventDefault()
      const next = normalize(url.pathname)
      window.history.pushState(null, '', next)
      setRoute(next)
      window.scrollTo(0, 0)
    }
    const onPopState = () => {
      setRoute(currentRoute())
      window.scrollTo(0, 0)
    }
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPopState)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  useEffect(() => {
    const seo = seoFor(route)
    document.title = seo.title
    const setMeta = (attr: string, key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }
    setMeta('name', 'description', seo.description)
    setMeta('property', 'og:title', seo.title)
    setMeta('property', 'og:description', seo.description)
    setMeta('property', 'og:url', seo.canonical)
    setMeta('property', 'og:image', seo.image)
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', seo.canonical)
  }, [route])

  useEffect(() => {
    trackPageView()
  }, [route])

  let page
  const workMatch = route.match(/^\/portfolio\/([a-z]+)\/([a-z0-9-]+)$/)
  const catMatch = route.match(/^\/portfolio\/([a-z]+)$/)

  if (route === '/') page = <Home />
  else if (route === '/portfolio') page = <PortfolioIndex />
  else if (workMatch) {
    const work = workBySlug(workMatch[2])
    page =
      work && work.category === workMatch[1] ? (
        <WorkPage slug={workMatch[2]} />
      ) : (
        <NotFound />
      )
  } else if (catMatch) page = <CategoryPage category={catMatch[1]} />
  else if (route === '/missions') page = <MissionsPage />
  else if (route === '/infos-contact') page = <ContactPage />
  else if (route === '/mentions-legales') page = <LegalPage />
  else page = <NotFound />

  return (
    <div className="min-h-screen flex flex-col">
      <Header route={route} />
      <div className="flex-1">{page}</div>
      <Footer />
    </div>
  )
}
