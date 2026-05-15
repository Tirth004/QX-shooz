import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(""); }
  };

  return (
    <section className="newsletter-home-section">
      <div className="container">
        <div className="newsletter-box">
          <div className="newsletter-box-content">
            <h2 className="newsletter-box-title">SUBSCRIBE TO OUR NEWS ARTICALS</h2>
            <form className="newsletter-box-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </div>
          <div className="newsletter-box-image">
            <img src="/assets/images/imgi_228_newslatter-image.jpg" alt="Newsletter" />
          </div>
        </div>
      </div>
    </section>
  );
}
