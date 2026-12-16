import { MessageCircle } from 'lucide-react'
const number = (import.meta.env.VITE_WHATSAPP_NUMBER || '8801747132848').replace(/\D/g,'')
export function whatsappLink(message) { return `https://wa.me/${number}?text=${encodeURIComponent(message)}` }
export default function WhatsAppButton({ message = 'Hello Phoenix Agrovet, I would like to know more about your products.' }) {
  return <a className="whatsapp-float" href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={22}/></a>
}
