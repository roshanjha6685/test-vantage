import { useState, useEffect } from "react";

const NAV_ITEMS = ["About Us", "Academics", "Pastoral Care", "Sports & Arts", "Life at Vantage", "Results and Placements", "Admissions"];

const BLOGS = [
  "Artificial Intelligence: Pioneering Holistic Development for Young Women — March 9, 2026",
  "Vantage Hall Girls' Residential School Becomes a Member of the Indian Green Building Council",
  "Annual Sports Day 2026: Celebrating Excellence in Athletics and Team Spirit",
];

const STATS = [
  { rank: "RANKED 3RD OVERALL (ALL INDIA)", by: "By Outlook India" },
  { rank: "CERTIFIED INSTITUTION OF HAPPINESS", by: "By QS I-GAUGE" },
  { rank: "RANKED 6TH IN INDIA", by: "By Educati..." },
];

const CARDS = [
  {
    title: "Academics",
    desc: "Continuous Assessment, Tailored Support and Progressive Learning for Academic Excellence",
    icon: "📚",
    color: "#c0392b",
  },
  {
    title: "Sports",
    desc: "Holistic Wellness through Fitness, Nutrition, and Healthy Competition",
    icon: "🏆",
    color: "#c0392b",
  },
  {
    title: "Success Stories",
    desc: "Academic Excellence & Career Achievements from our distinguished alumni",
    icon: "⭐",
    color: "#c0392b",
  },
];

