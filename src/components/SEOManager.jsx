import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const baseUrl = 'https://phoenix-agrovet.web.app'
const defaultImage = `${baseUrl}/logo.svg`

const pages = {
  '/': {
    title: 'Phoenix Agrovet | Veterinary Products & Animal Nutrition Bangladesh',
    description: 'Phoenix Agrovet provides veterinary medicines, premixes, feed supplements and animal healthcare solutions for poultry and livestock in Bangladesh.'
  },
  '/products': {
    title: 'Veterinary Products & Feed Supplements in Bangladesh | Phoenix Agrovet',
    description: 'Explore veterinary medicines, poultry and livestock healthcare products, veterinary premixes and feed supplements from Phoenix Agrovet, Bangladesh.'
  },
  '/about': {
    title: 'About Phoenix Agrovet | Veterinary Healthcare Bangladesh',
    description: 'Learn about Phoenix Agrovet, a veterinary healthcare and animal nutrition company serving poultry and livestock sectors in Bangladesh.'
  },
  '/contact': {
    title: 'Contact Phoenix Agrovet | Veterinary Products Bangladesh',
    description: 'Contact Phoenix Agrovet for information about veterinary medicines, premixes, feed supplements and animal healthcare solutions in Bangladesh.'
  }
}

export default function SEOManager() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname

    if (path.startsWith('/products/') && path !== '/products') {
      let robots = document.querySelector('meta[name="robots"]')
      if (!robots) {
        robots = document.createElement('meta')
        robots.setAttribute('name', 'robots')
        document.head.appendChild(robots)
      }
      robots.setAttribute('content', 'index, follow')
      return
    }


    const page = pages[path]
    const noIndex = !page
    const title = page?.title || 'Phoenix Agrovet'
    const description = page?.description || 'Phoenix Agrovet veterinary healthcare and animal nutrition.'

    document.title = title

    function updateMeta(selector, attribute, key, value) {
      let element = document.querySelector(selector)

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', value)
    }

    updateMeta('meta[name="description"]', 'name', 'description', description)
    updateMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')

    updateMeta('meta[property="og:title"]', 'property', 'og:title', title)
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description)
    updateMeta('meta[property="og:url"]', 'property', 'og:url', `${baseUrl}${path}`)
    updateMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    updateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Phoenix Agrovet')
    updateMeta('meta[property="og:image"]', 'property', 'og:image', defaultImage)

    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', defaultImage)

    let canonical = document.querySelector('link[rel="canonical"]')

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', `${baseUrl}${path}`)
  }, [location.pathname])

  return null
}
