
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { CartContext } from "../../context/CartContext.jsx";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const price = Number(product.price ?? 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const productImage =
    product.thumbnail || product.images?.[0] || product.image;

  const isOnSale = Boolean(
    product.onSale || product.discountPercentage >= 10
  );

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <article className="product-card">

        <div className="product-image-wrap">

          <img
            src={productImage}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />

          {isOnSale && (
            <span className="product-sale">
              SALE
            </span>
          )}

          <button
            className="quick-add"
            onClick={handleAddToCart}
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingBag size={17} />
          </button>

          <span className="image-index">
            NO. {String(product.id).padStart(2, "0")}
          </span>

        </div>

        <div className="product-details">

          <div className="product-meta">
            <span>{product.category}</span>
            <ArrowUpRight size={14} />
          </div>

          <h3>{product.title}</h3>

          <div className="product-card-bottom">

            <strong>{price}</strong>

            <button
              className="add-cart-button"
              onClick={handleAddToCart}
            >
              ADD TO BAG
              <ShoppingBag size={15} />
            </button>

          </div>

        </div>

      </article>
    </Link>
  );
}

export default ProductCard;
