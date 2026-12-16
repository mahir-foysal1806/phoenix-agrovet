import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ShoppingCart, MessageCircle, ArrowLeft, ShieldCheck } from 'lucide-react'
import { whatsappLink } from '../components/WhatsAppButton'

export default function ProductDetails({ products, onAdd }) {
  const { id } = useParams()
  const p = products.find(x => x.id === id)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (!p) return

    const title = `${p.name} | Phoenix Agrovet`
    const description = (
      p.description ||
      p.shortDescription ||
      `${p.name} - Veterinary healthcare product from Phoenix Agrovet. Contact us for availability and details.`
    ).slice(0, 160)

    const url = `https://phoenix-agrovet.web.app/products/${encodeURIComponent(p.id)}`

    document.title = title

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    setMeta('name', 'description', description)
    setMeta('property', 'og:type', 'product')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    if (p.imageUrl) {
      setMeta('property', 'og:image', p.imageUrl)
      setMeta('name', 'twitter:image', p.imageUrl)
    }

    let canonical = document.head.querySelector('link[rel="canonical"]')

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }

    canonical.href = url
  }, [p])

  if (!p) {
    return (
      <main className="page-shell container">
        <div className="empty-products">
          <h2>Product not found</h2>
          <Link to="/products" className="button">Back to products</Link>
        </div>
      </main>
    )
  }

  const message = `Hello Phoenix Agrovet, I am interested in ${p.name}. Quantity: ${qty}. Please share availability and details.`

  return (
    <main className="page-shell container">
      <Link to="/products" className="back-link">
        <ArrowLeft size={16}/> Back to products
      </Link>

      <div className="detail-grid">
        <div className="detail-image">
          {p.imageUrl
            ? <img src={p.imageUrl} alt={p.name}/>
            : <div className="image-placeholder">PHOENIX AGROVET</div>
          }
        </div>

        <div className="detail-content">
          <span className="eyebrow">{p.category || 'ANIMAL HEALTHCARE'}</span>
          <h1>{p.name}</h1>

          <p className="detail-description">
            {p.description || p.shortDescription || 'Contact Phoenix Agrovet for product information, availability and usage guidance.'}
          </p>

          <div className="detail-price">
            {p.price ? `৳${Number(p.price).toLocaleString('en-BD')}` : 'Contact for price'}
            <small>{p.unit ? `/ ${p.unit}` : ''}</small>
          </div>

          <div className="spec-list">
            {p.species && <div><span>Target species</span><b>{p.species}</b></div>}
            {p.packSize && <div><span>Pack size</span><b>{p.packSize}</b></div>}
            {p.stock !== undefined && (
              <div>
                <span>Availability</span>
                <b>{Number(p.stock) > 0 ? 'In stock' : 'Contact for availability'}</b>
              </div>
            )}
          </div>

          <div className="quantity-row">
            <span>Quantity</span>
            <div>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <b>{qty}</b>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <div className="detail-actions">
            <button className="button" onClick={() => onAdd(p, qty)}>
              <ShoppingCart size={17}/> Add to cart
            </button>

            <a
              className="button button-whatsapp"
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17}/> WhatsApp inquiry
            </a>
          </div>

          <p className="detail-assurance">
            <ShieldCheck size={16}/> For professional and responsible animal healthcare support.
          </p>
        </div>
      </div>
    </main>
  )
}
