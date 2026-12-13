import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Tag,
} from "lucide-react";

import { CartContext } from "../../context/CartContext.jsx";
import "./Checkout.css";

const VALID_COUPON = "SKILLME10";

function Checkout() {
  const { cart, cartTotal, clearCart } = useContext(CartContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
  });
  const [errors, setErrors] = useState({});
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState({ type: "", text: "" });
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const formatPrice = (price) =>
    Number(price ?? 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  const discountAmount =
    appliedCoupon === VALID_COUPON ? Math.round(cartTotal * 0.1) : 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleApplyCoupon = () => {
    const normalized = couponInput.trim().toUpperCase();

    if (!normalized) {
      setAppliedCoupon("");
      setCouponMessage({ type: "error", text: "Enter a coupon code." });
      return;
    }

    if (normalized === VALID_COUPON) {
      setAppliedCoupon(VALID_COUPON);
      setCouponInput(VALID_COUPON);
      setCouponMessage({
        type: "success",
        text: "SKILLME10 applied — 10% discount active.",
      });
      return;
    }

    setAppliedCoupon("");
    setCouponMessage({
      type: "error",
      text: "Invalid coupon code. Try SKILLME10.",
    });
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedAddress = formData.address.trim();
    const trimmedPincode = formData.pincode.trim();

    if (!trimmedName) {
      nextErrors.name = "Full name is required.";
    }

    if (!trimmedPhone) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!trimmedAddress) {
      nextErrors.address = "Delivery address is required.";
    }

    if (!trimmedPincode) {
      nextErrors.pincode = "Pincode is required.";
    } else if (!/^\d{6}$/.test(trimmedPincode)) {
      nextErrors.pincode = "Enter a valid 6-digit pincode.";
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderNumber = `OMN-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    setOrderConfirmation({
      orderNumber,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      pincode: formData.pincode.trim(),
      itemCount: totalItems,
      subtotal: cartTotal,
      discount: discountAmount,
      total: finalTotal,
      couponCode: appliedCoupon,
    });

    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (orderConfirmation) {
    return (
      <section className="checkout-section">
        <div className="order-placed-card">
          <div className="order-placed-icon">
            <CheckCircle2 size={38} strokeWidth={1.6} />
          </div>

          <span className="checkout-eyebrow">ORDER CONFIRMED</span>

          <h1>
            Order <span>placed.</span>
          </h1>

          <p className="order-placed-subtitle">
            Thank you, {orderConfirmation.name}. Your practice order has been
            recorded (no real payment was charged).
          </p>

          <div className="order-number-box">
            <span>ORDER NUMBER</span>
            <strong>{orderConfirmation.orderNumber}</strong>
          </div>

          <div className="order-placed-details">
            <div className="order-detail-row">
              <span>DELIVER TO</span>
              <strong>
                {orderConfirmation.address} — {orderConfirmation.pincode}
              </strong>
            </div>
            <div className="order-detail-row">
              <span>PHONE</span>
              <strong>{orderConfirmation.phone}</strong>
            </div>
            <div className="order-detail-row">
              <span>ITEMS</span>
              <strong>{orderConfirmation.itemCount}</strong>
            </div>
            {orderConfirmation.discount > 0 && (
              <div className="order-detail-row">
                <span>DISCOUNT ({orderConfirmation.couponCode})</span>
                <strong>-{formatPrice(orderConfirmation.discount)}</strong>
              </div>
            )}
            <div className="order-detail-row order-detail-total">
              <span>TOTAL</span>
              <strong>{formatPrice(orderConfirmation.total)}</strong>
            </div>
          </div>

          <Link to="/" className="checkout-primary-link">
            CONTINUE SHOPPING
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-section">
        <div className="checkout-empty-card">
          <div className="checkout-empty-icon">
            <ShoppingBag size={35} strokeWidth={1.3} />
          </div>

          <span className="checkout-eyebrow">CHECKOUT</span>

          <h1>
            Your bag is <span>empty.</span>
          </h1>

          <p>
            Add some items from the collection to review your order and check
            out.
          </p>

          <Link to="/" className="checkout-primary-link">
            <ArrowLeft size={16} />
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-section">
      <Link to="/" className="checkout-back-link">
        <ArrowLeft size={15} />
        BACK TO COLLECTION
      </Link>

      <div className="checkout-header">
        <span className="checkout-eyebrow">CHECKOUT</span>
        <h1>
          Complete your <span>order.</span>
        </h1>
        <p>Enter your delivery details below to place your practice order.</p>
      </div>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2>Shipping Details</h2>

          <div className="form-field">
            <label htmlFor="checkout-name">FULL NAME</label>
            <input
              id="checkout-name"
              name="name"
              type="text"
              placeholder="e.g. Jhon Doe"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
            {errors.name && (
              <span className="field-error" id="error-name" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="checkout-phone">PHONE NUMBER</label>
            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? "input-error" : ""}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
            />
            {errors.phone && (
              <span className="field-error" id="error-phone" role="alert">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="checkout-address">DELIVERY ADDRESS</label>
            <textarea
              id="checkout-address"
              name="address"
              rows={3}
              placeholder="House/Flat no., street, landmark, city"
              value={formData.address}
              onChange={handleChange}
              className={errors.address ? "input-error" : ""}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "error-address" : undefined}
            />
            {errors.address && (
              <span className="field-error" id="error-address" role="alert">
                {errors.address}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="checkout-pincode">PINCODE</label>
            <input
              id="checkout-pincode"
              name="pincode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="6-digit pincode"
              value={formData.pincode}
              onChange={handleChange}
              className={errors.pincode ? "input-error" : ""}
              aria-invalid={Boolean(errors.pincode)}
              aria-describedby={errors.pincode ? "error-pincode" : undefined}
            />
            {errors.pincode && (
              <span className="field-error" id="error-pincode" role="alert">
                {errors.pincode}
              </span>
            )}
          </div>

          <button type="submit" className="place-order-button">
            PLACE ORDER
            <ArrowRight size={17} />
          </button>
        </form>

        <aside className="order-summary">
          <div className="order-summary-header">
            <span>ORDER SUMMARY</span>
            <strong>
              {cart.reduce((sum, item) => sum + item.qty, 0)} ITEMS
            </strong>
          </div>

          <div className="summary-items-list">
            {cart.map((item) => (
              <div className="summary-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="summary-item-info">
                  <h3>{item.title}</h3>
                  <span>
                    Qty: {item.qty} × {formatPrice(item.price)}
                  </span>
                </div>

                <strong>{formatPrice(item.price * item.qty)}</strong>
              </div>
            ))}
          </div>

          <div className="coupon-box">
            <label htmlFor="coupon-code">
              <Tag size={13} />
              COUPON CODE
            </label>

            <div className="coupon-input-row">
              <input
                id="coupon-code"
                type="text"
                placeholder="Try SKILLME10"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button type="button" onClick={handleApplyCoupon}>
                APPLY
              </button>
            </div>

            {couponMessage.text && (
              <span
                className={`coupon-feedback ${
                  couponMessage.type === "success" ? "success" : "error"
                }`}
              >
                {couponMessage.text}
              </span>
            )}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="summary-row summary-discount">
                <span>Discount ({appliedCoupon} · 10%)</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Shipping</span>
              <span>FREE</span>
            </div>

            <div className="summary-row summary-grand-total">
              <strong>Total</strong>
              <strong>{formatPrice(finalTotal)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
