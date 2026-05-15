import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <>
        <div className="page-header-section">
          <div className="container"><h1>My Wishlist</h1></div>
        </div>
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <div style={{ maxWidth: 480, margin: "0 auto" }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: "0 auto 24px", display: "block", opacity: 0.25 }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 28, marginBottom: 12 }}>Your wishlist is empty</h2>
              <p style={{ color: "var(--text-gray)", marginBottom: 32 }}>Save items you love to your wishlist.</p>
              <Link to="/shop" className="btn btn-primary" style={{ justifyContent: "center" }}>Explore Shop</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="page-header-section">
        <div className="container">
          <h1>My Wishlist ({wishlistItems.length})</h1>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="products-grid">
            {wishlistItems.map((item) => (
              <div key={item.id} className="product-card">
                <Link to={`/product/${item.id}`}>
                  <div className="product-img-wrap">
                    <img className="product-img-main" src={item.images[0]} alt={item.name} />
                    {item.images[1] && (
                      <img className="product-img-hover" src={item.images[1]} alt={item.name} />
                    )}
                    {item.discount && <div className="product-badges"><span className="badge badge-sale">-{item.discount}%</span></div>}
                    <button
                      className="add-to-cart-bar"
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(item); }}
                    >
                      Add to Cart
                    </button>
                  </div>
                  <div className="product-info">
                    <p className="product-vendor">{item.vendor}</p>
                    <h3 className="product-name">{item.name}</h3>
                    <div className="price-group">
                      {item.salePrice ? (
                        <>
                          <span className="price-sale">${item.salePrice.toFixed(2)}</span>
                          <span className="price-original">${item.price.toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="price-normal">${item.price.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Link>
                <div style={{ padding: "0 16px 16px" }}>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    style={{ fontSize: 12, color: "var(--text-gray)", textDecoration: "underline", cursor: "pointer" }}
                  >
                    Remove from Wishlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
