import process from 'node:process'
import { writeFile } from 'node:fs/promises'
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, terminate } from 'firebase/firestore'

process.loadEnvFile('.env')

const config = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

if (!config.apiKey || !config.projectId || !config.appId) {
  throw new Error('Firebase environment variables are missing')
}

const app = initializeApp(config)
const db = getFirestore(app)

const baseUrl = 'https://phoenix-agrovet.web.app'

const staticUrls = [
  '/',
  '/products',
  '/about',
  '/contact',
]

console.log('Fetching products from Firebase...')

const snapshot = await getDocs(collection(db, 'products'))

const productUrls = snapshot.docs.map(
  product => `/products/${encodeURIComponent(product.id)}`
)

const urls = [...staticUrls, ...productUrls]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(path => `  <url>
    <loc>${baseUrl}${path}</loc>
  </url>`).join('\n')}
</urlset>
`

await writeFile('public/sitemap.xml', xml)
await terminate(db)

console.log(`Sitemap generated successfully: ${urls.length} URLs`)
