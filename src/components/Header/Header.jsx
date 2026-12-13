
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { CartContext } from "../../context/CartContext.jsx";
import "./Header.css";

function Header() {
  const { cartCount, openCart } = useContext(CartContext);

  return (
    <header className="header">
      <div className="header-inner">

        <Link to="/" className="brand">
          OMNI<span>STORE.</span>
          <sup>®</sup>
        </Link>

        <nav className="header-nav">
          <Link to="/">Home</Link>
          <Link to="/#products">Collection</Link>
          <a href="#footer">About us</a>
        </nav>

        <div className="header-actions">
          <button
            className="cart-trigger"
            onClick={openCart}
            aria-label={`Open shopping cart, ${cartCount} items`}
          >
            <ShoppingBag size={19} strokeWidth={1.8} />

            <span>Bag</span>

            <span className="cart-count">
              {cartCount}
            </span>
          </button>

          <Link to="/#products" className="header-shop-link">
            SHOP NOW <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;
