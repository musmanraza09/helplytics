import { useNavigate } from "react-router-dom";

export default function Notifications() {
  const navigate = useNavigate();
  const notifications = [
    { id: 1, text: '"Need help" was marked as solved', type: "Status", time: "Just now", read: false },
    { id: 2, text: 'Ayesha Khan offered help on "Need help"', type: "Match", time: "Just now", read: false },
    { id: 3, text: 'Your request "Need help" is now live in the community feed', type: "Request", time: "Just now", read: false },
    { id: 4, text: '"Need help making my portfolio responsive before demo day" was marked as solved', type: "Status", time: "Just now", read: false },
    { id: 5, text: 'New helper matched to your responsive portfolio request', type: "Match", time: "12 min ago", read: false },
    { id: 6, text: 'Your trust score increased after a solved request', type: "Reputation", time: "1 hr ago", read: false },
    { id: 7, text: 'AI Center detected rising demand for interview prep', type: "Insight", time: "Today", read: true }
  ];

  const typeColor = (t) => ({ Status: "#dcfce7", Match: "#dbeafe", Request: "#fef3c7", Reputation: "#f3e8ff", Insight: "#f0fdf4" }[t] || "#f5f0e8");
  const typeText = (t) => ({ Status: "#16a34a", Match: "#2563eb", Request: "#d97706", Reputation: "#7c3aed", Insight: "#0d9488" }[t] || "#374151");

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Dashboard", "Explore", "Notifications"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : `/${i.toLowerCase()}`)}
              style={{ fontSize: "14px", color: i === "Notifications" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Notifications" ? "700" : "400", background: i === "Notifications" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>NOTIFICATIONS</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Stay updated on requests, helpers, and trust signals.</h1>
      </div>

      <div style={{ padding: "0 40px 40px" }}>
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>LIVE UPDATES</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Notification feed</h2>
          {notifications.map(n => (
            <div key={n.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f5f0e8", paddingBottom: "16px", marginBottom: "16px" }}>
              <div>
                <div style={{ fontWeight: "600", fontSize: "15px", marginBottom: "4px" }}>{n.text}</div>
                <div style={{ fontSize: "12px", color: "#9ca3af" }}>{n.type} • {n.time}</div>
              </div>
              <span style={{ background: n.read ? "#f5f0e8" : typeColor(n.type), color: n.read ? "#9ca3af" : typeText(n.type), padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600", flexShrink: 0 }}>
                {n.read ? "Read" : "Unread"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}