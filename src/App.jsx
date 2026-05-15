import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import SearchOverlay from "./components/SearchOverlay";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Collections from "./pages/Collections";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./styles/global.css";
import "./styles/components.css";
import BackToTop from "./components/ScrollToTop";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <Header onSearchOpen={() => setSearchOpen(true)} />
      <main>
        <ScrollToTop />
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/shop"        element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart"        element={<Cart />} />
          <Route path="/wishlist"    element={<Wishlist />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/blog"        element={<Blog />} />
          <Route path="/blog/:slug"  element={<Blog />} />
          <Route path="/about"       element={<About />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="*" element={
            <div style={{ textAlign:"center", padding:"120px 24px" }}>
              <h1 style={{ fontFamily:"var(--font-serif)", fontSize:72, marginBottom:16, color:"#111" }}>404</h1>
              <p style={{ color:"#888", marginBottom:32, fontSize:16 }}>Page not found.</p>
              <a href="/" className="btn" style={{ background:"var(--primary)", color:"#fff", borderColor:"var(--primary)" }}>Go Home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
