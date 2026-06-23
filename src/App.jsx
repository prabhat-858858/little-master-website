import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
// Palette: Deep teal (#0D4F4F) anchors authority; acid-lime (#B5E22D) pops
// as the signature accent (industrial freshness); pearl white (#F7FAF7);
// warm slate (#3A4A3A) for body text; coral (#E8553E) for CTA urgency.
// Typography: display = Syne (geometric, industrial), body = Inter.
// Signature: animated "drip" divider between sections — references liquid
// cleaning products without being illustrative.

const COLORS = {
  teal: "#0D4F4F",
  tealLight: "#155E5E",
  lime: "#B5E22D",
  pearl: "#F7FAF7",
  slate: "#3A4A3A",
  coral: "#E8553E",
  muted: "#6B7B6B",
  card: "#FFFFFF",
};

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "products", label: "Products" },
  { id: "sisal", label: "Sisal Division" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

const PRODUCTS = [
  {
    name: "Dish Wash Liquid",
    size: "500ml",
    price: "₹40/pc",
    volume: "6,000 pcs/month",
    icon: "🍽️",
    color: "#E8F5E9",
    accent: "#2E7D32",
    desc: "Powerful grease-cutting formula that leaves dishes sparkling. Safe on hands, tough on grease.",
    features: ["Grease-free rinse", "Gentle on hands", "Long-lasting lather"],
  },
  {
    name: "Hand Wash",
    size: "500ml & 250ml",
    price: "₹50 / ₹30",
    volume: "9,000 pcs/month",
    icon: "🤲",
    color: "#E3F2FD",
    accent: "#1565C0",
    desc: "Moisturising antibacterial hand wash. Rich lather cleanses while keeping skin soft.",
    features: ["Antibacterial", "Moisturising", "Fresh fragrance"],
  },
  {
    name: "White Phenyl",
    size: "1000ml",
    price: "₹50/pc",
    volume: "10,000 pcs/month",
    icon: "🧹",
    color: "#F3E5F5",
    accent: "#6A1B9A",
    desc: "Our top seller. Deep-cleaning phenyl disinfects floors and surfaces with a lasting clean scent.",
    features: ["Disinfectant", "Long-lasting scent", "All-surface safe"],
  },
  {
    name: "Tiles Cleaner",
    size: "1000ml",
    price: "₹35/pc",
    volume: "8,000 pcs/month",
    icon: "🪣",
    color: "#FFF8E1",
    accent: "#F57F17",
    desc: "Acid-based tiles cleaner removes stains, grime and mineral deposits from ceramic and vitrified tiles.",
    features: ["Stain removal", "Shine restorer", "No scrub needed"],
  },
  {
    name: "Toilet Cleaner",
    size: "500ml",
    price: "₹50/pc",
    volume: "5,000 pcs/month",
    icon: "🚽",
    color: "#FCE4EC",
    accent: "#AD1457",
    desc: "Thick-gel formula clings to bowl surfaces, removing stains and killing 99.9% of germs.",
    features: ["Thick gel", "99.9% germ kill", "Removes tough stains"],
  },
  {
    name: "Car Shampoo",
    size: "Bulk (kg)",
    price: "₹40/kg",
    volume: "4,000 kg/month",
    icon: "🚗",
    color: "#E0F7FA",
    accent: "#00695C",
    desc: "pH-balanced car shampoo produces rich foam that lifts dirt without stripping wax or paint protection.",
    features: ["pH balanced", "Streak-free finish", "Wax-safe formula"],
  },
];

const GALLERY_ITEMS = [
  { label: "Production Floor", emoji: "🏭", bg: "#0D4F4F" },
  { label: "Quality Control", emoji: "🔬", bg: "#155E5E" },
  { label: "Packaging Line", emoji: "📦", bg: "#1A6F6F" },
  { label: "Finished Goods", emoji: "🧴", bg: "#0D4F4F" },
  { label: "Delivery Fleet", emoji: "🚛", bg: "#155E5E" },
  { label: "Team at Work", emoji: "👷", bg: "#1A6F6F" },
];

// ─── HELPERS ────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── DRIP DIVIDER (signature element) ───────────────────────────────────────
function DripDivider({ flip = false }) {
  return (
    <div style={{ lineHeight: 0, transform: flip ? "scaleY(-1)" : "none" }}>
      <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
        <path
          d="M0,0 L1440,0 L1440,20 
             Q1380,40 1320,20 Q1260,0 1200,20 Q1140,40 1080,20 
             Q1020,0 960,20 Q900,40 840,20 Q780,0 720,20 
             Q660,40 600,20 Q540,0 480,20 Q420,40 360,20 
             Q300,0 240,20 Q180,40 120,25 
             L120,35 L100,55 L80,35 
             Q60,20 0,30 Z"
          fill={COLORS.teal}
        />
      </svg>
    </div>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar({ active, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id) => { setPage(id); setOpen(false); window.scrollTo(0, 0); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? COLORS.teal : "transparent",
      transition: "background 0.4s",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.25)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🧴</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", fontSize: 16, lineHeight: 1 }}>LITTLE MASTER</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 400, color: COLORS.lime, fontSize: 10, letterSpacing: 3 }}>CHEMICALS</div>
          </div>
        </button>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              background: active === l.id ? COLORS.lime : "none",
              border: "none", cursor: "pointer",
              color: active === l.id ? COLORS.teal : "#fff",
              fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13,
              padding: "6px 14px", borderRadius: 6,
              transition: "all 0.2s",
            }}>{l.label}</button>
          ))}
          <button onClick={() => go("contact")} style={{
            background: COLORS.coral, border: "none", cursor: "pointer",
            color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 700,
            fontSize: 13, padding: "8px 18px", borderRadius: 20, marginLeft: 8,
          }}>Get Quote</button>
        </div>

        {/* Mobile burger */}
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", fontSize: 26 }} className="mobile-burger">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: COLORS.teal, padding: "12px 24px 20px" }}>
          {NAV_LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              display: "block", width: "100%", textAlign: "left",
              background: active === l.id ? COLORS.lime : "none",
              border: "none", cursor: "pointer",
              color: active === l.id ? COLORS.teal : "#fff",
              fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15,
              padding: "12px 16px", borderRadius: 8, marginBottom: 4,
            }}>{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const stats = [
    { n: "18L+", label: "Monthly Revenue" },
    { n: "42,000+", label: "Units / Month" },
    { n: "6", label: "Product Lines" },
    { n: "2", label: "Business Units" },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.teal} 0%, #0A3838 60%, #071E1E 100%)`,
        display: "flex", alignItems: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: [400, 250, 180, 120, 80][i],
            height: [400, 250, 180, 120, 80][i],
            borderRadius: "50%",
            border: `1px solid rgba(181,226,45,${[0.06, 0.08, 0.1, 0.12, 0.15][i]})`,
            top: ["10%", "60%", "20%", "70%", "40%"][i],
            left: ["60%", "70%", "80%", "55%", "75%"][i],
            animation: `pulse ${[8, 6, 10, 7, 9][i]}s ease-in-out infinite alternate`,
          }} />
        ))}

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(181,226,45,0.12)", border: "1px solid rgba(181,226,45,0.3)",
              borderRadius: 20, padding: "6px 16px", marginBottom: 28,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.lime, display: "inline-block", animation: "blink 1.5s ease-in-out infinite" }} />
              <span style={{ color: COLORS.lime, fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>MANUFACTURING IN ODISHA SINCE 2020</span>
            </div>

            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(42px, 7vw, 80px)", lineHeight: 1.05,
              color: "#fff", margin: "0 0 24px",
            }}>
              Clean Homes.<br />
              <span style={{ color: COLORS.lime }}>Pure Chemistry.</span>
            </h1>

            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: 18, lineHeight: 1.7,
              color: "rgba(255,255,255,0.72)", margin: "0 0 40px", maxWidth: 540,
            }}>
              Little Master Chemicals manufactures premium household cleaning products — from dish wash to car shampoo — right out of Angul, Odisha. Trusted by homes and distributors across the region.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => setPage("products")} style={{
                background: COLORS.lime, color: COLORS.teal, border: "none", cursor: "pointer",
                fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15,
                padding: "14px 32px", borderRadius: 30, letterSpacing: 0.5,
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: `0 4px 24px rgba(181,226,45,0.4)`,
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                View Products →
              </button>
              <button onClick={() => setPage("contact")} style={{
                background: "transparent", color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.4)", cursor: "pointer",
                fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15,
                padding: "14px 32px", borderRadius: 30,
              }}>
                Become a Distributor
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 32, flexWrap: "wrap", marginTop: 64, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
              {stats.map(s => (
                <div key={s.n}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: COLORS.lime }}>{s.n}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DripDivider flip />

      {/* WHY US */}
      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: COLORS.coral, textTransform: "uppercase" }}>Why Choose Us</p>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: COLORS.slate, margin: "8px 0 0" }}>
                Made for Indian Homes
              </h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {[
              { icon: "🏭", title: "In-House Manufacturing", desc: "Full control over quality at our Angul facility. Every batch is tested before dispatch." },
              { icon: "💧", title: "Effective Formulas", desc: "Purpose-built chemistry for Indian water hardness, climate and usage patterns." },
              { icon: "📦", title: "Bulk & Retail Supply", desc: "We serve both individual retailers and large distributors with flexible MOQs." },
              { icon: "🤝", title: "Distributor Network", desc: "Actively expanding across Odisha. Become a distributor with attractive margins." },
            ].map((c, i) => (
              <FadeIn key={c.title} delay={i * 100}>
                <div style={{
                  background: "#fff", borderRadius: 16, padding: "32px 28px",
                  boxShadow: "0 2px 20px rgba(13,79,79,0.08)",
                  borderTop: `4px solid ${COLORS.lime}`,
                  height: "100%",
                }}>
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{c.icon}</div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: COLORS.teal, margin: "0 0 10px" }}>{c.title}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted, lineHeight: 1.7, margin: 0 }}>{c.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section style={{ background: COLORS.teal, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 48 }}>
              <div>
                <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: COLORS.lime, textTransform: "uppercase", margin: "0 0 6px" }}>Our Range</p>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(26px, 3.5vw, 40px)", color: "#fff", margin: 0 }}>6 Cleaning Solutions</h2>
              </div>
              <button onClick={() => setPage("products")} style={{
                background: COLORS.lime, color: COLORS.teal, border: "none", cursor: "pointer",
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14,
                padding: "12px 28px", borderRadius: 24,
              }}>See All Products →</button>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
            {PRODUCTS.map((p, i) => (
              <FadeIn key={p.name} delay={i * 80}>
                <div style={{
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 16, padding: "28px 20px", textAlign: "center",
                  cursor: "pointer", transition: "background 0.2s, transform 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(181,226,45,0.15)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}
                  onClick={() => setPage("products")}
                >
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{p.icon}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: COLORS.lime }}>{p.price}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: COLORS.coral, padding: "64px 24px", textAlign: "center" }}>
        <FadeIn>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 40px)", color: "#fff", margin: "0 0 16px" }}>
            Ready to Partner With Us?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.85)", margin: "0 0 32px" }}>
            Distributors and retailers across Odisha — let's grow together.
          </p>
          <button onClick={() => setPage("contact")} style={{
            background: "#fff", color: COLORS.coral, border: "none", cursor: "pointer",
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16,
            padding: "14px 40px", borderRadius: 30,
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}>Contact Us Today</button>
        </FadeIn>
      </section>
    </div>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div>
      <section style={{ background: COLORS.teal, padding: "140px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing:8, color: COLORS.lime, textTransform: "uppercase" }}>Our Story</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 58px)", color: "#fff", margin: "12px 2 24px" }}>
            About Little Master Chemicals
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "rgba(255,255,255,0.72)", lineHeight: 1.8 }}>
            A proprietorship born in Odisha with a mission to make quality cleaning products accessible to every Indian household.
          </p>
        </div>
      </section>

      <DripDivider flip />

      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48 }}>
          <FadeIn>
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32, color: COLORS.teal, margin: "0 0 20px" }}>Who We Are</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted, lineHeight: 1.9 }}>
                Little Master Chemicals is a proprietorship firm located at 83, Geetagram, Angul, Odisha — 759123. We manufacture a complete line of household cleaning products including dish wash liquid, hand wash, white phenyl, tiles cleaner, toilet cleaner, and car shampoo.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted, lineHeight: 1.9 }}>
                Our manufacturing facility is equipped to produce over 42,000 units per month, generating a monthly revenue of ₹18 lakhs and growing. We combine local expertise with quality-focused processes to serve households and businesses across the region.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32, color: COLORS.teal, margin: "0 0 20px" }}>Our Vision</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted, lineHeight: 1.9 }}>
                We believe every home deserves affordable, effective cleaning products — and that local manufacturing is the key to delivering them reliably. Our goal is to become the preferred cleaning products brand across Odisha and neighbouring states.
              </p>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 16 }}>
                {["Quality-first manufacturing", "Expanding distributor partnerships", "Sustainable production practices", "Supporting local employment in Angul"].map(v => (
                  <div key={v} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.lime, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.slate }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section style={{ background: COLORS.teal, padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: "#fff", textAlign: "center", marginBottom: 40 }}>Business At a Glance</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {[
              { label: "Business Type", value: "Proprietorship" },
              { label: "Location", value: "Angul, Odisha" },
              { label: "GST Registered", value: "Yes" },
              { label: "Monthly Output", value: "42,000+ units" },
              { label: "Monthly Revenue", value: "₹18,00,000" },
              { label: "Product Lines", value: "6 Categories" },
            ].map(i => (
              <FadeIn key={i.label} delay={80}>
                <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "24px 20px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: COLORS.lime }}>{i.value}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>{i.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── PRODUCTS PAGE ───────────────────────────────────────────────────────────
function ProductsPage({ setPage }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <section style={{ background: COLORS.teal, padding: "140px 24px 80px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: COLORS.lime, textTransform: "uppercase" }}>Our Products</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 56px)", color: "#fff", margin: "12px 0 20px" }}>
            Cleaning Solutions for Every Surface
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)" }}>
            6 purpose-built products manufactured at our Angul facility and trusted by households across Odisha.
          </p>
        </div>
      </section>

      <DripDivider flip />

      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 28 }}>
            {PRODUCTS.map((p, i) => (
              <FadeIn key={p.name} delay={i * 80}>
                <div style={{
                  background: "#fff", borderRadius: 20, overflow: "hidden",
                  boxShadow: "0 4px 24px rgba(13,79,79,0.1)",
                  cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s",
                  border: selected === i ? `2px solid ${COLORS.teal}` : "2px solid transparent",
                }}
                  onClick={() => setSelected(selected === i ? null : i)}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(13,79,79,0.18)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(13,79,79,0.1)"; }}
                >
                  <div style={{ background: p.color, padding: "32px 28px", display: "flex", alignItems: "center", gap: 20 }}>
                    <span style={{ fontSize: 56 }}>{p.icon}</span>
                    <div>
                      <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: p.accent, margin: "0 0 4px" }}>{p.name}</h3>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: p.accent, background: `${p.accent}18`, padding: "3px 10px", borderRadius: 10 }}>{p.size}</span>
                    </div>
                  </div>
                  <div style={{ padding: "24px 28px" }}>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted, lineHeight: 1.7, margin: "0 0 16px" }}>{p.desc}</p>
                    {selected === i && (
                      <div style={{ marginBottom: 16 }}>
                        {p.features.map(f => (
                          <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                            <span style={{ color: COLORS.teal, fontWeight: 700 }}>✓</span>
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.slate }}>{f}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: "1px solid #f0f0f0" }}>
                      <div>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: COLORS.teal }}>{p.price}</div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.muted }}>{p.volume}</div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); setPage("contact"); }} style={{
                        background: COLORS.teal, color: "#fff", border: "none", cursor: "pointer",
                        fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13,
                        padding: "8px 20px", borderRadius: 20,
                      }}>Enquire</button>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── SISAL PAGE ───────────────────────────────────────────────────────────────
