import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [checkoutStatus, setCheckoutStatus] = useState("idle"); // idle, processing, success

  const handleCheckout = () => {
    setCheckoutStatus("processing");
    setTimeout(() => {
      setCheckoutStatus("success");
      clearCart();
      // Reset after some time
      setTimeout(() => {
        setCheckoutStatus("idle");
        setIsCartOpen(false);
      }, 3000);
    }, 2000);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`page-overlay ${isCartOpen ? "active" : ""}`}
        onClick={() => {
          setIsCartOpen(false);
          if (checkoutStatus === "success") setCheckoutStatus("idle");
        }}
      />

      {/* Drawer */}
      <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cart-drawer-header">
          <h3>Your Cart <span style={{ fontWeight: 400, color: "var(--text-gray)", fontSize: 14 }}>({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span></h3>
          <button className="cart-close-btn" onClick={() => {
            setIsCartOpen(false);
            if (checkoutStatus === "success") setCheckoutStatus("idle");
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {checkoutStatus === "success" ? (
          <div className="cart-empty" style={{ textAlign: "center", padding: "60px 20px" }}>
            <div className="success-icon" style={{ 
              width: "80px", 
              height: "80px", 
              background: "#4CAF50", 
              borderRadius: "50%", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              margin: "0 auto 20px",
              color: "white"
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 style={{ marginBottom: "10px" }}>Order Placed!</h2>
            <p style={{ color: "var(--text-gray)", marginBottom: "30px" }}>Thank you for your purchase. Your fake order has been processed successfully.</p>
            <button className="btn btn-primary" onClick={() => {
              setIsCartOpen(false);
              setCheckoutStatus("idle");
            }}>Back to Store</button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="cart-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p>Your cart is empty</p>
            <button
              className="btn btn-primary"
              onClick={() => setIsCartOpen(false)}
            >Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="cart-item">
                  <img className="cart-item-img" src={item.images[0]} alt={item.name} />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-size">Size: {item.size}</p>
                    <div className="cart-item-qty">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button>
                      <span className="qty-num">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
                      <span className="cart-item-price">
                        ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="cart-item-remove" onClick={() => removeFromCart(item.id, item.size)}>
                      Remove
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                className={`btn btn-primary ${checkoutStatus === "processing" ? "loading" : ""}`} 
                style={{ width: "100%", justifyContent: "center" }}
                onClick={handleCheckout}
                disabled={checkoutStatus === "processing"}
              >
                {checkoutStatus === "processing" ? "Processing..." : `Checkout — $${cartTotal.toFixed(2)}`}
              </button>
              <p className="free-shipping-note">
                {cartTotal >= 60
                  ? "✓ You qualify for free shipping!"
                  : `Add $${(60 - cartTotal).toFixed(2)} more for free shipping`}
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
