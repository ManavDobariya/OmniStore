
import { Search, X, SlidersHorizontal, AlertCircle } from "lucide-react";

import ProductCard from "../ProductCard/ProductCard.jsx";

import "./ProductGrid.css";

function ProductGrid({
  products,
  loading,
  error,
  search,
  setSearch,
  category,
  setCategory,
  onAddToCart,
}) {
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="collection" id="products">

      <div className="collection-header">

        <div>
          <span className="collection-eyebrow">
            THE OMNISTORE SELECTION
          </span>

          <h2>
            Explore the <span>collection.</span>
          </h2>

          <p>
            Thoughtfully picked products.
            Everyday essentials, elevated.
          </p>
        </div>

        <div className="collection-counter">
          <span>CURATED PRODUCTS</span>
          <strong>
            {loading || error
              ? "--"
              : filteredProducts.length.toString().padStart(2, "0")}
          </strong>
        </div>

      </div>

      {loading ? (
        <div className="empty-results" role="status" aria-live="polite">
          <h3>Loading products...</h3>
          <p>Fetching the latest items from our catalog.</p>
        </div>
      ) : error ? (
        <div className="empty-results" role="alert">
          <AlertCircle size={35} strokeWidth={1.3} />

          <h3>Unable to load products.</h3>

          <p>{error}</p>

          <button onClick={() => window.location.reload()}>
            TRY AGAIN
          </button>
        </div>
      ) : (
        <>
          <div className="collection-toolbar">

            <div className="category-filters">
              <SlidersHorizontal size={17} />

              {categories.map((item) => (
                <button
                  key={item}
                  className={`category-button ${
                    category === item ? "active" : ""
                  }`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search the collection..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />

              {search && (
                <button
                  className="clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

          </div>

          <div className="active-filter">
            <span>
              SHOWING {filteredProducts.length} PRODUCTS
            </span>

            {(search || category !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                CLEAR FILTERS <X size={13} />
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={35} strokeWidth={1.3} />

              <h3>No products found.</h3>

              <p>
                We couldn't find anything matching your search.
                Try another product or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                RESET COLLECTION
              </button>
            </div>
          )}
        </>
      )}

    </section>
  );
}

export default ProductGrid;
