import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <>
        <div className="page-header-section">
          <div className="container">
            <h1>Your Shopping Cart</h1>
          </div>
        </div>
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <div style={{ margin: "0 auto", maxWidth: 480 }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: "0 auto 24px", display: "block", opacity: 0.25 }}>
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 28, marginBottom: 12 }}>Your cart is empty</h2>
              <p style={{ color: "var(--text-gray)", marginBottom: 32 }}>Looks like you haven't added any items yet.</p>
              <Link to="/shop" className="btn btn-primary" style={{ justifyContent: "center" }}>Continue Shopping</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const shipping = cartTotal >= 60 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const grandTotal = cartTotal + shipping + tax;

  return (
    <>
      <div className="page-header-section">
        <div className="container">
          <h1>Your Shopping Cart</h1>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="cart-page-layout">
            {/* Cart Table */}
            <div>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={`${item.id}-${item.size}`}>
                      <td>
                        <div className="cart-product-cell">
                          <Link to={`/product/${item.id}`}>
                            <img src={item.images[0]} alt={item.name} />
                          </Link>
                          <div>
                            <Link to={`/product/${item.id}`} style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 4 }}>
                              {item.name}
                            </Link>
                            <span style={{ fontSize: 12, color: "var(--text-gray)" }}>Size: {item.size}</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 14, fontWeight: 600 }}>
                        ${(item.salePrice || item.price).toFixed(2)}
                      </td>
                      <td>
                        <div className="cart-item-qty">
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button>
                          <span className="qty-num">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td style={{ fontSize: 15, fontWeight: 700 }}>
                        ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                      </td>
                      <td>
                        <button onClick={() => removeFromCart(item.id, item.size)} style={{ color: "var(--text-gray)", cursor: "pointer", fontSize: 18, transition: "color 0.2s" }}
                          onMouseEnter={(e) => e.target.style.color = "var(--sale-red)"}
                          onMouseLeave={(e) => e.target.style.color = "var(--text-gray)"}
                        >×</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <Link to="/shop" className="btn btn-outline">← Continue Shopping</Link>
                <button onClick={clearCart} className="btn" style={{ border: "1px solid var(--mid-gray)", color: "var(--text-gray)" }}>
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? "var(--green)" : "var(--black)" }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: 12, color: "var(--text-gray)", marginTop: 12 }}>
                  Add ${(60 - cartTotal).toFixed(2)} more to get free shipping
                </p>
              )}
              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
                Proceed to Checkout
              </button>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 16 }}>
                {["VISA", "MC", "PayPal"].map((p) => (
                  <span key={p} className="payment-icon" style={{ background: "var(--light-gray)", color: "var(--dark-gray)" }}>{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
