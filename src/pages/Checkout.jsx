import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import { placeOrder } from '../lib/data'
import { whatsappLink } from '../components/WhatsAppButton'
export default function Checkout({ cart, clearCart }) {
  const navigate = useNavigate()
  const [form,setForm] = useState({name:'',phone:'',address:'',email:'',notes:''})
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const total = cart.reduce((s,x)=>s+Number(x.price||0)*x.qty,0)
  const update = e=>setForm({...form,[e.target.name]:e.target.value})
  const summary = cart.map(p=>`${p.name} x ${p.qty}`).join('\n')
  const waMessage = `Phoenix Agrovet order inquiry\n${summary}\nCustomer: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nEstimated total: ৳${total}`
  async function submit(e) {
    e.preventDefault()
    if (!cart.length) return
    setBusy(true); setError('')
    try {
      await placeOrder({ customer:form, items:cart.map(({id,name,price,qty,category})=>({productId:id,name,price:Number(price||0),qty,category})), total, channel:'website' })
      clearCart()
      navigate('/order-success')
    } catch (err) {
      setError(err.code==='permission-denied'?'Order could not be submitted. Check Firebase Firestore Rules.': 'Could not submit order. Please try again or use WhatsApp.')
    } finally { setBusy(false) }
  }
  if (!cart.length) return <main className="page-shell container"><div className="empty-products"><ShoppingBag/><h2>No items to checkout</h2><Link className="button" to="/products">Browse products</Link></div></main>
  return <main className="page-shell container"><div className="page-hero"><span className="eyebrow">SECURE ORDER REQUEST</span><h1>Checkout.</h1><p>Share your contact details. Our team will confirm availability and delivery.</p></div>
    <div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><h2>Customer information</h2><div className="form-grid"><label>Full name *<input name="name" required value={form.name} onChange={update} placeholder="Your name"/></label><label>Phone number *<input name="phone" required pattern="[0-9+ -]{8,18}" value={form.phone} onChange={update} placeholder="01XXXXXXXXX"/></label><label className="span-two">Delivery address *<textarea name="address" required value={form.address} onChange={update} placeholder="Village, upazila, district..." rows="3"/></label><label className="span-two">Email (optional)<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label className="span-two">Order notes (optional)<textarea name="notes" value={form.notes} onChange={update} rows="2" placeholder="Any special instructions?"/></label></div>{error&&<div className="error-message">{error}</div>}<button className="button button-full" disabled={busy}>{busy?'Submitting...':'Place order request'}</button><a className="button button-whatsapp button-full" href={whatsappLink(waMessage)} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Continue with WhatsApp</a><p className="form-footnote">By placing an order request, you agree that Phoenix Agrovet may contact you to confirm product availability, price and delivery.</p></form>
    <aside className="cart-summary"><h3>Your order</h3>{cart.map(p=><div className="checkout-line" key={p.id}><span>{p.name} × {p.qty}</span><b>{p.price?`৳${(Number(p.price)*p.qty).toLocaleString('en-BD')}`:'—'}</b></div>)}<div className="summary-total"><span>Estimated subtotal</span><strong>{total?`৳${total.toLocaleString('en-BD')}`:'Contact for price'}</strong></div><p>Final price, stock and delivery details are confirmed by our team.</p></aside></div>
  </main>
}
