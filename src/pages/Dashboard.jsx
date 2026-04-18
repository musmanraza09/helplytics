import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(auth.currentUser);
    const fetchRequests = async () => {
      try {
        const q = query(collection(db, "requests"), orderBy("createdAt", "desc"), limit(5));
        const snap = await getDocs(q);
        setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) { console.error(err); }
    };
    fetchRequests();
  }, []);

  const handleLogout = async () => { await signOut(auth); navigate("/"); };

  const navItems = ["Dashboard", "Explore", "Leaderboard", "Notifications"];

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {navItems.map(i => (
            <span key={i} onClick={() => navigate(`/${i.toLowerCase()}`)} style={{ fontSize: "14px", color: i === "Dashboard" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Dashboard" ? "700" : "400", background: i === "Dashboard" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
          <button onClick={handleLogout} style={{ padding: "8px 16px", background: "#1e2a25", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>Logout</button>
        </div>
      </nav>

      {/* Header */}
      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>DASHBOARD</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Welcome back 👋</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>{user?.email} • Your community activity at a glance.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", padding: "0 40px 32px" }}>
        {[
          { label: "Trust Score", value: "100%", icon: "⭐" },
          { label: "Help Given", value: "0", icon: "🤝" },
          { label: "Requests", value: requests.length, icon: "📋" },
          { label: "Badges", value: "0", icon: "🏆" }
        ].map((s, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "24px" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
            <div style={{ fontSize: "28px", fontWeight: "800", marginBottom: "4px" }}>{s.value}</div>
            <div style={{ fontSize: "13px", color: "#6b7280" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Recent Requests */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>RECENT REQUESTS</div>
          <h2 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "20px" }}>Latest activity</h2>
          {requests.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#9ca3af" }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>📭</div>
              <p style={{ fontSize: "14px" }}>No requests yet. Be the first!</p>
              <button onClick={() => navigate("/create")} style={{ marginTop: "16px", padding: "10px 20px", background: "#0d9488", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>Create Request</button>
            </div>
          ) : (
            requests.map(r => (
              <div key={r.id} onClick={() => navigate(`/request/${r.id}`)} style={{ borderBottom: "1px solid #f5f0e8", paddingBottom: "16px", marginBottom: "16px", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: "600", fontSize: "15px", marginBottom: "4px" }}>{r.title}</div>
                    <div style={{ fontSize: "12px", color: "#6b7280" }}>{r.category} • {r.urgency}</div>
                  </div>
                  <span style={{ background: r.status === "solved" ? "#dcfce7" : "#fef3c7", color: r.status === "solved" ? "#16a34a" : "#d97706", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "600" }}>
                    {r.status || "Open"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* AI Insights + Quick Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>AI INSIGHTS</div>
            <h2 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "16px" }}>Platform intelligence</h2>
            {[
              { t: "Web Development is trending", d: "Most requested skill this week" },
              { t: "2 urgent requests need help", d: "High priority in your skill area" },
              { t: "Your trust score is strong", d: "Keep contributing to earn badges" }
            ].map((ins, i) => (
              <div key={i} style={{ background: "#f9f9f7", borderRadius: "10px", padding: "14px 16px", marginBottom: "10px" }}>
                <div style={{ fontWeight: "600", fontSize: "14px" }}>{ins.t}</div>
                <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "2px" }}>{ins.d}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>QUICK ACTIONS</div>
            <h2 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "16px" }}>What do you want to do?</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "➕ Create Help Request", path: "/create" },
                { label: "🔍 Explore Feed", path: "/explore" },
                { label: "🏆 View Leaderboard", path: "/leaderboard" },
                { label: "👤 My Profile", path: "/profile" }
              ].map(a => (
                <button key={a.path} onClick={() => navigate(a.path)} style={{ padding: "12px 16px", background: "#f5f0e8", border: "1px solid #e5e0d8", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "600", textAlign: "left" }}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}