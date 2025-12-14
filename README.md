# Lumora – Full Stack eCommerce Platform

A full-featured, modern **eCommerce platform** built with a **Next.js 15 + React 19** frontend and a **Node.js/Express + TypeScript + MongoDB** backend. Lumora is designed with scalability, performance, and real-world business needs in mind, featuring advanced admin analytics, secure authentication, payment processing, and a smooth customer experience.

---

## 🔗 Project Structure

This repository contains **both client and server applications**:

```
root/
├── lumora-client   # Next.js 15 frontend
└── lumora-server   # Express + TypeScript backend
```

---

## 🚀 Tech Stack

### Frontend (lumora-client)

- **Next.js 15+** (App Router)
- **React 19**
- **TypeScript**
- **Redux Toolkit**
- **TailwindCSS 4**
- **Firebase Authentication**
- **GSAP**
- **React Hook Form**
- **Axios**
- **DND-Kit**

### Backend (lumora-server)

- **Node.js + Express**
- **TypeScript**
- **MongoDB + Mongoose**
- **JWT Authentication**
- **Cloudinary** (image storage)
- **Nodemailer** (email notifications)
- **Puppeteer**
- **SSLCommerz** (payment gateway)

---

## 🧩 Features

### 🛠️ Admin Features

- Admin dashboard
- Advanced analytics:
  - Total Revenue
  - Average Order Value
  - Total Customers
  - Total Products Sold
  - Completed / Cancelled / Returned order breakdown
  - Sales breakdown by category
  - Placed vs Cancelled orders chart
  - Payment vs Refund comparison
  - Revenue growth & customer growth insights
- Payment & Refund Management:
  - Full or partial refunds
  - Transaction history (payments & refunds)
- Product Management:
  - Create & update products
  - Product variations
  - Clone products
  - Homepage product collections (CMS-style control)
- Coupon System:
  - Percentage or flat discounts
  - Expiration dates
  - Usage limits
- Order Management:
  - View & manage all orders
  - Order status flow: Confirmed → Shipped → Delivered → Returned → Cancelled
  - Review and approve/reject customer requests

### ✅ Customer Features

- Email & social authentication (Local + Firebase)
- Profile management (shipping & billing addresses)
- Browse products & categories
- Advanced filtering & search
- Product details with reviews & related items
- Cart & checkout system
- Order cancellation & return requests
- Product reviews
- Email notifications for:
  - Account confirmation
  - Order placed
  - Order shipped
  - Order delivered
  - Refund issued
- Customer dashboard:
  - Order history
  - Order filtering & search
  - Order tracking
  - Invoice download

---

## ⚙️ Getting Started (Local Development)

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Sakib-Atreus/lumora-eCommerce
cd lumora-eCommerce
```

---

## 🖥️ Client Setup (lumora-client)

```bash
cd lumora-client
npm install
```

### Environment Variables

Create a `.env.local` file in `lumora-client`:

```env
# API Server
NEXT_PUBLIC_SERVER=https://example-server.com/api/v1

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_OWN_VALUE
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_OWN_VALUE
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_OWN_VALUE
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_OWN_VALUE
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_OWN_VALUE
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_OWN_VALUE
```

### Run Client

```bash
npm run dev
```

Open: **http://localhost:3000**

---

## 🧠 Server Setup (lumora-server)

```bash
cd lumora-server
npm install
```

### Environment Variables

Create an `env` folder at the server root and add `env/.env`:

```env
# Client URLs
PROD_CLIENT_DOMAIN=YOUR_OWN_VALUE
PROD_CLIENT_URL=YOUR_OWN_VALUE
DEV_CLIENT_DOMAIN=YOUR_OWN_VALUE
DEV_CLIENT_URL=YOUR_OWN_VALUE

# Server Config
PORT=YOUR_OWN_VALUE
NODE_ENV=YOUR_OWN_VALUE

# MongoDB
MONGO_URI=YOUR_OWN_VALUE

# JWT Secrets
ACCESS_TOKEN_SECRET=YOUR_OWN_VALUE
REFRESH_TOKEN_SECRET=YOUR_OWN_VALUE
CART_TOKEN_SECRET=YOUR_OWN_VALUE

# SMTP / Email
SMTP_USER_EMAIL=YOUR_OWN_VALUE
SMTP_APP_PASSWORD=YOUR_OWN_VALUE

# API
API_VERSION=YOUR_OWN_VALUE

# Admin Credentials
SUPERADMIN_EMAIL=YOUR_OWN_VALUE
SUPERADMIN_PASSWORD=YOUR_OWN_VALUE
DEMOADMIN_EMAIL=YOUR_OWN_VALUE
DEMOADMIN_PASSWORD=YOUR_OWN_VALUE

# Cloudinary
CLOUDINARY_API_KEY=YOUR_OWN_VALUE
CLOUDINARY_API_SECRET=YOUR_OWN_VALUE
CLOUDINARY_CLOUD_NAME=YOUR_OWN_VALUE

# SSLCommerz
SSL_STORE_ID=YOUR_OWN_VALUE
SSL_STORE_PASS=YOUR_OWN_VALUE
```

### Run Server

```bash
npm run dev
```

### Build & Run Production

```bash
npm run build
npm start
```

---

## 🧩 Notes

- Firebase handles **Google authentication**.
- Ensure MongoDB is running and accessible.
- Configure all environment variables carefully before deployment.
- Backend uses **module-alias** for clean imports (e.g. `@app`, `@utils`).
- Designed for real-world production use and scalability.

---

## 💻 Author

Developed by **Sakib**

---
