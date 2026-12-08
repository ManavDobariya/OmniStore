
import "./ProductCard.css";

function ProductCard({ product }) {
  const formattedPrice = product.price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <article className="product-card">

      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        {product.onSale && (
          <span className="sale-badge">SALE</span>
        )}
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.title}</h3>

        <div className="product-bottom">
          <span className="product-price">
            {formattedPrice}
          </span>

          <button className="add-button">
            View Product
          </button>
        </div>
      </div>

    </article>
  );
}

export default ProductCard;
