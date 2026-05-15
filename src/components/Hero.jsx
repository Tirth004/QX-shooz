import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    bg: "/assets/images/imgi_64_banner-1.png",
    eyebrow: "ELEVATE YOUR LOOK",
    title: "Find The Perfect Pair\nOf Shoes To Complete.",
    subtitle: "Explore our wide range of styles, colors, and materials to find the perfect shoes for any occasion.",
    cta: "Shop Now",
    ctaLink: "/shop",
    cta2: "View Collections",
    cta2Link: "/collections",
  },
  {
    bg: "/assets/images/imgi_65_banner-2.png",
    eyebrow: "NEW COLLECTION 2024",
    title: "Step Into Style\nWith Confidence.",
    subtitle: "Discover footwear that defines your personality. Premium quality — unbeatable comfort.",
    cta: "Shop New Arrivals",
    ctaLink: "/shop?tag=new",
    cta2: "Learn More",
    cta2Link: "/about",
  },
  {
    bg: "/assets/images/imgi_66_banner-3.png",
    eyebrow: "SALE — UP TO 40% OFF",
    title: "Your Favourite Pair\nAt The Best Price.",
    subtitle: "Handpicked shoes at prices you'll love. Limited time offer — shop before it's gone.",
    cta: "Shop the Sale",
    ctaLink: "/shop?tag=sale",
    cta2: "See Best Sellers",
    cta2Link: "/shop?tag=best-seller",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const t = setTimeout(next, 5500);
    return () => clearTimeout(t);
  }, [current, next]);

  return (
    <section className="hero">
      {slides.map((slide, i) => (
        <div key={i} className={`hero-slide ${i === current ? "active" : ""}`}>
          <img src={slide.bg} alt={slide.title} />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-eyebrow">{slide.eyebrow}</span>
              <h1 className="hero-title">
                {slide.title.split("\n").map((line, li) => (
                  <span key={li}>{line}<br /></span>
                ))}
              </h1>
              <p className="hero-subtitle">{slide.subtitle}</p>
              <div className="hero-actions">
                <Link to={slide.ctaLink} className="btn-hero-primary">
                  {slide.cta} →
                </Link>
                <Link to={slide.cta2Link} className="btn-hero-outline">
                  {slide.cta2}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button className="hero-arrow hero-arrow-prev" onClick={prev} aria-label="Previous slide">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <button className="hero-arrow hero-arrow-next" onClick={next} aria-label="Next slide">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
