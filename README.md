# Book Worm — end-to-end React bookstore capstone

Responsive mock e-commerce bookstore based on the supplied AI Specialist Capstone presentation. This is a frontend demonstration with mock data and browser persistence; authentication, checkout and payment are simulated and do not connect to real services.

## Technology
- React 18 + TypeScript
- Vite + React Router v6
- Tailwind CSS configuration/utilities + SCSS
- Lucide React icons

## Start locally
```bash
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

Build and preview:
```bash
npm run build
npm run preview
```

## Customer journey / routes
| Route | Feature |
|---|---|
| `/login` | Demo member sign-in and guest entry |
| `/` | Home/catalogue, categories, brands, search, filters and order-history recommendations |
| `/book/:id` | Book details, delivery estimate and related books |
| `/cart` | Add/remove items, quantity controls and totals |
| `/checkout` | Delivery address, saved demo address, gift-point redemption and totals |
| `/payment` | Credit/debit card, UPI and wallet simulation |
| `/success` | Payment/purchase confirmation |
| `/orders` | Mock order history, Buy Again and cancellation within 48 hours |
| `/wishlist` | Saved books |
| `/writers` | Author directory and author book filtering |

## Structure
```text
src/
  components/books/       BookCard, BookCover
  components/layout/      AppLayout, Header, Footer
  context/                StoreContext (customer, cart, wishlist, orders, rewards)
  data/                   Mock books and categories
  pages/                  One component per routed page
  services.ts             Mock service boundary for later API integration
  styles/                 Global and component SCSS
  App.tsx                 Route configuration
  main.tsx                Application entry point
```

## Demo data and behaviours
- 12 fictional book records with descriptions, author, category, publisher/brand, format, language, ratings, price, stock and delivery estimate.
- CSS-rendered individual cover treatments (not real publisher artwork).
- Seeded sample order history so Buy Again and order-history-based recommendations can be demonstrated immediately.
- Customer demo sign-in and guest mode are persisted in localStorage.
- Cart, wishlist, orders and gift-point balance persist in localStorage.
- Gift points are applied as a rupee discount, limited by the available balance and cart subtotal.
- Order cancellation is available for 48 hours from order creation.
- Demo payment validates the selected method's sample fields and creates an order. It does not charge a card, UPI ID or wallet.

## Capstone architecture boundary
The source presentation identifies Member/Guest, Store, Catalog, Order, Payment and Shipping flows. It also names PostgreSQL, manual data modelling, OpenAPI specification generation and AI-augmented backend services. This deliverable is the frontend/mock-data phase. Replace the mock service boundary with API clients when a backend and OpenAPI contract are available. Never put database credentials or payment secrets in browser code.

## Demo login
The login screen has prefilled sample name/email for quick demonstration. You can edit them or continue as Guest. No password or real authentication service is used.
