
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <a href="/" className="logo">
          Omni<span>Store.</span>
        </a>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#footer">About</a>
        </nav>

        <button className="cart-button">
          <span>🛒</span>
          <span>Cart (0)</span>
        </button>

      </div>
    </header>
  );
}

export default Header;
