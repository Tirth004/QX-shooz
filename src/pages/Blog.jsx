import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "10 Must-Have Sneakers for Summer 2024",
    excerpt: "As the temperatures rise, so does the demand for stylish and breathable footwear. Discover our top picks for the hottest season.",
    category: "Style Guide",
    date: "March 20, 2024",
    readTime: "5 min read",
    img: "/assets/images/imgi_64_banner-1.png",
    slug: "must-have-sneakers-summer",
  },
  {
    id: 2,
    title: "How to Care for Your Leather Shoes",
    excerpt: "Proper leather care can extend the life of your favorite shoes by years. Learn the expert tips and tricks for keeping them looking brand new.",
    category: "Shoe Care",
    date: "March 12, 2024",
    readTime: "7 min read",
    img: "/assets/images/imgi_65_banner-2.png",
    slug: "leather-shoe-care-tips",
  },
  {
    id: 3,
    title: "The Ultimate Guide to Finding Your Perfect Fit",
    excerpt: "Shoe sizing can be tricky, especially when shopping online. Our complete guide helps you measure correctly every time.",
    category: "Style Guide",
    date: "February 28, 2024",
    readTime: "6 min read",
    img: "/assets/images/imgi_66_banner-3.png",
    slug: "finding-perfect-shoe-fit",
  },
  {
    id: 4,
    title: "Top Running Shoe Trends for Athletes",
    excerpt: "Whether you're a weekend jogger or a marathon runner, these are the running shoes redefining performance in 2024.",
    category: "Athletic",
    date: "February 15, 2024",
    readTime: "4 min read",
    img: "/assets/images/imgi_80_wide-banner.png",
    slug: "running-shoe-trends-2024",
  },
  {
    id: 5,
    title: "Office to Evening: Versatile Shoes for Every Occasion",
    excerpt: "Find out which styles transition seamlessly from a board meeting to a dinner date without skipping a beat.",
    category: "Style Guide",
    date: "January 30, 2024",
    readTime: "5 min read",
    img: "/assets/images/imgi_29_col-6.png",
    slug: "versatile-shoes-office-evening",
  },
  {
    id: 6,
    title: "Kids' Footwear: What Parents Should Know",
    excerpt: "Choosing the right shoes for growing feet is crucial. Our podiatrist-approved guide helps parents make the right choice.",
    category: "News",
    date: "January 18, 2024",
    readTime: "6 min read",
    img: "/assets/images/imgi_82_col-1.png",
    slug: "kids-footwear-guide",
  },
];

export default function Blog() {
  return (
    <>
      {/* Page Header */}
      <div className="page-header-section">
        <div className="container">
          <span className="section-tag">Tips, Trends & Style</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700 }}>
            Our Blog
          </h1>
        </div>
      </div>

      {/* Featured Post */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "center",
              background: "var(--off-white)",
              borderRadius: 16,
              overflow: "hidden",
              marginBottom: 64,
            }}
          >
            <div style={{ aspectRatio: "16/10", overflow: "hidden" }}>
              <img
                src="/assets/images/imgi_229_banner-01.webp"
                alt="Featured post"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "40px 40px 40px 0" }}>
              <span className="section-tag">Featured Post</span>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(22px,2.8vw,34px)",
                  fontWeight: 700,
                  lineHeight: 1.25,
                  marginBottom: 16,
                  color: "#111",
                }}
              >
                The Evolution of Athletic Footwear: From Court to Street
              </h2>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.8, marginBottom: 24 }}>
                From humble gym shoes to global fashion icons, discover how athletic footwear became one of the most influential style movements of our time.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                <span style={{ fontSize: 12, color: "#aaa" }}>April 5, 2024</span>
                <span style={{ fontSize: 12, color: "#aaa" }}>·</span>
                <span style={{ fontSize: 12, color: "#aaa" }}>8 min read</span>
              </div>
              <Link
                to="/blog"
                className="btn btn-primary"
                style={{ background: "var(--primary)", borderColor: "var(--primary)" }}
              >
                Read Article
              </Link>
            </div>
          </div>

          {/* Blog Grid */}
          <div className="section-header flex-between">
            <div>
              <span className="section-tag">Latest Articles</span>
              <h2 className="section-title">From the Blog</h2>
            </div>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <div key={post.id} className="blog-card">
                <div className="blog-card-img">
                  <img src={post.img} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <p className="blog-cat">{post.category}</p>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="blog-meta">{post.date} · {post.readTime}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "var(--primary)",
                        letterSpacing: "0.05em",
                        textDecoration: "none",
                      }}
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter CTA inside blog */}
          <div
            style={{
              marginTop: 72,
              background: "var(--primary)",
              borderRadius: 16,
              padding: "56px 48px",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(22px,2.5vw,32px)",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                Subscribe to Our Newsletter
              </h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.78)" }}>
                Get the latest shoe news, style guides, and exclusive offers delivered straight to your inbox.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: "flex", gap: 0, flexShrink: 0 }}
            >
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  padding: "13px 18px",
                  border: "none",
                  borderRadius: "4px 0 0 4px",
                  fontSize: 14,
                  width: 240,
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "13px 22px",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  borderRadius: "0 4px 4px 0",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
