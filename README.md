# ShopPilot Commerce

A mobile-first ecommerce starter built with React, Next.js App Router, Node, Express, PostgreSQL, and Prisma ORM.

## Pages

- Home
- Product Listing
- Product Detail
- Cart
- Checkout
- Login/Register
- Orders
- Profile
- Admin Dashboard
- Wishlist
- Contact Us
- FAQ
- Privacy Policy
- Terms & Conditions

## Run

```bash
npm install
npm run dev
```

The Next.js frontend runs on `http://localhost:3000`.

For the Express API:

```bash
cp .env.example .env
npm run prisma:generate
npm run api:dev
```

Add your Razorpay test credentials to `.env` before testing checkout:

```bash
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
```

## Stack

- React.js + Next.js App Router
- Node.js + Express.js
- PostgreSQL
- Prisma ORM
- TypeScript
