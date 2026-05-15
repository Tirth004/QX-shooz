import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, qty);
    onClose();
  };

  return (
    <div className={`quick-view-modal open`}>
      <div className="quick-view-backdrop" onClick={onClose} />
      <div className="quick-view-content">
        <button className="quick-view-close" onClick={onClose}>×</button>

        {/* Gallery */}
        <div>
          <div className="gallery-main" style={{ aspectRatio: "1/1", marginBottom: 12 }}>
            <img src={product.images[activeImg]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div className="gallery-thumbs">
            {product.images.map((img, i) => (
              <div key={i} className={`gallery-thumb ${i === activeImg ? "active" : ""}`} onClick={() => setActiveImg(i)}>
                <img src={img} alt="" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-gray)", marginBottom: 8 }}>
            {product.vendor}
          </p>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            {product.name}
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span className="stars">{[...Array(5)].map((_, i) => <span key={i}>{i < Math.round(product.rating) ? "★" : "☆"}</span>)}</span>
            <span style={{ fontSize: 12, color: "var(--text-gray)" }}>({product.reviews} reviews)</span>
          </div>
          <div className="price-group" style={{ marginBottom: 24 }}>
            {product.salePrice ? (
              <>
                <span className="price-sale" style={{ fontSize: 22 }}>${product.salePrice.toFixed(2)}</span>
                <span className="price-original" style={{ fontSize: 16 }}>${product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="price-normal" style={{ fontSize: 22 }}>${product.price.toFixed(2)}</span>
            )}
          </div>

          <p className="option-label">Size</p>
          <div className="size-selector">
            {product.sizes?.map((s) => (
              <button key={s} className={`size-btn ${selectedSize === s ? "selected" : ""}`} onClick={() => setSelectedSize(s)}>
                {s}
              </button>
            ))}
          </div>

          <p className="option-label">Quantity</p>
          <div className="qty-selector" style={{ marginBottom: 20 }}>
            <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <button className="btn btn-primary add-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
          <button
            className={`btn ${wishlisted ? "wishlist-btn wishlisted" : "btn-outline wishlist-btn"}`}
            style={{ width: "100%", justifyContent: "center", marginTop: 8 }}
            onClick={() => toggleWishlist(product)}
          >
            {wishlisted ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}
          </button>

          <div style={{ marginTop: 20 }}>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              style={{ fontSize: 13, fontWeight: 600, textDecoration: "underline", color: "var(--black)" }}
            >
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
