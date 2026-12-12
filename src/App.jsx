import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import ProductGrid from "./components/ProductGrid/ProductGrid.jsx";
import ProductDetail from "./Pages/ProductDetail/ProductDetail.jsx";
import NotFound from "./Pages/NotFound/NotFound.jsx";
import Cart from "./components/Cart/Cart.jsx";
import Footer from "./components/Footer/Footer.jsx";

import "./App.css";

const USD_TO_INR = 85;

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://dummyjson.com/products?limit=30",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Failed to load products (HTTP ${response.status}).`);
        }

        const data = await response.json();
        const productsInINR = (
          Array.isArray(data.products) ? data.products : []
        ).map((item) => ({
          ...item,
          price: Math.round(Number(item.price ?? 0) * USD_TO_INR),
        }));
        setProducts(productsInINR);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(
          err.message || "Something went wrong while loading products."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // Add product to cart
  const onAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.thumbnail || product.images?.[0] || product.image,
          qty: 1,
        },
      ];
    });

    setIsCartOpen(true);
  };

  // Update product quantity
  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Total number of items
  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  // Total shopping amount
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />

                <ProductGrid
                  products={products}
                  loading={loading}
                  error={error}
                  search={search}
                  setSearch={setSearch}
                  category={category}
                  setCategory={setCategory}
                  onAddToCart={onAddToCart}
                />
              </>
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetail onAddToCart={onAddToCart} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;
