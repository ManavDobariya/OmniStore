import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";

import { CartContext } from "../../context/CartContext.jsx";
import "./ProductDetail.css";

const USD_TO_INR = 85;

function ProductDetail() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);
        setSelectedImage(0);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "We couldn't find the product you're looking for."
              : `Failed to load product (HTTP ${response.status}).`
          );
        }

        const data = await response.json();
        setProduct({
          ...data,
          price: Math.round(Number(data.price ?? 0) * USD_TO_INR),
        });
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(
          err.message || "Something went wrong while loading this product."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <section className="product-detail-section">
        <div className="detail-status" role="status" aria-live="polite">
          <h3>Loading product...</h3>
          <p>Fetching product details from our catalog.</p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="product-detail-section">
        <div className="detail-status" role="alert">
          <AlertCircle size={35} strokeWidth={1.3} />
          <h3>Unable to load product.</h3>
          <p>{error || "Product data is unavailable."}</p>
          <Link to="/" className="detail-status-link">
            BACK TO COLLECTION
          </Link>
        </div>
      </section>
    );
  }

  const galleryImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.thumbnail
      ? [product.thumbnail]
      : [];

  const activeImage =
    galleryImages[selectedImage] || product.thumbnail || "";

  const formattedPrice = Number(product.price ?? 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const formattedRating =
    product.rating != null ? Number(product.rating).toFixed(1) : "N/A";

  const isOnSale = Boolean(
    product.onSale || product.discountPercentage >= 10
  );

  return (
    <section className="product-detail-section">
      <Link to="/" className="detail-back-link">
        <ArrowLeft size={15} />
        BACK TO COLLECTION
      </Link>

      <div className="product-detail-grid">
        <div className="detail-gallery">
          <div className="detail-main-image-wrap">
            {activeImage && (
              <img
                src={activeImage}
                alt={product.title}
                className="detail-main-image"
              />
            )}

            {isOnSale && <span className="detail-sale-badge">SALE</span>}

            <span className="detail-index-tag">
              NO. {String(product.id).padStart(2, "0")}
            </span>
          </div>

          {galleryImages.length > 1 && (
            <div className="detail-thumbnails">
              {galleryImages.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`detail-thumb-btn ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1} of ${product.title}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} preview ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <div className="detail-eyebrow-row">
            <span className="detail-eyebrow">{product.category}</span>
            {product.brand && (
              <span className="detail-brand">{product.brand}</span>
            )}
          </div>

          <h1>{product.title}</h1>

          <div className="detail-rating-row">
            <div
              className="detail-rating"
              aria-label={`Rated ${product.rating} out of 5`}
            >
              <Star size={15} fill="#e8192c" color="#e8192c" />
              <strong>{formattedRating}</strong>
              <span>/ 5.0</span>
            </div>

            {product.availabilityStatus && (
              <span className="detail-stock">
                {product.availabilityStatus}
              </span>
            )}
          </div>

          <div className="detail-price-row">
            <strong className="detail-price">{formattedPrice}</strong>
            {product.discountPercentage > 0 && (
              <span className="detail-discount">
                {Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          {(product.shippingInformation ||
            product.warrantyInformation ||
            product.returnPolicy) && (
            <div className="detail-specs">
              {product.shippingInformation && (
                <div className="detail-spec-item">
                  <span>SHIPPING</span>
                  <strong>{product.shippingInformation}</strong>
                </div>
              )}
              {product.warrantyInformation && (
                <div className="detail-spec-item">
                  <span>WARRANTY</span>
                  <strong>{product.warrantyInformation}</strong>
                </div>
              )}
              {product.returnPolicy && (
                <div className="detail-spec-item">
                  <span>RETURNS</span>
                  <strong>{product.returnPolicy}</strong>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="detail-add-button"
            onClick={() => addToCart(product)}
          >
            ADD TO CART
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
