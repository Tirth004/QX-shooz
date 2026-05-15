import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

/* ─── Announcement messages (rotating) ── */
const announcements = [
  "Get 15% off your first purchase when you sign up for our newsletter.",
  "Enjoy 20% off your entire order with the code SHOEFRESH20.",
  "Free shipping on all orders over $60 — Shop now!",
];

export default function Header({ onSearchOpen }) {
  const [annIdx, setAnnIdx]         = useState(0);
  const [annVisible, setAnnVisible] = useState(true);
  const [scrolled, setScrolled]     = useState(false);
  const [isVisible, setIsVisible]   = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDrop, setOpenDrop]     = useState(null);

  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistCount }            = useWishlist();
  const location                     = useLocation();

  /* rotate announcement every 4s */
  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % announcements.length), 4000);
    return () => clearInterval(t);
  }, []);

  /* scroll behavior: hide on scroll down, show on scroll up */
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Shadow logic
      setScrolled(currentScrollY > 40);

      // Visibility logic
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  /* close mobile on navigate */
  useEffect(() => { setMobileOpen(false); setOpenDrop(null); }, [location.pathname]);

  /* ── Nav items matching original site ── */
  const navItems = [
    { label: "Home", path: "/" },
    {
      label: "Shop", path: "/shop",
      dropdown: [
        { label: "All Products",    path: "/shop" },
        { label: "Sneakers",        path: "/shop?category=sneakers" },
        { label: "Boots",           path: "/shop?category=boots" },
        { label: "Sandals & Slides",path: "/shop?category=sandals" },
        { label: "Athletic",        path: "/shop?category=athletic" },
        { label: "Formal",          path: "/shop?category=formal" },
      ],
    },
    {
      label: "Product", path: "/shop",
      dropdown: [
        { label: "New Arrivals",  path: "/shop?tag=new" },
        { label: "Best Sellers",  path: "/shop?tag=best-seller" },
        { label: "On Sale",       path: "/shop?tag=sale" },
        { label: "Featured",      path: "/shop?tag=featured" },
      ],
    },
    {
      label: "Blog", path: "/blog",
      dropdown: [
        { label: "All Posts",       path: "/blog" },
        { label: "Style Guides",    path: "/blog?cat=style" },
        { label: "Shoe Care Tips",  path: "/blog?cat=care" },
        { label: "News",            path: "/blog?cat=news" },
      ],
    },
    {
      label: "Pages", path: "/about",
      dropdown: [
        { label: "About Us",    path: "/about" },
        { label: "Contact Us",  path: "/contact" },
        { label: "Collections", path: "/collections" },
        { label: "Wishlist",    path: "/wishlist" },
        { label: "Size Chart",  path: "/about" },
      ],
    },
  ];

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <>
      {/* ═══ 1. ANNOUNCEMENT BAR (Infinite Marquee) ═══════════════════════════ */}
      {annVisible && (
        <div className="announce-bar">
          <div className="announce-marquee-track">
            {/* We duplicate the announcements twice to create an infinite scroll illusion */}
            {[...announcements, ...announcements].map((ann, i) => (
              <div key={i} className="announce-marquee-item">
                <span className="announce-text">{ann}</span>
                <span className="announce-dismiss" onClick={() => setAnnVisible(false)}>
                  Dismiss
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══ 2. TOP SECONDARY BAR ══════════════════════════ */}
      <div className="topbar">
        <div className="topbar-inner container">
          <span className="topbar-delivery">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:5}}>
              <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            One Day Delivery Available
          </span>
          <div className="topbar-right">
            <Link to="/about" className="topbar-link">Login</Link>
            <span className="topbar-sep">/</span>
            <Link to="/about" className="topbar-link">Register</Link>
            <div className="topbar-socials">
              {/* Facebook */}
              <a href="#" className="topbar-social" title="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Twitter */}
              <a href="#" className="topbar-social" title="Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="topbar-social" title="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ 3. MAIN HEADER ════════════════════════════════ */}
      <header className={`site-header ${scrolled ? "scrolled" : ""} ${isVisible ? "visible" : "hidden"}`}>
        <div className="container header-inner">

          {/* LOGO */}
          <Link to="/" className="site-logo">
            <img src="/assets/images/imgi_2_logo.png" alt="QX Shooz logo" />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="main-nav">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="nav-item"
                onMouseEnter={() => setOpenDrop(item.label)}
                onMouseLeave={() => setOpenDrop(null)}
              >
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? "active" : ""}`}
                >
                  {item.label}
                  {item.dropdown && (
                    <svg className="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  )}
                </Link>
                {item.dropdown && openDrop === item.label && (
                  <div className="nav-dropdown">
                    {item.dropdown.map((d) => (
                      <Link key={d.label} to={d.path} className="dropdown-item">
                        {d.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* BUY NOW with Sale badge */}
            <div className="nav-item nav-buynow">
              <Link to="/shop?tag=sale" className="nav-link buynow-link">
                Buy Now
                <span className="sale-badge">Sale</span>
              </Link>
            </div>
          </nav>

          {/* RIGHT ICONS */}
          <div className="header-icons">
            {/* Search */}
            <button className="hdr-icon-btn" onClick={onSearchOpen} title="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            {/* Account */}
            <Link to="/about" className="hdr-icon-btn" title="My Account">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="hdr-icon-btn" title="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span className="hdr-count">{wishlistCount}</span>
            </Link>

            {/* Cart */}
            <button className="hdr-icon-btn cart-icon-btn" onClick={() => setIsCartOpen(true)} title="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span className="hdr-count">{cartCount}</span>
            </button>

            {/* Hamburger */}
            <button
              className={`hamburger ${mobileOpen ? "open" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* ═══ MOBILE MENU ═══════════════════════════════════ */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <div key={item.label}>
            <Link to={item.path} className="mob-nav-link">
              {item.label}
            </Link>
            {item.dropdown && (
              <div className="mob-sub">
                {item.dropdown.map((d) => (
                  <Link key={d.label} to={d.path} className="mob-sub-link">{d.label}</Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <Link to="/shop?tag=sale" className="mob-nav-link" style={{ color: "var(--primary)" }}>
          Buy Now — Sale
        </Link>
      </div>
    </>
  );
}
