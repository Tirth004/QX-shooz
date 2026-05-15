import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import { products, categories } from "../data/products";

const ITEMS_PER_PAGE = 12;

const colorOptions = [
  { name: "white", hex: "#ffffff" },
  { name: "black", hex: "#1a1a1a" },
  { name: "brown", hex: "#7B4B2A" },
  { name: "beige", hex: "#d4b896" },
  { name: "red", hex: "#c0392b" },
  { name: "blue", hex: "#2980b9" },
  { name: "navy", hex: "#1B2A4A" },
  { name: "grey", hex: "#888888" },
  { name: "gold", hex: "#c8a96e" },
  { name: "tan", hex: "#c4a882" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Advanced Filters State
  const [filters, setFilters] = useState({
    collections: [],
    availability: ["in-stock"],
    price: { min: 0, max: 50 },
    brands: [],
    categories: [],
    colors: [],
    sizes: [],
    materials: [],
    types: [],
    tags: []
  });

  const [sortBy, setSortBy] = useState("alphabetical-az");

  const tagParam = searchParams.get("tag");
  const catParam = searchParams.get("category");

  useEffect(() => {
    if (catParam) setFilters(prev => ({ ...prev, collections: [catParam] }));
    if (tagParam) setFilters(prev => ({ ...prev, tags: [tagParam] }));
  }, [catParam, tagParam]);

  const filtered = useMemo(() => {
    let list = [...products];

    // Filter by Collection
    if (filters.collections.length > 0) {
      list = list.filter(p => filters.collections.includes(p.category));
    }

    // Filter by Availability
    if (filters.availability.length > 0) {
      list = list.filter(p => {
        if (filters.availability.includes("in-stock") && p.inStock) return true;
        if (filters.availability.includes("out-of-stock") && !p.inStock) return true;
        return false;
      });
    }

    // Filter by Price
    list = list.filter(p => {
      const price = p.salePrice || p.price;
      return price >= filters.price.min && price <= filters.price.max;
    });

    // Filter by Brand
    if (filters.brands.length > 0) {
      list = list.filter(p => filters.brands.includes(p.vendor));
    }

    // Filter by Category (Internal)
    if (filters.categories.length > 0) {
      list = list.filter(p => filters.categories.includes(p.type));
    }

    // Filter by Color
    if (filters.colors.length > 0) {
      list = list.filter(p => p.colors.some(c => filters.colors.includes(c)));
    }

    // Filter by Size
    if (filters.sizes.length > 0) {
      list = list.filter(p => p.sizes.some(s => filters.sizes.includes(s)));
    }

    // Filter by Material
    if (filters.materials.length > 0) {
      list = list.filter(p => filters.materials.includes(p.material));
    }

    // Filter by Tags
    if (filters.tags.length > 0) {
      list = list.filter(p => p.tags.some(t => filters.tags.includes(t)));
    }

    // Sort
    switch (sortBy) {
      case "price-asc": list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break;
      case "price-desc": list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break;
      case "alphabetical-az": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "alphabetical-za": list.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: list.sort((a, b) => b.isFeatured - a.isFeatured);
    }
    return list;
  }, [filters, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  const toggleFilter = (key, value) => {
    setFilters(prev => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const clearFilters = () => {
    setFilters({
      collections: [],
      availability: ["in-stock"],
      price: { min: 0, max: 100 },
      brands: [],
      categories: [],
      colors: [],
      sizes: [],
      materials: [],
      types: [],
      tags: []
    });
    setSortBy("featured");
    setSearchParams({});
  };

  const Sidebar = () => (
    <aside className="filter-sidebar" style={{ border: "none", padding: "10px 0" }}>
      {/* Collection */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Collection
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          {[
            { id: "athletic", label: "Athletic Footwear" },
            { id: "boots", label: "Boots for Every Occasion" },
            { id: "formal", label: "Luxury Leather Shoes" },
            { id: "sandals", label: "Sandals & Slides" },
            { id: "sneakers", label: "Sneakerhead's Haven" }
          ].map((cat) => (
            <label key={cat.id} className="filter-option" style={{ fontSize: 14, color: filters.collections.includes(cat.id) ? "var(--primary)" : "#555", display: "flex", justifyContent: "space-between", width: "100%", cursor: "pointer" }} onClick={() => toggleFilter("collections", cat.id)}>
              <span style={{ fontWeight: filters.collections.includes(cat.id) ? 700 : 400 }}>{cat.label}</span>
              <span style={{ color: "#aaa", fontSize: 13 }}>({products.filter((p) => p.category === cat.id).length})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Availability
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          <label className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("availability", "in-stock")}>
            <input type="checkbox" checked={filters.availability.includes("in-stock")} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
            In stock ({products.filter(p => p.inStock).length})
          </label>
          <label className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("availability", "out-of-stock")}>
            <input type="checkbox" checked={filters.availability.includes("out-of-stock")} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
            Out of stock ({products.filter(p => !p.inStock).length})
          </label>
        </div>
      </div>

      {/* Price */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Price
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15" /></svg>
        </p>
        <div className="price-slider-container" style={{ padding: "0 4px" }}>
          <input
            type="range"
            min="0"
            max="100"
            value={filters.price.max}
            onChange={(e) => setFilters(prev => ({ ...prev, price: { ...prev.price, max: Number(e.target.value) } }))}
            style={{ width: "100%", accentColor: "#111", marginBottom: 15 }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 14, color: "#888" }}>$</span>
            <input type="text" value={filters.price.min} readOnly style={{ width: "60px", padding: "8px", border: "1px solid #ebebeb", borderRadius: "4px", fontSize: 13 }} />
            <span style={{ fontSize: 14, color: "#888" }}>$</span>
            <input type="text" value={filters.price.max} readOnly style={{ width: "60px", padding: "8px", border: "1px solid #ebebeb", borderRadius: "4px", fontSize: 13 }} />
          </div>
        </div>
      </div>

      {/* Brand */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Brand
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14, maxHeight: 200, overflowY: "auto", paddingRight: 8 }}>
          {["AirWalk", "BoldWalks", "ComfortCreek", "CozySteps", "EcoStride", "GlamStep", "LuxeFeet", "ProSteps", "SportyFeet", "TrailBlazer", "UrbanStep"].map((brand) => (
            <label key={brand} className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("brands", brand)}>
              <input type="checkbox" checked={filters.brands.includes(brand)} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
              {brand} ({products.filter(p => p.vendor === brand).length})
            </label>
          ))}
        </div>
      </div>

      {/* Color */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Color
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15" /></svg>
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {[
            { name: "black", hex: "#000" },
            { name: "blue", hex: "#3b82f6" },
            { name: "brown", hex: "#7c2d12" },
            { name: "tan", hex: "#d97706" },
            { name: "red", hex: "#dc2626" },
            { name: "navy", hex: "#1f2937" },
            { name: "pink", hex: "#f472b6" },
            { name: "grey", hex: "#9ca3af" },
            { name: "white", hex: "#fff" }
          ].map((color, idx) => (
            <button
              key={idx}
              title={color.name}
              onClick={() => toggleFilter("colors", color.name)}
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: color.hex,
                border: filters.colors.includes(color.name) ? "2px solid var(--primary)" : "1px solid #ddd",
                cursor: "pointer",
                transform: filters.colors.includes(color.name) ? "scale(1.15)" : "none",
                transition: "all 0.2s"
              }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Size
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {["7", "8", "9", "10", "11", "12"].map((size) => (
            <button
              key={size}
              onClick={() => toggleFilter("sizes", size)}
              style={{
                height: 34,
                border: filters.sizes.includes(size) ? "1px solid #111" : "1px solid #ebebeb",
                background: filters.sizes.includes(size) ? "#111" : "#fff",
                color: filters.sizes.includes(size) ? "#fff" : "#555",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 4,
                transition: "all 0.2s"
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Material */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Material
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          {["Leather", "Canvas", "Mesh", "Suede", "Synthetic"].map((mat) => (
            <label key={mat} className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("materials", mat)}>
              <input type="checkbox" checked={filters.materials.includes(mat)} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
              {mat} ({products.filter(p => p.material === mat).length})
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Category
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          {["Running", "Casual", "Formal", "Training", "Outdoor"].map((cat) => (
            <label key={cat} className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("categories", cat)}>
              <input type="checkbox" checked={filters.categories.includes(cat)} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
              {cat} ({products.filter(p => p.tags.includes(cat.toLowerCase())).length})
            </label>
          ))}
        </div>
      </div>

      {/* Product Type */}
      <div className="filter-group" style={{ marginBottom: 28, borderBottom: "1px solid #ebebeb", paddingBottom: 24 }}>
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          Product type
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          {["Footwear", "Boots", "Sandals"].map((type) => (
            <label key={type} className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => toggleFilter("types", type)}>
              <input type="checkbox" checked={filters.types.includes(type)} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
              {type} ({products.filter(p => p.type === type).length})
            </label>
          ))}
        </div>
      </div>

      {/* More filters (Tags) */}
      <div className="filter-group">
        <p className="filter-group-title" style={{ color: "#111", fontSize: 13, textTransform: "none", fontWeight: 700, display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          More filters
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </p>
        <div className="filter-options" style={{ gap: 14 }}>
          {["featured", "new", "sale", "best-seller", "breathable", "waterproof"].map((tag) => (
            <label key={tag} className="filter-option" style={{ fontSize: 14, color: "#555", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textTransform: "capitalize" }} onClick={() => toggleFilter("tags", tag)}>
              <input type="checkbox" checked={filters.tags.includes(tag)} readOnly style={{ width: 18, height: 18, cursor: "pointer", accentColor: "var(--primary)" }} />
              {tag.replace("-", " ")} ({products.filter(p => p.tags.includes(tag)).length})
            </label>
          ))}
        </div>
      </div>
    </aside>
  );

  const currentHero = useMemo(() => {
    if (filters.collections.length === 0) return { title: "Products", img: "/assets/images/imgi_187_col-2.png" };
    const col = filters.collections[0];
    const data = [
      { id: "athletic", title: "Athletic Footwear", img: "/assets/images/imgi_100_col-5.png" },
      { id: "boots", title: "Boots for Every Occasion", img: "/assets/images/imgi_102_col-4.png" },
      { id: "formal", title: "Luxury Leather Shoes", img: "/assets/images/imgi_167_col-6.png" },
      { id: "sandals", title: "Sandals & Slides", img: "/assets/images/imgi_187_col-2.png" },
      { id: "sneakers", title: "Sneakerhead's Haven", img: "/assets/images/sneakerhead-haven-collection.png" }
    ].find(c => c.id === col);
    return data || { title: "Products", img: "/assets/images/imgi_187_col-2.png" };
  }, [filters.collections]);

  return (
    <>
      {/* Dynamic Hero Section */}
      <section className="shop-hero" style={{
        position: "relative",
        height: "450px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "#f5f5f5"
      }}>
        <img src={currentHero.img} alt={currentHero.title} style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "opacity 0.5s ease"
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.15)"
        }}></div>
        <h1 style={{
          position: "relative",
          zIndex: 2,
          color: "#fff",
          fontSize: "64px",
          fontWeight: 800,
          textShadow: "0 4px 20px rgba(0,0,0,0.2)",
          letterSpacing: "-0.02em"
        }}>{currentHero.title}</h1>
      </section>

      {/* Sub-Navigation Bar */}
      <div className="shop-sub-nav" style={{
        background: "#fff",
        borderBottom: "1px solid #eee",
        padding: "20px 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
      }}>
        <div className="container">
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap"
          }}>
            {[
              { id: "athletic", label: "Athletic Footwear" },
              { id: "boots", label: "Boots for Every Occasion" },
              { id: "formal", label: "Luxury Leather Shoes" },
              { id: "sandals", label: "Sandals & Slides" },
              { id: "sneakers", label: "Sneakerhead's Haven" }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilters(prev => ({ ...prev, collections: [cat.id] }))}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  fontSize: "14px",
                  fontWeight: filters.collections.includes(cat.id) ? 700 : 500,
                  color: filters.collections.includes(cat.id) ? "var(--primary)" : "#888",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  borderBottom: filters.collections.includes(cat.id) ? "2px solid var(--primary)" : "2px solid transparent",
                  paddingBottom: "4px"
                }}
              >
                {cat.label}
                <span style={{ fontSize: "12px", opacity: 0.6 }}>({products.filter(p => p.category === cat.id).length})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container">

          {/* Category Banner Grid - Only show on 'All Products' view */}
          {filters.collections.length === 0 && (
            <div className="collection-banner-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "20px",
              marginBottom: "60px"
            }}>
              {[
                { id: "athletic", label: "Athletic Footwear", img: "/assets/images/imgi_100_col-5.png" },
                { id: "boots", label: "Boots for Every Occasion", img: "/assets/images/imgi_102_col-4.png" },
                { id: "formal", label: "Luxury Leather Shoes", img: "/assets/images/imgi_167_col-6.png" },
                { id: "sandals", label: "Sandals & Slides", img: "/assets/images/imgi_187_col-2.png" },
                { id: "sneakers", label: "Sneakerhead's Haven", img: "/assets/images/sneakerhead-haven-collection.png" }
              ].map((col) => (
                <div key={col.id} className="collection-banner-card"
                  onClick={() => setFilters(prev => ({ ...prev, collections: [col.id] }))}
                  style={{
                    position: "relative",
                    height: "220px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                    border: filters.collections.includes(col.id) ? "3px solid var(--primary)" : "none"
                  }}>
                  <img src={col.img} alt={col.label} style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease"
                  }} />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px",
                    textAlign: "center",
                    background: "rgba(0,0,0,0.15)"
                  }}>
                    <h3 style={{
                      color: "#fff",
                      fontSize: "18px",
                      fontWeight: 700,
                      lineHeight: 1.2,
                      textShadow: "0 2px 10px rgba(0,0,0,0.3)"
                    }}>{col.label}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Topbar matching exact image */}
          <div className="shop-top-bar" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 50, paddingBottom: 24, borderBottom: "1px solid #eee", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 40, flex: 1 }}>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "#111", display: "flex", alignItems: "center", gap: 12 }}>
                Filter:
              </div>

              {/* Grid toggles */}
              <div style={{ display: "flex", border: "1px solid #eee", borderRadius: "4px", overflow: "hidden" }}>
                <button style={{ width: 44, height: 38, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1px solid #eee" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2.5"><rect x="3" y="3" width="7" height="18" /><rect x="14" y="3" width="7" height="18" /></svg>
                </button>
                <button style={{ width: 44, height: 38, background: "#f8f8f8", display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1px solid #eee" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="3"><rect x="3" y="3" width="5" height="18" /><rect x="10" y="3" width="5" height="18" /><rect x="17" y="3" width="5" height="18" /></svg>
                </button>
                <button style={{ width: 44, height: 38, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><rect x="2" y="3" width="4" height="18" /><rect x="8" y="3" width="4" height="18" /><rect x="14" y="3" width="4" height="18" /><rect x="20" y="3" width="4" height="18" /></svg>
                </button>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.05em" }}>Sort By:</span>
                <div style={{ position: "relative" }}>
                  <select
                    style={{ border: "none", fontSize: 14, color: "#111", background: "transparent", cursor: "pointer", outline: "none", WebkitAppearance: "none", paddingRight: 24, fontWeight: 600 }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="alphabetical-az">Alphabetically, A-Z</option>
                    <option value="alphabetical-za">Alphabetically, Z-A</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><polyline points="6 9 12 15 18 9" /></svg>
                </div>
              </div>

              <span style={{ fontSize: 14, color: "#888", fontWeight: 600 }}>{filtered.length} Products</span>
            </div>
          </div>

          <div className="shop-layout">
            {/* Sidebar - Desktop */}
            <div className="filter-sidebar-desktop" style={{ width: 250, paddingRight: 20 }}>
              <Sidebar />
            </div>

            {/* Products */}
            <div style={{ flex: 1 }}>
              {paginated.length === 0 ? (
                <div style={{ textAlign: "center", padding: "100px 0", color: "#888", background: "#f9f9f9", borderRadius: 16 }}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ marginBottom: 20, opacity: 0.3 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                  <p style={{ fontSize: 18, fontWeight: 600, color: "#111", marginBottom: 8 }}>No products found</p>
                  <p style={{ fontSize: 14, marginBottom: 24 }}>Try adjusting your filters to find what you're looking for.</p>
                  <button className="btn btn-primary" onClick={clearFilters} style={{ padding: "12px 32px" }}>Clear All Filters</button>
                </div>
              ) : (
                <div className="products-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: 30 }}>
                  {paginated.map((p) => (
                    <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                  >‹</button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                  >›</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
