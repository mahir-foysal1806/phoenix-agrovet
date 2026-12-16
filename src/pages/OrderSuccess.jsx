import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
export default function OrderSuccess(){return <main className="page-shell container"><div className="success-card"><CheckCircle2 size={54}/><span className="eyebrow">REQUEST RECEIVED</span><h1>Thank you for<br/><em>your order.</em></h1><p>Your order request has been submitted. The Phoenix Agrovet team will contact you to confirm availability and delivery details.</p><Link className="button" to="/products">Continue browsing</Link></div></main>}
