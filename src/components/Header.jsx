import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, Menu, X, Phone } from 'lucide-react'
import { useState } from 'react'
import Logo from './Logo'

export default function Header({ cartCount = 0 }) {
  const [open, setOpen] = useState(false)
  const links = [['Home','/'],['Products','/products'],['About Us','/about'],['Contact','/contact']]
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="logo-link" onClick={() => setOpen(false)}><Logo /></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'main-nav nav-open' : 'main-nav'}>
        {links.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="nav-cart" to="/cart" onClick={() => setOpen(false)}><ShoppingCart size={17}/> Cart <b>{cartCount}</b></Link>
        <Link className="button button-small" to="/admin/login" onClick={() => setOpen(false)}>Admin Login</Link>
      </nav>
    </div>
  </header>
}
