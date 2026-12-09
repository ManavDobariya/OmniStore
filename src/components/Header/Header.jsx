
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import "./Header.css";

function Header({ cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="header-inner">

        <a href="#" className="brand">
          OMNI<span>STORE.</span>
          <sup>®</sup>
        </a>

        <nav className="header-nav">
          <a href="#">Home</a>
          <a href="#products">Collection</a>
          <a href="#footer">About us</a>
        </nav>

        <div className="header-actions">
          <button
            className="cart-trigger"
            onClick={onOpenCart}
            aria-label={`Open shopping cart, ${cartCount} items`}
          >
            <ShoppingBag size={19} strokeWidth={1.8} />

            <span>Bag</span>

            <span className="cart-count">
              {cartCount}
            </span>
          </button>

          <a href="#products" className="header-shop-link">
            SHOP NOW <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </header>
  );
}

export default Header;
