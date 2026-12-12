
# OmniStore 🛍️

A responsive e-commerce storefront built using React, React Router, and Vite, powered by the DummyJSON Products API.

## About the Project

OmniStore is a React frontend application that fetches live product data from DummyJSON, converts prices to INR (`₹`), supports search and category filtering, and provides client-side navigation between the product grid, individual product detail pages, a slide-over shopping bag, and a 404 page.

## Features

- Responsive navigation header and footer
- Live product fetching from DummyJSON API (`useEffect` with loading and error states)
- Dynamic product grid with search and category filtering
- Client-side routing with React Router (`/`, `/product/:id`, and `*` 404 Not Found)
- Product detail page with image gallery, description, rating, specs, and Add to Cart
- Slide-over shopping bag drawer with quantity controls and live INR totals
- Responsive CSS Grid layout

## Tech Stack

- React
- React Router (`react-router-dom`)
- JavaScript (ES6+)
- Vite
- CSS3
- HTML5

## Project Structure

```text
src/
├── components/
│   ├── Cart/
│   ├── Footer/
│   ├── Header/
│   ├── Hero/
│   ├── ProductCard/
│   └── ProductGrid/
├── Pages/
│   ├── NotFound/
│   └── ProductDetail/
├── data/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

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

## Learning Outcomes

- Fetching API data with `useEffect` and managing loading/error states
- Client-side routing with `BrowserRouter`, `Routes`, `Route`, and `Link`
- Reading dynamic route parameters using `useParams`
- Managing shared cart and filter state across routes
- Creating responsive layouts

## Author

Manav Dobariya

GitHub: https://github.com/ManavDobariya
