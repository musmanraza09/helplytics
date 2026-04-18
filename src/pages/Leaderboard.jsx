import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const navigate = useNavigate();
  const topHelpers = [
    { rank: 1, name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", trust: 100, contributions: 35, badges: ["Design Ally", "Fast Responder", "Top Mentor"], color: "#0d9488" },
    { rank: 2, name: "Hassan Ali", skills: "JavaScript, React, Git/GitHub", trust: 88, contributions: 24, badges: ["Code Rescuer", "Bug Hunter"], color: "#f59e0b" },
    { rank: 3, name: "Sara Noor", skills: "Python, Data Analysis", trust: 74, contributions: 11, badges: ["Community Voice"], color: "#ef4444" },
    { rank: 4, name: "Usman Raza", skills: "React, Node.js", trust: 65, contributions: 8, badges: ["Helper"], color: "#8b5cf6" },
    { rank: 5, name: "Fatima Sheikh", skills: "UI/UX, Figma", trust: 58, contributions: 6, badges: ["Newcomer"], color: "#06b6d4" }
  ];

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Dashboard", "Explore", "Leaderboard"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : `/${i.toLowerCase()}`)}
              style={{ fontSize: "14px", color: i === "Leaderboard" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Leaderboard" ? "700" : "400", background: i === "Leaderboard" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>LEADERBOARD</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Recognize the people who keep the community moving.</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>Trust score, contribution count, and badges create visible momentum for reliable helpers.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Rankings */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>TOP HELPERS</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Rankings</h2>
          {topHelpers.map(h => (
            <div key={h.rank} style={{ display: "flex", alignItems: "center", gap: "16px", borderBottom: "1px solid #f5f0e8", paddingBottom: "16px", marginBottom: "16px" }}>
              <div style={{ width: "44px", height: "44px", background: h.color, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "16px", flexShrink: 0 }}>
                {h.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "700", fontSize: "15px" }}>#{h.rank} {h.name}</div>
                <div style={{ fontSize: "12px", color: "#6b7280" }}>{h.skills}</div>
                <div style={{ marginTop: "6px", background: "#f5f0e8", borderRadius: "4px", height: "6px" }}>
                  <div style={{ width: `${h.trust}%`, background: `linear-gradient(90deg, #f59e0b, #0d9488)`, height: "6px", borderRadius: "4px" }}></div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: "800", fontSize: "16px" }}>{h.trust}%</div>
                <div style={{ fontSize: "12px", color: "#6b7280" }}>{h.contributions} contributions</div>
              </div>
            </div>
          ))}
        </div>

        {/* Badge System */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>BADGE SYSTEM</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Trust and achievement</h2>
          {topHelpers.slice(0, 4).map(h => (
            <div key={h.rank} style={{ borderBottom: "1px solid #f5f0e8", paddingBottom: "16px", marginBottom: "16px" }}>
              <div style={{ marginTop: "6px", background: "#f5f0e8", borderRadius: "4px", height: "6px", marginBottom: "10px" }}>
                <div style={{ width: `${h.trust}%`, background: `linear-gradient(90deg, #f59e0b, #0d9488)`, height: "6px", borderRadius: "4px" }}></div>
              </div>
              <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "4px" }}>{h.name}</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {h.badges.map(b => <span key={b} style={{ background: "#f5f0e8", color: "#374151", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" }}>{b}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}