import { Link } from 'react-router-dom'
import { ShoppingCart, ArrowUpRight } from 'lucide-react'
export default function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <Link to={`/products/${product.id}`} className="product-image">
      {product.imageUrl ? <img src={product.imageUrl} alt={product.name}/> : <div className="image-placeholder">PA</div>}
      {product.category && <span className="product-tag">{product.category}</span>}
    </Link>
    <div className="product-info">
      <small>{product.category || 'Animal Healthcare'}</small>
      <Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link>
      <p>{product.shortDescription || product.species || 'Quality animal healthcare product.'}</p>
      <div className="product-bottom">
        <strong>{product.price ? `৳${Number(product.price).toLocaleString('en-BD')}` : 'Contact for price'}</strong>
        <button className="icon-button" onClick={() => onAdd(product)} aria-label="Add to cart"><ShoppingCart size={17}/></button>
      </div>
      <Link className="text-link" to={`/products/${product.id}`}>View details <ArrowUpRight size={14}/></Link>
    </div>
  </article>
}
