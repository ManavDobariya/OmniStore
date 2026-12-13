
import { useContext } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

import { CartContext } from "../../context/CartContext.jsx";
import "./Cart.css";

function Cart() {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const formatPrice = (price) =>
    Number(price ?? 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen ? "visible" : ""}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer ${isCartOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isCartOpen}
      >

        <div className="cart-drawer-header">

          <div>
            <span className="cart-eyebrow">
              YOUR SELECTION
            </span>

            <h2>
              Shopping Bag <span>({cartCount})</span>
            </h2>
          </div>

          <button
            className="cart-close"
            onClick={closeCart}
            aria-label="Close cart"
            tabIndex={isCartOpen ? 0 : -1}
          >
            <X size={21} />
          </button>

        </div>

        {cart.length === 0 ? (

          <div className="cart-empty">

            <div className="cart-empty-icon">
              <ShoppingBag size={35} strokeWidth={1.3} />
            </div>

            <h3>Your bag is empty.</h3>

            <p>
              Looks like you haven't discovered
              your favourites yet.
            </p>

            <button onClick={closeCart} tabIndex={isCartOpen ? 0 : -1}>
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </button>

          </div>

        ) : (

          <>

            <div className="cart-items-list">

              {cart.map((item) => (

                <div className="cart-product" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="cart-product-info">

                    <h3>{item.title}</h3>

                    <p>{formatPrice(item.price)}</p>

                    <div className="cart-product-actions">

                      <div className="qty-control">

                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.title}`}
                          tabIndex={isCartOpen ? 0 : -1}
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.qty}</span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.title}`}
                          tabIndex={isCartOpen ? 0 : -1}
                        >
                          <Plus size={13} />
                        </button>

                      </div>

                      <button
                        className="cart-remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.title}`}
                        tabIndex={isCartOpen ? 0 : -1}
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>

                  </div>

                  <strong className="cart-line-total">
                    {formatPrice(item.price * item.qty)}
                  </strong>

                </div>

              ))}

            </div>

            <div className="cart-drawer-footer">

              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>

              <p>
                Shipping and taxes calculated at checkout.
              </p>

              <Link
                to="/checkout"
                className="checkout-button"
                onClick={closeCart}
                tabIndex={isCartOpen ? 0 : -1}
              >
                CHECKOUT
                <ArrowRight size={17} />
              </Link>

              <button
                className="continue-shopping"
                onClick={closeCart}
                tabIndex={isCartOpen ? 0 : -1}
              >
                <ShoppingCart size={15} />
                CONTINUE SHOPPING
              </button>

            </div>

          </>

        )}

      </aside>
    </>
  );
}

export default Cart;
