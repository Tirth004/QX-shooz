import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState } from "react";
import QuickViewModal from "../components/QuickViewModal";

const collectionsData = [
  {
    id: "men",
    title: "Men's Collection",
    desc: "Bold, durable, and effortlessly stylish footwear for the modern man.",
    img: "/assets/images/imgi_30_col-1.png",
    products: products.filter((p) => p.category === "men" || p.category === "formal"),
  },
  {
    id: "women",
    title: "Women's Collection",
    desc: "Elegant and fashion-forward shoes for every occasion.",
    img: "/assets/images/imgi_31_col-2.png",
    products: products.filter((p) => p.category === "women" || p.category === "sandals"),
  },
  {
    id: "new",
    title: "New Arrivals",
    desc: "Fresh styles just landed. Be the first to step into the latest trends.",
    img: "/assets/images/imgi_32_col-5.png",
    products: products.filter((p) => p.isNew),
  },
  {
    id: "best-seller",
    title: "Best Sellers",
    desc: "Our most-loved styles, worn and praised by thousands.",
    img: "/assets/images/imgi_29_col-6.png",
    products: products.filter((p) => p.isBestSeller),
  },
  {
    id: "sale",
    title: "Sale Collection",
    desc: "Premium styles at unbeatable prices. Limited time only.",
    img: "/assets/images/imgi_83_col-2.png",
    products: products.filter((p) => p.salePrice),
  },
  {
    id: "kids",
    title: "Kids Collection",
    desc: "Fun, durable shoes designed for active little feet.",
    img: "/assets/images/imgi_81_col-6.png",
    products: products.filter((p) => p.category === "kids"),
  },
];

export default function Collections() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <div className="page-header-section">
        <div className="container">
          <span className="section-tag">All Style Drops</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700 }}>
            Our Collections
          </h1>
        </div>
      </div>

      {/* Collection Highlights */}
      <section className="section" style={{ background: "var(--off-white)" }}>
        <div className="container">
          <div className="collections-grid">
            {collectionsData.map((col) => (
              <Link to={`/shop?${col.id.includes("-") ? "tag" : col.id === "new" || col.id === "best-seller" || col.id === "sale" ? "tag" : "category"}=${col.id}`} key={col.id} className="collection-card">
                <img src={col.img} alt={col.title} loading="lazy" />
                <div className="collection-card-overlay" />
                <div className="collection-card-label">
                  <h3 className="collection-card-title">{col.title}</h3>
                  <p className="collection-card-count">{col.products.length} Products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Each Collection Preview */}
      {collectionsData.slice(0, 3).map((col) => (
        <section key={col.id} className="section">
          <div className="container">
            <div className="section-header flex-between">
              <div>
                <h2 className="section-title">{col.title}</h2>
                <p className="section-subtitle">{col.desc}</p>
              </div>
              <Link to={`/shop?${col.id.includes("-") ? "tag" : "category"}=${col.id}`} className="btn btn-outline">
                Shop All
              </Link>
            </div>
            {col.products.length > 0 ? (
              <div className="products-grid">
                {col.products.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-gray)" }}>Coming soon!</p>
            )}
          </div>
        </section>
      ))}

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