function SisalPage() {
  const specs = [
    { label: "Daily Output", value: "1,000 kg" },
    { label: "Recovery Rate", value: "3–4%" },
    { label: "Land Required", value: "3 Acres" },
    { label: "Power", value: "20 HP (3-phase)" },
    { label: "Water/Day", value: "10,000–15,000 L" },
    { label: "Plants (3 yr)", value: "11–14 Lakh" },
  ];
  return (
    <div>
      <section style={{ background: `linear-gradient(135deg, #1A3A1A 0%, #2D5A2D 100%)`, padding: "140px 24px 80px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: "#A8E063", textTransform: "uppercase" }}>Agriculture & Fibre</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 56px)", color: "#fff", margin: "12px 0 24px" }}>
            Gajapati Sisal Fibre Extraction
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: "rgba(255,255,255,0.72)", lineHeight: 1.8 }}>
            Our second business unit: a sisal fibre extraction plant at Karadakhaman, Sambalpur — producing 1 tonne of dry sisal fibre per day through mechanical decortication.
          </p>
        </div>
      </section>

      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48, marginBottom: 64 }}>
            <FadeIn>
              <div>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: "#1A3A1A", margin: "0 0 20px" }}>About the Unit</h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted, lineHeight: 1.9 }}>
                  Gajapati Sisal Fibre Extraction is located at Karadakhaman, Salebhata, Reamal, Sambalpur District, Odisha (Pin: 768106). Its registered office is at 83, Geetagram, Angul.
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted, lineHeight: 1.9, marginTop: 16 }}>
                  Sisal plants take approximately 3 years to reach first harvest maturity. A single mature green leaf weighs ~600 grams and yields 3–4% dry fibre. To produce 1,000 kg of dry fibre daily, we require 25,000–30,000 kg of fresh leaves, sourced from 1,000–1,200 plants per day.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={150}>
              <div>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: "#1A3A1A", margin: "0 0 20px" }}>The Process</h2>
                {["Mature sisal leaves are harvested from plantation", "Leaves undergo mechanical decortication — crushing and scraping", "Fibres are washed using 10,000–15,000 litres of water per day", "Fibres are dried in open sheds (4,000 sq.ft)", "Finished dry sisal fibre is baled and dispatched"].map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#2D5A2D", color: "#A8E063", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>{i + 1}</div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.slate, margin: 0, lineHeight: 1.7, paddingTop: 5 }}>{step}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#1A3A1A", marginBottom: 24 }}>Technical Specifications</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
              {specs.map(s => (
                <div key={s.label} style={{ background: "#fff", borderRadius: 14, padding: "24px 20px", textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", borderTop: "4px solid #A8E063" }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#1A3A1A" }}>{s.value}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: COLORS.muted, marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div style={{ background: "#2D5A2D", borderRadius: 20, padding: "40px 36px", marginTop: 48, color: "#fff" }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, margin: "0 0 16px" }}>Infrastructure</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
                {[
                  { label: "Covered Machinery Shed", value: "3,000 sq.ft" },
                  { label: "Open Drying Shed", value: "4,000 sq.ft" },
                  { label: "Total Land", value: "3 Acres" },
                  { label: "Plantation (3 yrs)", value: "11–14 Lakh plants @ ₹20/plant" },
                ].map(i => (
                  <div key={i.label}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#A8E063" }}>{i.value}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{i.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── GALLERY PAGE ────────────────────────────────────────────────────────────
function GalleryPage() {
  return (
    <div>
      <section style={{ background: COLORS.teal, padding: "140px 24px 80px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: COLORS.lime, textTransform: "uppercase" }}>Gallery</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 54px)", color: "#fff", margin: "12px 0 20px" }}>
            Inside Little Master Chemicals
          </h1>
        </div>
      </section>
      <DripDivider flip />
      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {GALLERY_ITEMS.map((g, i) => (
              <FadeIn key={g.label} delay={i * 80}>
                <div style={{
                  background: g.bg, borderRadius: 20, overflow: "hidden",
                  aspectRatio: "4/3", display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  cursor: "pointer", position: "relative",
                  transition: "transform 0.3s",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                  <span style={{ fontSize: 72, marginBottom: 16 }}>{g.emoji}</span>
                  <div style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16,
                    color: COLORS.lime, letterSpacing: 1,
                  }}>{g.label}</div>
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    background: "linear-gradient(transparent, rgba(0,0,0,0.5))",
                    padding: "24px 20px 20px",
                  }} />
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn>
            <div style={{ textAlign: "center", marginTop: 48, padding: "32px", background: "#fff", borderRadius: 16, boxShadow: "0 2px 16px rgba(13,79,79,0.08)" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: COLORS.muted }}>
                📸 We're updating our photo gallery. Contact us on WhatsApp to see our facility and product range.
              </p>
              <a href="https://wa.me/919438327383" target="_blank" rel="noreferrer" style={{
                display: "inline-block", marginTop: 16,
                background: "#25D366", color: "#fff", textDecoration: "none",
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 14,
                padding: "12px 28px", borderRadius: 24,
              }}>Chat on WhatsApp</a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", type: "general", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.phone) return;
    const msg = `Hello Little Master Chemicals!%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AType: ${form.type}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919438327383?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <div>
      <section style={{ background: COLORS.teal, padding: "140px 24px 80px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 4, color: COLORS.lime, textTransform: "uppercase" }}>Get in Touch</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 54px)", color: "#fff", margin: "12px 0" }}>
            Contact & Distributor Enquiry
          </h1>
        </div>
      </section>
      <DripDivider flip />

      <section style={{ background: COLORS.pearl, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48 }}>
          {/* Info */}
          <FadeIn>
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.teal, margin: "0 0 28px" }}>Reach Us</h2>
              {[
                { icon: "📍", title: "Registered Office", text: "83, Geetagram, Angul, Odisha — 759123" },
                { icon: "🏭", title: "Sisal Unit", text: "Karadakhaman, Salebhata, Reamal, Sambalpur, Odisha — 768106" },
                { icon: "🕐", title: "Working Hours", text: "Mon–Sat: 9:00 AM – 6:00 PM" },
              ].map(c => (
                <div key={c.title} style={{ display: "flex", gap: 16, marginBottom: 28 }}>
                  <span style={{ fontSize: 24, flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: COLORS.slate }}>{c.title}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted, marginTop: 4 }}>{c.text}</div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 12 }}>
                <a href="https://wa.me/919438327383" target="_blank" rel="noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  background: "#25D366", color: "#fff", textDecoration: "none",
                  fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 15,
                  padding: "14px 28px", borderRadius: 30, marginBottom: 16,
                }}>
                  <span>💬</span> WhatsApp Us
                </a>
              </div>

              {/* Map placeholder */}
              <div style={{ marginTop: 28, background: "#dde8dd", borderRadius: 16, overflow: "hidden", height: 220, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 40 }}>🗺️</span>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.muted, textAlign: "center", margin: 0 }}>Angul, Odisha — 759123</p>
                <a href="https://maps.google.com/?q=Angul+Odisha" target="_blank" rel="noreferrer" style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.teal, fontWeight: 600 }}>Open in Google Maps →</a>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={150}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "40px 32px", boxShadow: "0 4px 30px rgba(13,79,79,0.1)" }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 64 }}>✅</div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: COLORS.teal, margin: "16px 0 8px" }}>Message Sent!</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted }}>We've opened WhatsApp with your message. We'll reply shortly.</p>
                  <button onClick={() => setSent(false)} style={{ marginTop: 20, background: COLORS.teal, color: "#fff", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: 600, padding: "10px 24px", borderRadius: 20 }}>Send Another</button>
                </div>
              ) : (
                <>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: COLORS.teal, margin: "0 0 24px" }}>Send an Enquiry</h3>
                  {[
                    { key: "name", label: "Full Name *", type: "text", placeholder: "Your name" },
                    { key: "phone", label: "Phone Number *", type: "tel", placeholder: "+91 XXXXX XXXXX" },
                    { key: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom: 18 }}>
                      <label style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.slate, display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        style={{
                          width: "100%", padding: "12px 16px", borderRadius: 10,
                          border: "1.5px solid #e0e0e0", fontFamily: "'Inter', sans-serif",
                          fontSize: 14, outline: "none", boxSizing: "border-box",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={e => e.target.style.borderColor = COLORS.teal}
                        onBlur={e => e.target.style.borderColor = "#e0e0e0"}
                      />
                    </div>
                  ))}
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.slate, display: "block", marginBottom: 6 }}>Enquiry Type</label>
                    <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1.5px solid #e0e0e0", fontFamily: "'Inter', sans-serif", fontSize: 14, outline: "none", boxSizing: "border-box", background: "#fff" }}>
                      <option value="general">General Enquiry</option>
                      <option value="distributor">Become a Distributor</option>
                      <option value="bulk">Bulk Order</option>
                      <option value="sisal">Sisal Fibre</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.slate, display: "block", marginBottom: 6 }}>Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us what you need..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1.5px solid #e0e0e0", fontFamily: "'Inter', sans-serif", fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box" }}
                    />
                  </div>
                  <button onClick={handleSubmit} style={{
                    width: "100%", background: COLORS.teal, color: "#fff", border: "none", cursor: "pointer",
                    fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15,
                    padding: "14px", borderRadius: 12,
                    transition: "background 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = COLORS.tealLight}
                    onMouseLeave={e => e.currentTarget.style.background = COLORS.teal}
                  >
                    Send via WhatsApp →
                  </button>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: COLORS.muted, textAlign: "center", marginTop: 12 }}>
                    Opens WhatsApp with your message pre-filled.
                  </p>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background: "#071E1E", padding: "60px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", fontSize: 18, marginBottom: 4 }}>LITTLE MASTER CHEMICALS</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.lime, marginBottom: 16 }}>Making Clean Easier</div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
              83, Geetagram, Angul,<br />Odisha — 759123
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: COLORS.lime, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Products</div>
            {PRODUCTS.map(p => (
              <button key={p.name} onClick={() => setPage("products")} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 8, padding: 0, textAlign: "left" }}>{p.icon} {p.name}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: COLORS.lime, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Quick Links</div>
            {NAV_LINKS.map(l => (
              <button key={l.id} onClick={() => setPage(l.id)} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 8, padding: 0, textAlign: "left" }}>{l.label}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: COLORS.lime, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Connect</div>
            <a href="https://wa.me/919438327383" target="_blank" rel="noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#25D366", color: "#fff", textDecoration: "none",
              fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13,
              padding: "10px 20px", borderRadius: 20,
            }}>💬 WhatsApp</a>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginTop: 16 }}>
              GST Registered<br />
              Mon–Sat: 9AM – 6PM
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, textAlign: "center" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", margin: 0 }}>
            © {new Date().getFullYear()} Little Master Chemicals, Angul, Odisha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  const pageMap = {
    home: <HomePage setPage={setPage} />,
    about: <AboutPage />,
    products: <ProductsPage setPage={setPage} />,
    sisal: <SisalPage />,
    gallery: <GalleryPage />,
    contact: <ContactPage />,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F7FAF7; }
        @keyframes pulse { from { transform: scale(1); opacity: 0.5; } to { transform: scale(1.08); opacity: 1; } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        .desktop-nav { display: flex; }
        .mobile-burger { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: block !important; }
        }
      `}</style>
      <Navbar active={page} setPage={(p) => { setPage(p); window.scrollTo(0, 0); }} />
      <main>{pageMap[page]}</main>
      <Footer setPage={setPage} />

      {/* Floating WhatsApp */}
      <a href="https://wa.me/919438327383" target="_blank" rel="noreferrer" style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 200,
        background: "#25D366", color: "#fff", textDecoration: "none",
        width: 56, height: 56, borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, boxShadow: "0 4px 20px rgba(37,211,102,0.5)",
        transition: "transform 0.2s",
      }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        title="Chat on WhatsApp"
      >💬</a>
    </>
  );
}
