export default function About() {
  const stats = [
    { number: "50,000+", label: "Happy Customers" },
    { number: "500+", label: "Shoe Styles" },
    { number: "12+", label: "Years of Excellence" },
    { number: "98%", label: "Satisfaction Rate" },
  ];

  const team = [
    { name: "Alex Carter", role: "Founder & CEO", img: "/assets/images/imgi_63_filler1.png" },
    { name: "Jordan Lee", role: "Head of Design", img: "/assets/images/imgi_63_filler1.png" },
    { name: "Sam Rivera", role: "Customer Experience", img: "/assets/images/imgi_63_filler1.png" },
  ];

  return (
    <>
      {/* Hero */}
      <div className="about-hero">
        <img src="/assets/images/imgi_80_wide-banner.png" alt="About QX Shooz" />
        <div className="about-hero-content">
          <div>
            <span className="section-tag" style={{ marginBottom: 16, display: "block" }}>Our Story</span>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(36px,6vw,64px)", fontWeight: 700, color: "#fff" }}>
              Born to Walk in Style
            </h1>
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <span className="section-tag">Who We Are</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>We Live and Breathe Footwear</h2>
              <p style={{ color: "var(--text-gray)", lineHeight: 1.9, marginBottom: 20, fontSize: 15 }}>
                Founded in 2012, QX Shooz started with a simple mission: to make premium footwear accessible to everyone. We believe that the right pair of shoes can transform not just your outfit, but your entire day.
              </p>
              <p style={{ color: "var(--text-gray)", lineHeight: 1.9, marginBottom: 32, fontSize: 15 }}>
                From sourcing the finest materials to working with skilled craftspeople around the world, every step of our process is guided by our commitment to quality, comfort, and style.
              </p>
              <a href="/shop" className="btn btn-primary">Explore Our Collection</a>
            </div>
            <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", aspectRatio: "4/3" }}>
              <img src="/assets/images/imgi_229_banner-01.webp" alt="About us" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section" style={{ background: "var(--black)" }}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <p className="stat-number" style={{ color: "var(--accent)" }}>{s.number}</p>
                <p className="stat-label" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">What Drives Us</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { icon: "✦", title: "Quality First", desc: "Every shoe we sell meets our rigorous standards for materials, craftsmanship, and durability." },
              { icon: "♥", title: "Customer Love", desc: "Our customers are at the heart of everything we do. Your satisfaction is our greatest achievement." },
              { icon: "🌱", title: "Sustainability", desc: "We're committed to reducing our environmental footprint through responsible sourcing and packaging." },
            ].map((v) => (
              <div key={v.title} style={{ textAlign: "center", padding: "32px 24px", background: "var(--off-white)", borderRadius: "var(--radius-lg)" }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: "var(--text-gray)", fontSize: 14, lineHeight: 1.8 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "var(--off-white)" }}>
        <div className="container text-center">
          <span className="section-tag">Join the Family</span>
          <h2 className="section-title" style={{ marginBottom: 20 }}>Ready to Find Your Perfect Pair?</h2>
          <p style={{ color: "var(--text-gray)", marginBottom: 32, fontSize: 15 }}>
            Shop our latest collection and discover why thousands love QX Shooz.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/shop" className="btn btn-primary">Shop Now</a>
            <a href="/contact" className="btn btn-outline">Contact Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
