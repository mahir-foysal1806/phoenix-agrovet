import { Link } from 'react-router-dom'
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react'
export default function Cart({ cart, onQty, onRemove }) {
  const total = cart.reduce((s,x)=>s+Number(x.price||0)*x.qty,0)
  return <main className="page-shell container"><div className="page-hero"><span className="eyebrow">YOUR SELECTION</span><h1>Shopping <em>cart.</em></h1><p>Review your selected products before placing an order.</p></div>
    {!cart.length ? <div className="empty-products"><ShoppingBag size={32}/><h3>Your cart is empty</h3><p>Browse our catalogue to add products to your cart.</p><Link className="button" to="/products">Explore products</Link></div> :
    <div className="cart-layout"><div className="cart-list">{cart.map(p=><div className="cart-item" key={p.id}><div className="cart-thumb">{p.imageUrl?<img src={p.imageUrl} alt=""/>:'PA'}</div><div className="cart-item-info"><h3>{p.name}</h3><small>{p.category}</small><b>{p.price?`৳${Number(p.price).toLocaleString('en-BD')}`:'Contact for price'}</b></div><div className="cart-qty"><button onClick={()=>onQty(p.id,p.qty-1)}><Minus size={14}/></button><b>{p.qty}</b><button onClick={()=>onQty(p.id,p.qty+1)}><Plus size={14}/></button></div><button className="remove-button" onClick={()=>onRemove(p.id)}><Trash2 size={17}/></button></div>)}</div>
    <aside className="cart-summary"><h3>Order summary</h3><div><span>Items</span><b>{cart.reduce((s,p)=>s+p.qty,0)}</b></div><div className="summary-total"><span>Subtotal</span><strong>{total?`৳${total.toLocaleString('en-BD')}`:'Contact for price'}</strong></div><p>Delivery charges and final availability will be confirmed by our team.</p><Link className="button button-full" to="/checkout">Proceed to checkout</Link></aside></div>}
  </main>
}
