import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate, Link } from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'
import { auth, isFirebaseConfigured } from '../lib/firebase'
export default function AdminLogin(){
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);const nav=useNavigate()
 async function submit(e){e.preventDefault();setBusy(true);setError('');try{const cred=await signInWithEmailAndPassword(auth,email,password);const token=await cred.user.getIdTokenResult(true);if(token.claims.admin===true)nav('/admin');else{setError('This account does not have admin permission.');await auth.signOut()}}catch(err){setError('Login failed. Check your email, password and Firebase setup.')}finally{setBusy(false)}}
 return <main className="admin-auth-wrap"><form className="admin-auth-card" onSubmit={submit}><div className="admin-auth-icon"><LockKeyhole/></div><span className="eyebrow">PHOENIX AGROVET</span><h1>Admin <em>sign in.</em></h1><p>Sign in with an authorised administrator account.</p>{!isFirebaseConfigured&&<div className="error-message">Firebase is not configured yet. Add your .env credentials first.</div>}<label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>{error&&<div className="error-message">{error}</div>}<button className="button button-full" disabled={busy||!isFirebaseConfigured}>{busy?'Signing in...':'Sign in to dashboard'}</button><Link className="back-link" to="/">← Back to website</Link></form></main>
}
