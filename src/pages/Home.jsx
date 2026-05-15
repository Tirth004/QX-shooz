import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import Newsletter from "../components/Newsletter";
import { products, reviews } from "../data/products";

// Tab IDs for Sneakers & Kicks section
const TABS = ["featured", "new-arrivals", "best-seller"];

const marqueeItems = [
  "Free Shipping Over $60",
  "New Arrivals Weekly",
  "Premium Quality Footwear",
  "30-Day Returns",
  "Customer Satisfaction Guaranteed",
  "Exclusive Member Discounts",
];

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("featured");

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  const tabProducts = {
    "featured": featuredProducts,
    "new-arrivals": newArrivals,
    "best-seller": bestSellers,
  };

  const shopCollections = [
    {
      id: 1,
      title: "Athletic Footwear",
      count: 8,
      img: "/assets/images/imgi_32_col-5.png",
      path: "/shop?category=athletic"
    },
    {
      id: 2,
      title: "Luxury Leather Shoes",
      count: 8,
      img: "/assets/images/imgi_29_col-6.png",
      path: "/shop?category=leather"
    },
    {
      id: 3,
      title: "Sustainable Footwear",
      count: 8,
      img: "/assets/images/imgi_30_col-1.png",
      path: "/shop?category=sustainable"
    },
    {
      id: 4,
      title: "Sandals & Slides",
      count: 8,
      img: "/assets/images/imgi_31_col-2.png",
      path: "/shop?category=sandals"
    }
  ];

  return (
    <>
      {/* 3. Hero banner section */}
      <Hero />

      {/* Marquee */}
      <div className="marquee-bar">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Features Strip */}
      <div className="features-strip">
        <div className="container">
          <div className="features-grid">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over $60" },
              { icon: "↩", title: "Easy Returns", desc: "30-day return policy" },
              { icon: "🔒", title: "Secure Payment", desc: "100% secure checkout" },
              { icon: "⭐", title: "Premium Quality", desc: "Handpicked styles" },
            ].map((f) => (
              <div className="feature-item" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Category Banners Section */}
      <section className="section category-banners-section">
        <div className="container">
          <div className="category-banners-grid">
            <div className="category-banner-card">
              <img src="/assets/images/imgi_9_grid-three-1.png" alt="Men Collections" loading="lazy" />
              <div className="category-banner-content">
                <p className="banner-tag">TRENDING</p>
                <h3 className="banner-title">Men<br />Collections</h3>
                <Link to="/shop?category=men" className="banner-link">SHOP NOW</Link>
              </div>
            </div>
            <div className="category-banner-card">
              <img src="/assets/images/imgi_10_grid-three-3.png" alt="Women Collections" loading="lazy" />
              <div className="category-banner-content">
                <p className="banner-tag">LATEST</p>
                <h3 className="banner-title">Women<br />Collections</h3>
                <Link to="/shop?category=women" className="banner-link">SHOP NOW</Link>
              </div>
            </div>
            <div className="category-banner-card">
              <img src="/assets/images/imgi_11_grid-three-2.png" alt="Kid Collections" loading="lazy" />
              <div className="category-banner-content">
                <p className="banner-tag">COMFORT</p>
                <h3 className="banner-title">Kid<br />Collections</h3>
                <Link to="/shop?category=kids" className="banner-link">SHOP NOW</Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section sneakers-section">
        <div className="container">
          <div className="sneakers-header">
            <p className="sneakers-eyebrow">THE LATEST TRENDS IN <em>ATHLETIC</em> FOOTWEAR</p>
            <h2 className="sneakers-title">Sneakers &amp; Kicks</h2>
            <div className="sneakers-tabs">
              <button
                className={`sneakers-tab${activeTab === "featured" ? " active" : ""}`}
                onClick={() => setActiveTab("featured")}
              >
                FEATURED
              </button>
              <button
                className={`sneakers-tab${activeTab === "new-arrivals" ? " active" : ""}`}
                onClick={() => setActiveTab("new-arrivals")}
              >
                NEW ARRIVALS
              </button>
              <button
                className={`sneakers-tab${activeTab === "best-seller" ? " active" : ""}`}
                onClick={() => setActiveTab("best-seller")}
              >
                BEST SELLER
              </button>
            </div>
          </div>
          <div className="products-grid">
            {(tabProducts[activeTab] || []).map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Promotional Banner Section */}
      <section className="section-full-width">
        <div className="wide-banner">
          <img src="/assets/images/imgi_80_wide-banner.png" alt="Comfort Meets Fashion" loading="lazy" />
          <div className="container wide-banner-inner">
            <div className="wide-banner-content">
              <span className="section-tag wide-eyebrow">COMFORT MEETS FASHION</span>
              <h2 className="section-title wide-title">
                Discover shoes that look great<br />and feel even better
              </h2>
              <p className="wide-desc">
                Our collection features comfortable and stylish footwear designed to keep your feet happy all day long.
              </p>
              <div className="wide-banner-btns">
                <Link to="/shop" className="btn btn-primary wide-btn">SHOP NOW &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="promo-strip">
        <div className="promo-strip-marquee">
          <span>Enjoy 20% off your entire order with the code SHOEFRESH20 &nbsp;&nbsp;&bull;&nbsp;&nbsp; Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</span>
          <span>Enjoy 20% off your entire order with the code SHOEFRESH20 &nbsp;&nbsp;&bull;&nbsp;&nbsp; Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</span>
          <span>Enjoy 20% off your entire order with the code SHOEFRESH20 &nbsp;&nbsp;&bull;&nbsp;&nbsp; Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</span>
        </div>
      </div>      {/* 4. Category Collection Cards - Boots & Booties (Moved here) */}
      <section className="qx-collections-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">
              STYLISH AND COMFORTABLE FOR EVERY SEASON
            </span>
            <h2 className="section-title">Boots &amp; Booties</h2>
            <p className="section-desc">
              Check out our collection of the top New Products that encourage conversion.
            </p>
          </div>
          <div className="boots-grid">
            {shopCollections.map((col) => (
              <Link to={col.path} key={col.id} className="boots-card">
                <div className="boots-img-wrap">
                  <img src={col.img} alt={col.title} className="boots-img" loading="lazy" />
                </div>
                <div className="boots-overlay">
                  <h3 className="boots-title">{col.title}</h3>
                  <span className="boots-count">{col.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Fashion Sneakers Section (Dark Theme) */}
      <section className="fashion-sneakers-section">
        <div className="container">
          <div className="fashion-section-header">
            <h2 className="fashion-section-title">Timeless styles for everyday wear</h2>
            <p className="fashion-section-subtitle">High-performance footwear for sports and workouts</p>
          </div>

          <div className="fashion-grid">
            <div className="fashion-card">
              <img src="/assets/images/imgi_33_five-col-banner-1.png" alt="Comfort Meets Fashion" loading="lazy" />
              <div className="fashion-card-content">
                <p className="fashion-card-tag">COMFORT MEETS FASHION</p>
                <h3 className="fashion-card-title">Discover shoes<br />that look great</h3>
                <Link to="/shop" className="fashion-card-link">SHOP NOW</Link>
              </div>
            </div>
            <div className="fashion-card">
              <img src="/assets/images/imgi_34_five-col-banner-2.png" alt="Elevate Your Look" loading="lazy" />
              <div className="fashion-card-content">
                <p className="fashion-card-tag">ELEVATE YOUR LOOK</p>
                <h3 className="fashion-card-title">Find the perfect pair of<br />shoes</h3>
                <Link to="/shop" className="fashion-card-link">SHOP NOW</Link>
              </div>
            </div>
            <div className="fashion-card">
              <img src="/assets/images/imgi_35_five-col-banner-3.png" alt="Step Into Style" loading="lazy" />
              <div className="fashion-card-content">
                <p className="fashion-card-tag">STEP INTO STYLE</p>
                <h3 className="fashion-card-title">The latest trends in<br />footwear</h3>
                <Link to="/shop" className="fashion-card-link">SHOP NOW</Link>
              </div>
            </div>
          </div>

          <div className="fashion-grid-large" style={{ marginTop: "30px" }}>
            <div className="fashion-card large">
              <img src="/assets/images/imgi_227_blog-1.png" alt="Shop By Brand" loading="lazy" />
              <div className="fashion-card-content">
                <p className="fashion-card-tag">SHOP BY BRAND</p>
                <h3 className="fashion-card-title">Find your favorite<br />brands and styles</h3>
                <Link to="/shop" className="fashion-card-link">SHOP NOW</Link>
              </div>
            </div>
            <div className="fashion-card large">
              <img src="/assets/images/imgi_37_five-col-banner-5.png" alt="Sale and Clearance" loading="lazy" />
              <div className="fashion-card-content">
                <p className="fashion-card-tag">SALE AND CLEARANCE</p>
                <h3 className="fashion-card-title">Shop our latest deals<br />and discounts</h3>
                <Link to="/shop" className="fashion-card-link">SHOP NOW</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Season's End Sale Section */}
      <section className="section sale-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">SEASON'S END SALE</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 5vw, 50px)', marginBottom: '15px' }}>
              Huge discounts on last season's styles
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto 48px', maxWidth: '600px', lineHeight: '1.6' }}>
              Himenacos nascetur tristique consequat mus ad.<br />
              Accumsan fringilla in laoreet id bibendum et.
            </p>
          </div>

          <div className="sale-grid">
            {products.slice(0, 9).map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="sale-card">
                <div className="sale-card-img">
                  <img src={product.images[0]} alt={product.name} />
                </div>
                <div className="sale-card-info">
                  <h3 className="sale-card-title">{product.name}</h3>
                  <p className="sale-card-price">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Popular Styles Section */}
      <section className="section popular-styles-section">
        <div className="container">
          <div className="popular-styles-grid">
            <div className="popular-styles-content">
              <span className="section-tag">OUR MOST POPULAR STYLES</span>
              <h2 className="popular-styles-title">
                Save big on shoes from last season
              </h2>
              <div className="popular-styles-text">
                <p>
                  Morbi natoque id finibus natoque sapien turpis elementum maximus. Sociosqu auctor a urna consequat laoreet nisi accumsan magna. Adipiscing vulputate nec euismod, a aliquam enim. Mi facilisi ex est habitant lacus sagittis vitae.
                </p>
                <p>
                  Molestie dolor mus vitae penatibus sed lectus convallis ut neque. Leo elementum euismod penatibus cras sociosqu aliquet tellus.
                </p>
              </div>
              <Link to="/shop" className="btn btn-primary popular-styles-btn">
                SHOP NOW &rarr;
              </Link>
            </div>

            <div className="popular-styles-images">
              <div className="popular-image-item tall">
                <img src="/assets/images/imgi_38_video-pic.png" alt="Popular Style 1" />
                <div className="image-icon-zoom">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                </div>
              </div>
              <div className="popular-image-item video">
                <img src="/assets/images/imgi_38_video-pic.png" alt="Popular Style 2" />
                <div className="image-icon-play">
                  <div className="play-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* 12. Store Locator Banner */}
      <section className="store-locator-section">
        <div className="container">
          <div className="store-locator-content">
            <h2 className="store-locator-text">Discover Our Stores: Your Local Shoe Haven</h2>
            <Link to="/contact" className="btn btn-store">FIND STORE</Link>
          </div>
        </div>
      </section>

      {/* 13. Brand Logo Section (Customer Feedback Highlights) */}
      <section className="section logo-grid-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Customer Feedback Highlights</h2>
            <p className="section-subtitle" style={{ margin: '0 auto 48px', maxWidth: '600px' }}>
              Laoreet ridiculus congue magna malesuada phasellus condimentum taciti mus primis.
            </p>
          </div>

          <div className="brand-logos-grid">
            {[
              "/assets/images/imgi_39_text-logo-1.png",
              "/assets/images/imgi_40_text-logo-2.png",
              "/assets/images/imgi_41_text-logo-3.png",
              "/assets/images/imgi_42_text-logo-11.png",
              "/assets/images/imgi_43_text-logo-5.png",
              "/assets/images/imgi_44_text-logo-6.png",
              "/assets/images/imgi_45_text-logo-7.png",
              "/assets/images/imgi_46_text-logo-8.png",
              "/assets/images/imgi_47_text-logo-9.png",
              "/assets/images/imgi_48_text-logo-10.png"
            ].map((src, i) => (
              <div key={i} className="brand-logo-item">
                <img src={src} alt={`Brand ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Blog Section */}
      <section className="section blog-home-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">FROM THE BLOG</span>
            <h2 className="section-title">Recently Our Posts</h2>
            <p className="section-subtitle" style={{ maxWidth: '600px' }}>
              Sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="blog-home-grid">
            {/* Featured Blog */}
            <Link to="/blog" className="blog-featured-card">
              <div className="blog-featured-img">
                <img src="/assets/images/blog-featured.png" alt="Featured Blog" />
              </div>
              <div className="blog-featured-content">
                <div className="blog-meta-white">
                  <span>Oct 28 2024</span>
                  <span className="meta-sep"></span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                    <span>0 comments</span>
                  </div>
                </div>
                <h3 className="blog-featured-title">The Future Of Footwear: A Look Ahead</h3>
              </div>
            </Link>

            {/* Blog List */}
            <div className="blog-home-list">
              {[
                {
                  id: 1,
                  title: "Eco-Friendly Footwear: Sustainable Style",
                  date: "Oct 28 2024",
                  img: "/assets/images/blog-1.png"
                },
                {
                  id: 2,
                  title: "The Ultimate Guide to Sneaker Care",
                  date: "Oct 17 2024",
                  img: "/assets/images/blog-2.png"
                },
                {
                  id: 3,
                  title: "How to Style Your Favorite Sneakers",
                  date: "Oct 17 2024",
                  img: "/assets/images/blog-3.png"
                }
              ].map((post) => (
                <Link to="/blog" key={post.id} className="blog-list-item">
                  <div className="blog-list-img">
                    <img src={post.img} alt={post.title} />
                  </div>
                  <div className="blog-list-info">
                    <div className="blog-meta-gray">
                      <span>{post.date}</span>
                      <span className="meta-sep"></span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                        <span>0 comments</span>
                      </div>
                    </div>
                    <h4 className="blog-list-title">{post.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Happy Customers</span>
            <h2 className="section-title">What They Say</h2>
          </div>
          <div className="reviews-grid">
            {reviews.map((r) => (
              <div key={r.id} className="review-card">
                <div className="review-stars stars">
                  {[...Array(5)].map((_, i) => <span key={i}>{i < r.rating ? "★" : "☆"}</span>)}
                </div>
                <p className="review-text">"{r.comment}"</p>
                <div className="reviewer-info">
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: "var(--mid-gray)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, fontWeight: 700, color: "var(--black)",
                    flexShrink: 0,
                  }}>
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="reviewer-name">{r.name}</p>
                    <p className="reviewer-product">{r.date} · {r.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter signup section */}
      <Newsletter />

      {/* Quick View */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
