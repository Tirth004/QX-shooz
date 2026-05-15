import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <div className="page-header-section">
        <div className="container">
          <span className="section-tag">We'd Love to Hear From You</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700 }}>
            Contact Us
          </h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <span className="section-tag">Get in Touch</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>We're Here to Help</h2>
              <p style={{ color: "var(--text-gray)", fontSize: 15, lineHeight: 1.8, marginBottom: 40 }}>
                Have a question about sizing, an order, or just want to say hello? Our team is here for you and we aim to respond within 24 hours.
              </p>

              {[
                { icon: "📍", title: "Our Store", text: "123 Shoe Street, Fashion District\nNew York, NY 10001" },
                { icon: "📞", title: "Phone", text: "+1 (800) 555-SHOE\nMon-Fri 9am-8pm EST" },
                { icon: "✉️", title: "Email", text: "hello@qxshooz.com\nSupport: support@qxshooz.com" },
              ].map((item) => (
                <div key={item.title} style={{ display: "flex", gap: 20, marginBottom: 32 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--black)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{item.title}</h4>
                    <p style={{ fontSize: 14, color: "var(--text-gray)", whiteSpace: "pre-line" }}>{item.text}</p>
                  </div>
                </div>
              ))}

              <div style={{ background: "var(--off-white)", borderRadius: "var(--radius-lg)", padding: 24 }}>
                <h4 style={{ fontWeight: 700, marginBottom: 12 }}>Store Hours</h4>
                {[
                  ["Monday – Friday", "9:00am – 8:00pm"],
                  ["Saturday", "10:00am – 6:00pm"],
                  ["Sunday", "11:00am – 5:00pm"],
                ].map(([day, hours]) => (
                  <div key={day} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "8px 0", borderBottom: "1px solid var(--mid-gray)" }}>
                    <span>{day}</span>
                    <span style={{ fontWeight: 600 }}>{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <div style={{ background: "var(--off-white)", borderRadius: "var(--radius-lg)", padding: 48, textAlign: "center" }}>
                  <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 26, fontWeight: 700, marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ color: "var(--text-gray)", marginBottom: 24 }}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another Message</button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input type="text" name="name" className="form-input" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input type="email" name="email" className="form-input" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select name="subject" className="form-select" value={form.subject} onChange={handleChange}>
                      <option value="">Select a topic</option>
                      <option>Order Inquiry</option>
                      <option>Size & Fit</option>
                      <option>Returns & Exchanges</option>
                      <option>Product Question</option>
                      <option>General Feedback</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea name="message" className="form-textarea" placeholder="Tell us how we can help..." value={form.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
