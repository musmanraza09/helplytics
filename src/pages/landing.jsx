import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>

      {/* NAVBAR */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px", background: "#f5f0e8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "18px" }}>H</div>
          <span style={{ fontWeight: "700", fontSize: "16px" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Home", "Explore", "Leaderboard", "AI Center"].map(item => (
            <span key={item} style={{ fontSize: "14px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>{item}</span>
          ))}
          <span style={{ fontSize: "14px", color: "#374151", cursor: "pointer" }}>Live community signals</span>
          <button onClick={() => navigate("/auth")} style={{ padding: "10px 20px", background: "#1e2a25", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>Join the platform</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "40px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Left */}
        <div style={{ background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
          <div style={{ fontSize: "11px", fontWeight: "600", color: "#9ca3af", letterSpacing: "2px", marginBottom: "20px" }}>SMIT GRAND CODING NIGHT 2026</div>
          <h1 style={{ fontSize: "48px", fontWeight: "900", lineHeight: "1.1", marginBottom: "20px" }}>
            Find help faster.<br />Become help that matters.
          </h1>
          <p style={{ color: "#9ca3af", fontSize: "15px", lineHeight: "1.6", marginBottom: "32px" }}>
            HelpHub AI is a community-powered support network for students, mentors, creators, and builders.
          </p>
          <div style={{ display: "flex", gap: "12px", marginBottom: "40px" }}>
            <button onClick={() => navigate("/auth")} style={{ padding: "12px 24px", background: "#fff", color: "#1e2a25", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>Open product demo</button>
            <button onClick={() => navigate("/create")} style={{ padding: "12px 24px", background: "transparent", color: "#fff", border: "1px solid #ffffff40", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}>Post a request</button>
          </div>
          {/* Stats */}
          <div style={{ display: "flex", gap: "24px" }}>
            {[{ n: "384+", l: "MEMBERS", d: "Students, mentors" }, { n: "72+", l: "REQUESTS", d: "Support posts shared" }, { n: "69+", l: "SOLVED", d: "Problems resolved" }].map((s, i) => (
              <div key={i} style={{ background: "#ffffff10", borderRadius: "12px", padding: "16px 20px", flex: 1 }}>
                <div style={{ fontSize: "10px", color: "#9ca3af", letterSpacing: "1px", marginBottom: "4px" }}>{s.l}</div>
                <div style={{ fontSize: "28px", fontWeight: "800", marginBottom: "4px" }}>{s.n}</div>
                <div style={{ fontSize: "12px", color: "#9ca3af" }}>{s.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "1px", marginBottom: "8px" }}>LIVE PRODUCT FEEL</div>
              <h2 style={{ fontSize: "32px", fontWeight: "800", lineHeight: "1.2" }}>More than a form.<br />More like an ecosystem.</h2>
            </div>
            <div style={{ width: "48px", height: "48px", background: "#f59e0b", borderRadius: "50%" }}></div>
          </div>
          <p style={{ color: "#6b7280", fontSize: "14px", lineHeight: "1.6" }}>A polished multi-page experience with AI summaries, trust scores, contribution signals, and leaderboard momentum.</p>
          {[
            { t: "AI request intelligence", d: "Auto-categorization, urgency detection, tags, rewrite suggestions." },
            { t: "Community trust graph", d: "Badges, helper rankings, trust score boosts, and visible contribution history." },
            { t: "100%", d: "Top trust score currently active across the sample mentor network." }
          ].map((f, i) => (
            <div key={i} style={{ background: "#f9f9f7", borderRadius: "12px", padding: "16px 20px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "4px" }}>{f.t}</div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>{f.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CORE FLOW */}
      <div style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <div>
            <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "1px", marginBottom: "8px" }}>CORE FLOW</div>
            <h2 style={{ fontSize: "32px", fontWeight: "800" }}>From struggling alone to solving together</h2>
          </div>
          <button onClick={() => navigate("/auth")} style={{ padding: "10px 20px", background: "#1e2a25", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}>Try onboarding AI</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {[
            { t: "Ask for help clearly", d: "Create structured requests with category, urgency, AI suggestions, and tags that attract the right people." },
            { t: "Discover the right people", d: "Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens." },
            { t: "Track real contribution", d: "Trust scores, badges, solved requests, and rankings help the community recognize meaningful support." }
          ].map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "24px" }}>
              <h3 style={{ fontWeight: "700", fontSize: "16px", marginBottom: "10px" }}>{f.t}</h3>
              <p style={{ color: "#6b7280", fontSize: "14px", lineHeight: "1.6" }}>{f.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "40px", color: "#9ca3af", fontSize: "13px" }}>
        HelpHub AI is built as a premium-feel, multi-page community support product using React & Firebase.
      </div>
    </div>
  );
}