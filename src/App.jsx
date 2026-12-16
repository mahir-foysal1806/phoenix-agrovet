import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import SEOManager from './components/SEOManager'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import About from './pages/About'
import Contact from './pages/Contact'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminProductForm from './pages/AdminProductForm'
import { auth, isFirebaseConfigured } from './lib/firebase'
import { getProducts } from './lib/data'

function ProtectedAdmin({user,children}) { return user?.admin ? children : <Navigate to="/admin/login" replace/> }
export default function App(){
 const [products,setProducts]=useState([]);const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('phoenix-cart')||'[]')}catch{return []}})
 const [user,setUser]=useState(null);const [loadingAuth,setLoadingAuth]=useState(true);const location=useLocation()
 useEffect(()=>{if(!isFirebaseConfigured){setLoadingAuth(false);return}return onAuthStateChanged(auth,async u=>{if(!u){setUser(null);setLoadingAuth(false);return}try{const t=await u.getIdTokenResult();setUser({uid:u.uid,admin:t.claims.admin===true})}catch{setUser({uid:u.uid,admin:false})}setLoadingAuth(false)})},[])
 useEffect(()=>{if(!isFirebaseConfigured)return;getProducts().then(setProducts).catch(e=>console.warn('Products unavailable:',e.message))},[location.pathname])
 useEffect(()=>{localStorage.setItem('phoenix-cart',JSON.stringify(cart))},[cart])
 function add(p,qty=1){setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+qty}:{...x}):[...old,{...p,qty}]})}
 function qty(id,n){setCart(old=>n<=0?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,qty:n}:x))}
 const adminPath=location.pathname.startsWith('/admin')
 if(adminPath&&loadingAuth)return <div className="loading-screen">Loading Phoenix Agrovet...</div>
 return <><SEOManager/>{!adminPath&&<Header cartCount={cart.reduce((s,p)=>s+p.qty,0)}/>}
 <Routes>
  <Route path="/" element={<Home products={products} onAdd={add}/>}/>
  <Route path="/products" element={<Products products={products} onAdd={add}/>}/>
  <Route path="/products/:id" element={<ProductDetails products={products} onAdd={add}/>}/>
  <Route path="/cart" element={<Cart cart={cart} onQty={qty} onRemove={id=>qty(id,0)}/>}/>
  <Route path="/checkout" element={<Checkout cart={cart} clearCart={()=>setCart([])}/>}/>
  <Route path="/order-success" element={<OrderSuccess/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/contact" element={<Contact/>}/>
  <Route path="/admin/login" element={<AdminLogin/>}/>
  <Route path="/admin" element={<ProtectedAdmin user={user}><AdminDashboard/></ProtectedAdmin>}/>
  <Route path="/admin/products/new" element={<ProtectedAdmin user={user}><AdminProductForm/></ProtectedAdmin>}/>
  <Route path="/admin/products/:id" element={<ProtectedAdmin user={user}><AdminProductForm/></ProtectedAdmin>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
 {!adminPath&&<><Footer/><WhatsAppButton/></>}
 </>
}
