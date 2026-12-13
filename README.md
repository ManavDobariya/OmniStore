
# OmniStore 🛍️

A responsive e-commerce storefront built using React, React Router, and Vite, powered by the DummyJSON Products API.

## About the Project

OmniStore is a React frontend application that fetches live product data from DummyJSON, converts prices to INR (`₹`), manages global cart state with React Context and `localStorage`, supports search and category filtering, and provides client-side routing across the product grid, product detail pages, a validated checkout flow, and a 404 page.

## Features

- Responsive navigation header and footer
- Live product fetching from DummyJSON API (`useEffect` with loading and error states)
- Dynamic product grid with search and category filtering
- Client-side routing with React Router (`/`, `/product/:id`, `/checkout`, and `*` 404 Not Found)
- Product detail page with image gallery, description, rating, specs, and Add to Cart
- Global `CartContext` with `localStorage` persistence across refreshes
- Slide-over shopping bag drawer with quantity controls, INR totals, and checkout navigation
- Validated checkout page (required fields, 10-digit phone, 6-digit pincode, `SKILLME10` 10% coupon discount, and Order Placed confirmation)
- Responsive CSS Grid layout

## Tech Stack

- React (`createContext`, `useContext`, `useState`, `useEffect`)
- React Router (`react-router-dom`)
- JavaScript (ES6+)
- Vite
- CSS3
- HTML5

## Project Structure

```text
public/
├── _redirects
src/
├── components/
│   ├── Cart/
│   ├── Footer/
│   ├── Header/
│   ├── Hero/
│   ├── ProductCard/
│   └── ProductGrid/
├── context/
│   └── CartContext.jsx
├── Pages/
│   ├── Checkout/
│   ├── NotFound/
│   └── ProductDetail/
├── data/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Screenshots

<!-- Add your screenshots after running locally or deploying:
![Home Page](path-to-home-screenshot.png)
![Product Detail Page](path-to-detail-screenshot.png)
![Checkout & Order Summary](path-to-checkout-screenshot.png)
-->

_Capture screenshots of the Home collection grid, Product Detail page, Cart drawer, and Checkout/Order Placed screens and embed them here before pushing your final showcase._

## Installation

Clone the repository:

```bash
git clone https://github.com/ManavDobariya/OmniStore.git
```

Navigate to the project:

```bash
cd OmniStore
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Build & Deployment

Create a production build:

```bash
npm run build
```

The production bundle is output to `dist/`.

- **Netlify:** Deploy `dist/` (or connect your GitHub repo with build command `npm run build` and publish directory `dist`). `public/_redirects` is included (`/* /index.html 200`) so refreshing `/product/:id` or `/checkout` works without 404 errors.
- **Vercel:** Connect your GitHub repo with build command `npm run build` and output directory `dist`. `vercel.json` is included for SPA route rewrites.

## Learning Outcomes

- Fetching API data with `useEffect` and managing loading/error states
- Sharing global cart state across components with `createContext` and `useContext`
- Persisting cart state in `localStorage` with lazy `useState` initialization and `useEffect`
- Client-side routing with `BrowserRouter`, `Routes`, `Route`, and `Link`
- Building controlled forms with field-level validation
- Deploying a Vite SPA with fallback routing

## Author

Manav Dobariya

GitHub: https://github.com/ManavDobariya
