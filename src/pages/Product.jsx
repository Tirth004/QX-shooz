import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "120px 24px" }}>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 32, marginBottom: 16 }}>Product Not Found</h2>
        <button className="btn btn-primary" onClick={() => navigate("/shop")}>Back to Shop</button>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, qty);
  };

  return (
    <>
      <div className="page-header-section" style={{ padding: "20px 0" }}>
        <div className="container">
          <div className="product-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/shop">Shop</Link>
            <span>›</span>
            <Link to={`/shop?category=${product.category}`} style={{ textTransform: "capitalize" }}>
              {product.category}
            </Link>
            <span>›</span>
            <span style={{ color: "var(--black)" }}>{product.name}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="product-detail">
            {/* Gallery */}
            <div className="product-gallery">
              <div className="gallery-main">
                <img src={product.images[activeImg]} alt={product.name} />
              </div>
              <div className="gallery-thumbs">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className={`gallery-thumb ${i === activeImg ? "active" : ""}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt="" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="product-detail-info">
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-gray)", marginBottom: 8 }}>
                {product.vendor}
              </p>
              <h1 className="product-detail-title">{product.name}</h1>

              <div className="product-detail-rating">
                <span className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>{i < Math.round(product.rating) ? "★" : "☆"}</span>
                  ))}
                </span>
                <span style={{ fontSize: 13, color: "var(--text-gray)" }}>
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="product-detail-price price-group">
                {product.salePrice ? (
                  <>
                    <span className="price-sale">${product.salePrice.toFixed(2)}</span>
                    <span className="price-original">${product.price.toFixed(2)}</span>
                    <span className="badge badge-sale">Save {product.discount}%</span>
                  </>
                ) : (
                  <span className="price-normal">${product.price.toFixed(2)}</span>
                )}
              </div>

              <p style={{ fontSize: 14, color: "var(--dark-gray)", lineHeight: 1.8, marginBottom: 28 }}>
                {product.description}
              </p>

              {/* Size */}
              <p className="option-label">Size</p>
              <div className="size-selector">
                {product.sizes?.map((s) => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? "selected" : ""}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <p className="option-label">Quantity</p>
              <div className="qty-selector">
                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span className="qty-num">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
              </div>

              {/* Colors */}
              <p className="option-label" style={{ marginBottom: 12 }}>Colors Available</p>
              <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
                {product.colors.map((c) => (
                  <span key={c} style={{
                    background: c === "white" ? "#fff" : c === "black" ? "#1a1a1a" : c === "brown" ? "#7B4B2A" : c === "beige" ? "#d4b896" : c === "red" ? "#c0392b" : c === "blue" ? "#2980b9" : c === "navy" ? "#1B2A4A" : c === "grey" ? "#888" : c === "gold" ? "#c8a96e" : c === "tan" ? "#c4a882" : c,
                    width: 24, height: 24, borderRadius: "50%",
                    border: "2px solid rgba(0,0,0,0.1)",
                    display: "inline-block",
                    title: c,
                  }} title={c} />
                ))}
              </div>

              <button className="btn btn-primary add-cart-btn" onClick={handleAddToCart}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Add to Cart
              </button>

              <button
                className={`btn ${wishlisted ? "wishlist-btn wishlisted" : "btn-outline wishlist-btn"}`}
                onClick={() => toggleWishlist(product)}
                style={{ width: "100%", justifyContent: "center", marginTop: 10 }}
              >
                {wishlisted ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}
              </button>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: 24, marginTop: 28, paddingTop: 24, borderTop: "1px solid var(--mid-gray)" }}>
                {["🚚 Free Shipping", "↩ Free Returns", "🔒 Secure Checkout"].map((b) => (
                  <span key={b} style={{ fontSize: 12, fontWeight: 500, color: "var(--text-gray)" }}>{b}</span>
                ))}
              </div>

              {/* Tabs */}
              <div className="product-tabs">
                <div className="tab-headers">
                  {["description", "reviews", "details"].map((tab) => (
                    <button
                      key={tab}
                      className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="tab-content">
                  {activeTab === "description" && (
                    <p>{product.description} Our shoes are crafted with premium materials to ensure durability and comfort. Each pair undergoes rigorous quality control to meet our high standards.</p>
                  )}
                  {activeTab === "reviews" && (
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                        <span style={{ fontFamily: "var(--font-serif)", fontSize: 48, fontWeight: 700 }}>{product.rating}</span>
                        <div>
                          <div className="stars">
                            {[...Array(5)].map((_, i) => <span key={i}>{i < Math.round(product.rating) ? "★" : "☆"}</span>)}
                          </div>
                          <p style={{ color: "var(--text-gray)", fontSize: 13 }}>Based on {product.reviews} reviews</p>
                        </div>
                      </div>
                      <p style={{ color: "var(--text-gray)" }}>Customer reviews are coming soon! Be the first to review this product.</p>
                    </div>
                  )}
                  {activeTab === "details" && (
                    <ul style={{ paddingLeft: 20, listStyle: "disc" }}>
                      <li>Category: {product.category}</li>
                      <li>Available Sizes: {product.sizes?.join(", ")}</li>
                      <li>Available Colors: {product.colors.join(", ")}</li>
                      <li>Brand: {product.vendor}</li>
                      <li>SKU: QX-{String(product.id).padStart(4, "0")}</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div style={{ marginTop: 80 }}>
              <div className="section-header">
                <span className="section-tag">You May Also Like</span>
                <h2 className="section-title">Related Products</h2>
              </div>
              <div className="products-grid">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
