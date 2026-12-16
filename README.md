# Phoenix Agrovet

A modern veterinary healthcare and agricultural products platform built with React, Vite, and Firebase.

**Live Website:** https://phoenix-agrovet.web.app

## Overview

Phoenix Agrovet is a web-based platform designed to showcase veterinary medicines, animal healthcare products, feed additives, and nutritional solutions for poultry and livestock.

## Tech Stack

- React 18
- Vite 6
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting
- React Router
- Lucide React

## Features

- Product catalog and product listings
- Firebase-powered product data management
- Google Authentication
- Admin login and dashboard
- Product management interface
- Responsive user interface
- SEO-friendly product pages
- XML sitemap generation
- WhatsApp-based customer communication

## Getting Started

### 1. Install dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

### 3. Start development server

\`\`\`bash
npm run dev
\`\`\`

### 4. Build for production

\`\`\`bash
npm run build
\`\`\`

## Deployment

\`\`\`bash
firebase deploy --only hosting
\`\`\`

## Security

- Environment variables are excluded from Git.
- Never commit private credentials or service account keys.
- Configure Firebase Authentication and Firestore security rules appropriately.

## License

All rights reserved.
