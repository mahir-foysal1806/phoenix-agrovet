import {
  addDoc, collection, deleteDoc, doc, getDocs, orderBy, query,
  serverTimestamp, updateDoc, limit
} from 'firebase/firestore'
import { db } from './firebase'

export async function getProducts() {
  const snap = await getDocs(
    query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(100))
  )
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function saveProduct(product, file, existingId) {
  const imageUrl = product.imageUrl || ''

  const payload = {
    ...product,
    imageUrl,
    imagePath: '',
    updatedAt: serverTimestamp()
  }

  if (existingId) {
    await updateDoc(doc(db, 'products', existingId), payload)
  } else {
    await addDoc(collection(db, 'products'), {
      ...payload,
      createdAt: serverTimestamp()
    })
  }
}

export async function removeProduct(product) {
  await deleteDoc(doc(db, 'products', product.id))
}

export async function placeOrder(order) {
  return addDoc(collection(db, 'orders'), {
    ...order,
    status: 'pending',
    createdAt: serverTimestamp()
  })
}

export async function getOrders() {
  const snap = await getDocs(
    query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(200))
  )
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function setOrderStatus(id, status) {
  await updateDoc(doc(db, 'orders', id), {
    status,
    updatedAt: serverTimestamp()
  })
}
