import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView && onQuickView(product);
  };

  return (
    <div className="product-card group">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-img-wrap">
          <img className="product-img-main" src={product.images[0]} alt={product.name} loading="lazy" />
          {product.images[1] && (
            <img className="product-img-hover" src={product.images[1]} alt={product.name} loading="lazy" />
          )}

          {/* Badges */}
          <div className="product-badges">
            {product.discount && (
              <span className="badge badge-sale">-{product.discount}%</span>
            )}
            {product.isNew && (
              <span className="badge badge-new">New</span>
            )}
          </div>
        </div>

        <div className="product-info-wrap" style={{ padding: "15px 0" }}>
          {product.colors && product.colors.length > 0 && (
            <div className="product-card-colors" style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
              {product.colors.slice(0, 3).map((color, idx) => (
                <span key={idx} style={{ 
                  width: "12px", 
                  height: "12px", 
                  borderRadius: "50%", 
                  background: color, 
                  border: "1px solid #eee",
                  boxShadow: "inset 0 1px 2px rgba(0,0,0,0.1)"
                }}></span>
              ))}
              {product.colors.length > 3 && (
                <span style={{ fontSize: "10px", color: "#888", fontWeight: 700 }}>+{product.colors.length - 3}</span>
              )}
            </div>
          )}
          <div className="product-info">
            <div className="price-group" style={{ marginBottom: "8px" }}>
              {product.salePrice ? (
                <>
                  <span className="price-sale" style={{ fontSize: "16px", fontWeight: 700, color: "#111" }}>${product.salePrice.toFixed(2)}</span>
                  <span className="price-original" style={{ fontSize: "14px", color: "#aaa", textDecoration: "line-through", marginLeft: "8px" }}>${product.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="price-normal" style={{ fontSize: "16px", fontWeight: 700, color: "#111" }}>${product.price.toFixed(2)}</span>
              )}
            </div>
            
            <h3 className="product-name" style={{ fontSize: "16px", fontWeight: 600, color: "#111", margin: "0 0 4px", transition: "color 0.3s" }}>{product.name}</h3>
            <p className="product-vendor" style={{ fontSize: "13px", color: "#888", margin: 0 }}>{product.vendor}</p>
          </div>

          <div className="product-actions-toolbar" style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between", 
            marginTop: "15px",
            paddingTop: "15px",
            borderTop: "1px dashed #eee"
          }}>
            <button className="add-to-cart-text-btn" onClick={handleAddToCart} style={{
              background: "none",
              border: "none",
              fontSize: "12px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              padding: 0,
              letterSpacing: "0.05em",
              color: "#111"
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              ADD TO CART
            </button>
            
            <div style={{ display: "flex", gap: "12px" }}>
              <button className="mini-icon-btn" onClick={handleQuickView} style={{ background: "none", border: "none", cursor: "pointer", color: "#111", padding: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                </svg>
              </button>
              <button className="mini-icon-btn" onClick={handleWishlist} style={{ background: "none", border: "none", cursor: "pointer", color: wishlisted ? "var(--primary)" : "#111", padding: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <button className="mini-icon-btn" style={{ background: "none", border: "none", cursor: "pointer", color: "#111", padding: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 3h5v5" /><path d="M4 20L21 3" /><path d="M21 16v5h-5" /><path d="M15 15l6 6" /><path d="M4 4l5 5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
