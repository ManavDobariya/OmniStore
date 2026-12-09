
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const price = product.price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <article className="product-card">

      <div className="product-image-wrap">

        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />

        {product.onSale && (
          <span className="product-sale">
            SALE
          </span>
        )}

        <button
          className="quick-add"
          onClick={() => onAddToCart(product)}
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
            onClick={() => onAddToCart(product)}
          >
            ADD TO BAG
            <ShoppingBag size={15} />
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;
