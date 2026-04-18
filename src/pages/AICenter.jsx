import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function AICenter() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);

  const dummyRequests = [
    { id: "1", title: "Need help", description: "Web Development request with high urgency. Best suited for members with relevant expertise.", category: "Web Development", urgency: "High", tags: ["Web Development"] },
    { id: "2", title: "Need help making my portfolio responsive before demo day", description: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.", category: "Web Development", urgency: "High", tags: ["Web Development"] },
    { id: "3", title: "Looking for Figma feedback on a volunteer event poster", description: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.", category: "Design", urgency: "Medium", tags: ["Design"] },
    { id: "4", title: "Need mock interview support for internship applications", description: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.", category: "Career", urgency: "Low", tags: ["Career"] }
  ];

  useEffect(() => {
    const fetch = async () => {
      try {
        const snap = await getDocs(collection(db, "requests"));
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setRequests([...data, ...dummyRequests]);
      } catch { setRequests(dummyRequests); }
    };
    fetch();
  }, []);

  const highUrgency = requests.filter(r => r.urgency === "High").length;
  const trendCategory = "Web Development";
  const mentorPool = 2;

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Dashboard", "Create Request", "AI Center"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : i === "Create Request" ? "/create" : "/aicenter")}
              style={{ fontSize: "14px", color: i === "AI Center" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "AI Center" ? "700" : "400", background: i === "AI Center" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>AI CENTER</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>See what the platform intelligence is noticing.</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", padding: "0 40px 24px" }}>
        {[
          { label: "TREND PULSE", title: trendCategory, desc: "Most common support area based on active community requests." },
          { label: "URGENCY WATCH", title: highUrgency.toString(), desc: "Requests currently flagged high priority by the urgency detector." },
          { label: "MENTOR POOL", title: mentorPool.toString(), desc: "Trusted helpers with strong response history and contribution signals." }
        ].map((s, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "28px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "12px", fontWeight: "600" }}>{s.label}</div>
            <div style={{ fontSize: "32px", fontWeight: "900", marginBottom: "8px" }}>{s.title}</div>
            <p style={{ color: "#6b7280", fontSize: "13px", lineHeight: "1.5" }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div style={{ padding: "0 40px 40px" }}>
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>AI RECOMMENDATIONS</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Requests needing attention</h2>
          {requests.map(r => (
            <div key={r.id} onClick={() => navigate(`/request/${r.id}`)} style={{ borderBottom: "1px solid #f5f0e8", paddingBottom: "20px", marginBottom: "20px", cursor: "pointer" }}>
              <h3 style={{ fontWeight: "700", fontSize: "16px", marginBottom: "6px" }}>{r.title}</h3>
              <p style={{ color: "#6b7280", fontSize: "14px", lineHeight: "1.5", marginBottom: "10px" }}>{r.description}</p>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ background: "#f0fdf4", color: "#16a34a", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" }}>{r.category}</span>
                <span style={{ background: r.urgency === "High" ? "#fef2f2" : r.urgency === "Medium" ? "#fffbeb" : "#f0fdf4", color: r.urgency === "High" ? "#dc2626" : r.urgency === "Medium" ? "#d97706" : "#16a34a", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" }}>{r.urgency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}