export default function VantageHall() {
  const [tickerPos, setTickerPos] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const tickerText = BLOGS.join("   ·   ");

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerPos((p) => p - 1);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'Georgia', serif", color: "#222", background: "#fff", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+3:wght@300;400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        .nav-item { position: relative; }
        .nav-item:hover > .dropdown { display: block; }
        .dropdown { display: none; position: absolute; top: 100%; left: 0; background: #1a2b4a; min-width: 180px; z-index: 999; border-top: 2px solid #e74c3c; }
        .dropdown a { display: block; padding: 10px 16px; color: #ddd; font-size: 13px; text-decoration: none; }
        .dropdown a:hover { background: #253a5e; color: #fff; }
        .ticker-wrap { overflow: hidden; }
        .ticker-inner { white-space: nowrap; display: inline-block; animation: ticker 40s linear infinite; }
        @keyframes ticker { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
        .stat-card { transition: transform 0.2s; }
        .stat-card:hover { transform: translateY(-3px); }
        .feature-card { transition: box-shadow 0.2s, transform 0.2s; }
        .feature-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.12); transform: translateY(-4px); }
        .chat-bubble { animation: popIn 0.3s ease; }
        @keyframes popIn { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .hero-text { animation: fadeUp 1.2s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .top-nav-link { color: #e0e6f0; text-decoration: none; font-size: 14px; font-family: 'Source Sans 3', sans-serif; font-weight: 400; cursor: pointer; display: flex; align-items: center; gap: 4px; white-space: nowrap; }
        .top-nav-link:hover { color: #fff; }
        .social-icon { width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 13px; cursor: pointer; transition: background 0.2s; text-decoration: none; }
        .social-icon:hover { background: rgba(255,255,255,0.25); }
      `}</style>

      {/* Top Info Bar */}
      <div style={{ background: "#0d1b35", padding: "8px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <a href="#" className="top-nav-link">
            <span style={{ color: "#e74c3c", marginRight: 4 }}>📞</span> +91-8191912999
          </a>
          <a href="#" className="top-nav-link">
            <span style={{ color: "#e74c3c", marginRight: 4 }}>✉️</span> admissions@vantagehall.org
          </a>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {["f", "in", "𝕏", "▶", "💬", "🔗"].map((s, i) => (
            <a key={i} href="#" className="social-icon">{s}</a>
          ))}
          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.2)", margin: "0 6px" }} />
          {["ERP", "Alumni", "Contact"].map((label) => (
            <button key={label} style={{
              padding: "5px 14px", border: "1px solid rgba(255,255,255,0.3)", background: "transparent",
              color: "#dce8f5", fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, cursor: "pointer",
              borderRadius: 3, transition: "all 0.2s"
            }}
              onMouseEnter={e => { e.target.style.background = "#e74c3c"; e.target.style.borderColor = "#e74c3c"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(255,255,255,0.3)"; }}
            >{label}</button>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <nav style={{
        background: "#1a2b4a", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.3)" : "none",
        transition: "box-shadow 0.3s"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0" }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
            background: "linear-gradient(135deg, #1a2b4a, #2c3e6b)"
          }}>
            <div style={{ fontSize: 22 }}>🎯</div>
          </div>
          <div>
            <div style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, letterSpacing: "0.08em" }}>
              VANTAGE HALL
            </div>
            <div style={{ color: "#9ab0cc", fontSize: 10, letterSpacing: "0.12em", fontFamily: "'Source Sans 3', sans-serif" }}>
              Girls' Residential School
            </div>
            <div style={{ color: "#7a94b0", fontSize: 9, letterSpacing: "0.25em", fontFamily: "'Source Sans 3', sans-serif" }}>
              LEARN • LEAD • CONTRIBUTE
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
          {NAV_ITEMS.map((item) => (
            <div key={item} className="nav-item" style={{ position: "relative" }}>
              <button
                onClick={() => setActiveNav(activeNav === item ? null : item)}
                style={{
                  background: "transparent", border: "none", color: activeNav === item ? "#fff" : "#b8cce0",
                  fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, fontWeight: 400,
                  cursor: "pointer", padding: "20px 12px", display: "flex", alignItems: "center", gap: 4,
                  borderBottom: activeNav === item ? "2px solid #e74c3c" : "2px solid transparent",
                  transition: "all 0.2s", whiteSpace: "nowrap"
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.color = activeNav === item ? "#fff" : "#b8cce0"; }}
              >
                {item} <span style={{ fontSize: 9, opacity: 0.7 }}>▼</span>
              </button>
              <div className="dropdown">
                {["Overview", "Details", "Gallery"].map(sub => (
                  <a key={sub} href="#">{sub}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* News Ticker */}
      <div style={{ background: "#0d1b35", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{
          background: "#e74c3c", color: "#fff", padding: "8px 20px",
          fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 13,
          whiteSpace: "nowrap", flexShrink: 0, zIndex: 1
        }}>
          Latest Blogs:
        </div>
        <div className="ticker-wrap" style={{ flex: 1, padding: "8px 0" }}>
          <div className="ticker-inner" style={{ color: "#b8cce0", fontFamily: "'Source Sans 3', sans-serif", fontSize: 13 }}>
            {tickerText} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {tickerText}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{ position: "relative", height: "520px", overflow: "hidden" }}>
        {/* Background - gradient simulating a school photo */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(135deg, #1a2b4a 0%, #2c3d5e 30%, #4a5568 60%, #6b7280 100%)",
        }} />
        {/* Overlay pattern */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 70% 50%, rgba(100,120,160,0.4) 0%, rgba(10,20,40,0.85) 70%)"
        }} />
        {/* Decorative geometric */}
        <div style={{
          position: "absolute", right: "8%", top: "15%", width: 300, height: 300,
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%",
          boxShadow: "0 0 80px rgba(180,200,230,0.05)"
        }} />
        <div style={{
          position: "absolute", right: "12%", top: "22%", width: 180, height: 180,
          border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%"
        }} />

        {/* Silhouette figure */}
        <div style={{
          position: "absolute", right: "15%", bottom: 0,
          width: 220, height: 360,
          background: "linear-gradient(to bottom, transparent, rgba(50,70,100,0.6))",
          clipPath: "polygon(30% 0%, 70% 0%, 90% 40%, 100% 100%, 0% 100%, 10% 40%)",
          opacity: 0.3
        }} />

        {/* Hero text */}
        <div className="hero-text" style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16
        }}>
          <div style={{
            width: 40, height: 2, background: "#e74c3c", marginBottom: 8
          }} />
          <h1 style={{
            fontFamily: "'Playfair Display', serif", color: "#fff",
            fontSize: 42, fontWeight: 400, letterSpacing: "0.02em",
            textAlign: "center", textShadow: "0 2px 20px rgba(0,0,0,0.5)",
            maxWidth: 600
          }}>
            Individual Attention,<br />Endless Opportunities.
          </h1>
          <div style={{ width: 40, height: 2, background: "#e74c3c", marginTop: 8 }} />
          <button style={{
            marginTop: 16, padding: "12px 32px",
            background: "transparent", border: "1px solid rgba(255,255,255,0.5)",
            color: "#fff", fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 14, letterSpacing: "0.1em", cursor: "pointer",
            transition: "all 0.3s"
          }}
            onMouseEnter={e => { e.target.style.background = "#e74c3c"; e.target.style.borderColor = "#e74c3c"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(255,255,255,0.5)"; }}
          >
            EXPLORE ADMISSIONS
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{
        background: "#1a2b4a",
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr"
      }}>
        {STATS.map((s, i) => (
          <div key={i} className="stat-card" style={{
            padding: "28px 20px", textAlign: "center",
            borderRight: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none",
            cursor: "default"
          }}>
            <div style={{
              fontFamily: "'Playfair Display', serif", color: "#fff",
              fontSize: 17, fontWeight: 700, letterSpacing: "0.04em",
              marginBottom: 6
            }}>
              {s.rank}
            </div>
            <div style={{
              fontFamily: "'Source Sans 3', sans-serif", color: "#9ab0cc",
              fontSize: 14, fontWeight: 300
            }}>
              {s.by}
            </div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        borderTop: "3px solid #e8e8e8"
      }}>
        {CARDS.map((card, i) => (
          <div key={i} className="feature-card" style={{
            padding: "48px 36px",
            borderRight: i < 2 ? "1px solid #eee" : "none",
            textAlign: "center", cursor: "pointer",
            background: "#fff"
          }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>{card.icon}</div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              color: card.color, fontSize: 22, marginBottom: 14,
              fontWeight: 600
            }}>
              {card.title}
            </h3>
            <p style={{
              fontFamily: "'Source Sans 3', sans-serif",
              color: "#555", fontSize: 15, lineHeight: 1.65,
              fontWeight: 300
            }}>
              {card.desc}
            </p>
            <div style={{
              marginTop: 20, display: "inline-block",
              borderBottom: `1px solid ${card.color}`, color: card.color,
              fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
              letterSpacing: "0.08em", cursor: "pointer", paddingBottom: 2
            }}>
              LEARN MORE →
            </div>
          </div>
        ))}
      </div>

      {/* Chat Widget */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
        {chatOpen && (
          <div className="chat-bubble" style={{
            width: 280, background: "#fff", borderRadius: 12,
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)", overflow: "hidden"
          }}>
            <div style={{ background: "#1a2b4a", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#fff", fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, fontWeight: 600 }}>Vantage Hall Chat</span>
              <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 16 }}>×</button>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{
                background: "#f5f7fa", borderRadius: 8, padding: "12px 14px",
                display: "flex", alignItems: "center", gap: 10
              }}>
                <span style={{ fontSize: 20 }}>👋</span>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#444", margin: 0 }}>
                  Hello! How can I help you today?
                </p>
              </div>
              <input
                placeholder="Type a message..."
                style={{
                  width: "100%", marginTop: 12, padding: "10px 14px",
                  border: "1px solid #ddd", borderRadius: 6, outline: "none",
                  fontFamily: "'Source Sans 3', sans-serif", fontSize: 14
                }}
              />
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          style={{
            width: 52, height: 52, borderRadius: "50%",
            background: "#1a2b4a", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 16px rgba(0,0,0,0.25)", transition: "transform 0.2s",
            position: "relative"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span style={{ fontSize: 22 }}>💬</span>
          <span style={{
            position: "absolute", top: 0, right: 0,
            background: "#e74c3c", color: "#fff", borderRadius: "50%",
            width: 18, height: 18, fontSize: 11,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700
          }}>1</span>
        </button>
      </div>
    </div>
  );
}