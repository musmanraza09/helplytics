import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

export default function Explore() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("");
  const [urgency, setUrgency] = useState("");
  const [skills, setSkills] = useState("");
  const [location, setLocation] = useState("");

  const dummyRequests = [
    { id: "1", title: "Need help making my portfolio responsive before demo day", description: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.", category: "Web Development", urgency: "High", status: "Solved", tags: ["HTML/CSS", "Responsive", "Portfolio"], author: "Sara Noor", location: "Karachi", helpers: 1 },
    { id: "2", title: "Looking for Figma feedback on a volunteer event poster", description: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.", category: "Design", urgency: "Medium", status: "Open", tags: ["Figma", "Poster", "Design Review"], author: "Ayesha Khan", location: "Lahore", helpers: 1 },
    { id: "3", title: "Need mock interview support for internship applications", description: "Applying to frontend internships and need someone to practice behavioral and technical interview questions.", category: "Career", urgency: "Low", status: "Solved", tags: ["Interview Prep", "Career", "Frontend"], author: "Sara Noor", location: "Remote", helpers: 2 },
    { id: "4", title: "Help needed with React useState and useEffect hooks", description: "I am confused about when to use useEffect with dependencies. Need a mentor to explain with examples.", category: "Web Development", urgency: "High", status: "Open", tags: ["React", "JavaScript", "Hooks"], author: "Ali Hassan", location: "Karachi", helpers: 0 },
    { id: "5", title: "Need Python script for data cleaning automation", description: "Have a messy CSV file and need help writing a Python script to clean and format it properly.", category: "Programming", urgency: "Medium", status: "Open", tags: ["Python", "Data", "Automation"], author: "Usman Raza", location: "Islamabad", helpers: 1 }
  ];

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        const firebaseReqs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        const all = [...firebaseReqs, ...dummyRequests];
        setRequests(all);
        setFiltered(all);
      } catch {
        setRequests(dummyRequests);
        setFiltered(dummyRequests);
      }
    };
    fetchRequests();
  }, []);

  useEffect(() => {
    let f = requests;
    if (category) f = f.filter(r => r.category === category);
    if (urgency) f = f.filter(r => r.urgency === urgency);
    if (skills) f = f.filter(r => r.tags?.some(t => t.toLowerCase().includes(skills.toLowerCase())));
    if (location) f = f.filter(r => r.location?.toLowerCase().includes(location.toLowerCase()));
    setFiltered(f);
  }, [category, urgency, skills, location, requests]);

  const urgencyColor = (u) => ({ High: { bg: "#fef2f2", color: "#dc2626" }, Medium: { bg: "#fffbeb", color: "#d97706" }, Low: { bg: "#f0fdf4", color: "#16a34a" } }[u] || { bg: "#f5f5f5", color: "#666" });
  const statusColor = (s) => s === "Solved" ? { bg: "#dcfce7", color: "#16a34a" } : { bg: "#dbeafe", color: "#2563eb" };
  const inp = { width: "100%", padding: "10px 14px", background: "#f9f9f7", border: "1px solid #e5e0d8", borderRadius: "10px", fontSize: "13px", outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {["Dashboard", "Explore", "Leaderboard", "Notifications"].map(i => (
            <span key={i} onClick={() => navigate(`/${i.toLowerCase()}`)} style={{ fontSize: "14px", color: i === "Explore" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Explore" ? "700" : "400", background: i === "Explore" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      {/* Header */}
      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>EXPLORE / FEED</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Browse help requests with filterable community context.</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>Filter by category, urgency, skills, and location to surface the best matches.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Filters */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px", height: "fit-content" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>FILTERS</div>
          <h2 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "24px" }}>Refine the feed</h2>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={inp}>
              <option value="">All categories</option>
              {["Web Development", "Design", "Career", "Programming", "Data Science"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Urgency</label>
            <select value={urgency} onChange={e => setUrgency(e.target.value)} style={inp}>
              <option value="">All urgency levels</option>
              {["High", "Medium", "Low"].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Skills</label>
            <input value={skills} onChange={e => setSkills(e.target.value)} placeholder="React, Figma, Git/GitHub" style={inp} />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Location</label>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Karachi, Lahore, Remote" style={inp} />
          </div>

          <button onClick={() => { setCategory(""); setUrgency(""); setSkills(""); setLocation(""); }} style={{ width: "100%", padding: "10px", background: "#f5f0e8", border: "1px solid #e5e0d8", borderRadius: "10px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>Clear Filters</button>
        </div>

        {/* Feed */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {filtered.map(r => (
            <div key={r.id} style={{ background: "#fff", borderRadius: "16px", padding: "24px" }}>
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
                <span style={{ background: "#f0fdf4", color: "#16a34a", padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>{r.category}</span>
                <span style={{ background: urgencyColor(r.urgency).bg, color: urgencyColor(r.urgency).color, padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>{r.urgency}</span>
                <span style={{ background: statusColor(r.status).bg, color: statusColor(r.status).color, padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>{r.status || "Open"}</span>
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>{r.title}</h3>
              <p style={{ color: "#6b7280", fontSize: "14px", lineHeight: "1.6", marginBottom: "12px" }}>{r.description}</p>
              {r.tags && (
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                  {r.tags.map(t => <span key={t} style={{ background: "#f5f0e8", color: "#374151", padding: "4px 10px", borderRadius: "20px", fontSize: "12px" }}>{t}</span>)}
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontWeight: "600", fontSize: "14px" }}>{r.author}</span>
                  <span style={{ color: "#9ca3af", fontSize: "13px" }}> • {r.location} • {r.helpers} helper{r.helpers !== 1 ? "s" : ""} interested</span>
                </div>
                <button onClick={() => navigate(`/request/${r.id}`)} style={{ padding: "8px 16px", background: "#1e2a25", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>Open details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}