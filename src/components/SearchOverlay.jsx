import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.vendor.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered.slice(0, 8));
  }, [query]);

  const handleSelect = (id) => {
    navigate(`/product/${id}`);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
  };

  return (
    <div className={`search-overlay ${isOpen ? "open" : ""}`} onKeyDown={handleKeyDown}>
      <div className="search-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search shoes, brands..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="search-close-btn" onClick={onClose}>✕</button>
      </div>

      {results.length > 0 && (
        <div className="search-results">
          {results.map((p) => (
            <div
              key={p.id}
              style={{ cursor: "pointer", background: "#f9f8f6", borderRadius: 8, overflow: "hidden" }}
              onClick={() => handleSelect(p.id)}
            >
              <img src={p.images[0]} alt={p.name} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover" }} />
              <div style={{ padding: "10px 12px" }}>
                <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{p.name}</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: p.salePrice ? "var(--sale-red)" : "var(--black)" }}>
                  ${(p.salePrice || p.price).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {query && results.length === 0 && (
        <p style={{ color: "var(--text-gray)", fontSize: 15 }}>No results found for "{query}"</p>
      )}

      {!query && (
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--text-gray)", fontSize: 14, marginBottom: 16 }}>Popular searches:</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {["Sneakers", "Boots", "Sandals", "Running", "Casual"].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                style={{
                  padding: "8px 20px",
                  border: "1px solid #e0dedd",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  background: "white",
                  color: "#333",
                  transition: "0.2s",
                }}
                onMouseEnter={(e) => { e.target.style.background = "#0a0a0a"; e.target.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.target.style.background = "#fff"; e.target.style.color = "#333"; }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
