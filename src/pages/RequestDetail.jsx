import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db, auth } from "../firebase";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";

export default function RequestDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [request, setRequest] = useState(null);

  const dummyRequests = {
    "1": { title: "Need help making my portfolio responsive before demo day", description: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.", category: "Web Development", urgency: "High", status: "Solved", tags: ["HTML/CSS", "Responsive", "Portfolio"], author: "Sara Noor", location: "Karachi", helpers: 1, aiSummary: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries." },
    "2": { title: "Looking for Figma feedback on a volunteer event poster", description: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.", category: "Design", urgency: "Medium", status: "Open", tags: ["Figma", "Poster", "Design Review"], author: "Ayesha Khan", location: "Lahore", helpers: 1, aiSummary: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value." },
    "3": { title: "Need mock interview support for internship applications", description: "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.", category: "Career", urgency: "Low", status: "Solved", tags: ["Interview Prep", "Career", "Frontend"], author: "Sara Noor", location: "Remote", helpers: 2, aiSummary: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews." }
  };

  const helpersList = [
    { name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", trust: 100, color: "#0d9488" },
    { name: "Hassan Ali", skills: "JavaScript, React, Git/GitHub", trust: 88, color: "#f59e0b" }
  ];

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const snap = await getDoc(doc(db, "requests", id));
        if (snap.exists()) setRequest({ id: snap.id, ...snap.data() });
        else setRequest(dummyRequests[id] || dummyRequests["3"]);
      } catch { setRequest(dummyRequests[id] || dummyRequests["3"]); }
    };
    fetchRequest();
  }, [id]);

  const handleICanHelp = async () => {
    try {
      if (auth.currentUser) {
        await updateDoc(doc(db, "requests", id), { helpersList: arrayUnion(auth.currentUser.email) });
      }
      alert("You offered to help! The requester will be notified.");
    } catch { alert("You offered to help!"); }
  };

  const handleMarkSolved = async () => {
    try {
      await updateDoc(doc(db, "requests", id), { status: "Solved" });
      setRequest(prev => ({ ...prev, status: "Solved" }));
    } catch { setRequest(prev => ({ ...prev, status: "Solved" })); }
  };

  if (!request) return <div style={{ background: "#f5f0e8", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Loading...</div>;

  const urgencyColor = { High: { bg: "#fef2f2", color: "#dc2626" }, Medium: { bg: "#fffbeb", color: "#d97706" }, Low: { bg: "#f0fdf4", color: "#16a34a" } };

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Dashboard", "Explore", "Messages"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : `/${i.toLowerCase()}`)}
              style={{ fontSize: "14px", color: "#374151", cursor: "pointer", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      {/* Header */}
      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>REQUEST DETAIL</div>
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <span style={{ background: "#ffffff20", color: "#fff", padding: "4px 12px", borderRadius: "20px", fontSize: "12px" }}>{request.category}</span>
          <span style={{ background: urgencyColor[request.urgency]?.bg || "#f5f5f5", color: urgencyColor[request.urgency]?.color || "#666", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>{request.urgency}</span>
          {request.status === "Solved" && <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>Solved</span>}
        </div>
        <h1 style={{ fontSize: "36px", fontWeight: "900", marginBottom: "12px", lineHeight: "1.2" }}>{request.title}</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>{request.description}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* AI Summary */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>AI SUMMARY</div>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", flexShrink: 0 }}>H</div>
              <div>
                <div style={{ fontWeight: "700", marginBottom: "4px" }}>HelpHub AI</div>
                <p style={{ color: "#374151", fontSize: "14px", lineHeight: "1.6" }}>{request.aiSummary || "AI-powered summary: This request needs community support. Best suited for members with relevant expertise."}</p>
              </div>
            </div>
            {request.tags && (
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {(Array.isArray(request.tags) ? request.tags : request.tags.split(",")).map(t => (
                  <span key={t} style={{ background: "#f5f0e8", color: "#374151", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{t.trim()}</span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>ACTIONS</div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={handleICanHelp} style={{ padding: "12px 24px", background: "#0d9488", border: "none", borderRadius: "10px", color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>I can help</button>
              <button onClick={handleMarkSolved} style={{ padding: "12px 24px", background: "transparent", border: "1px solid #e5e0d8", borderRadius: "10px", color: "#374151", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>Mark as solved</button>
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Requester */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "16px", fontWeight: "600" }}>REQUESTER</div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div style={{ width: "44px", height: "44px", background: "#0d9488", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>
                {request.author?.[0] || "U"}
              </div>
              <div>
                <div style={{ fontWeight: "700" }}>{request.author}</div>
                <div style={{ fontSize: "13px", color: "#6b7280" }}>{request.location}</div>
              </div>
            </div>
          </div>

          {/* Helpers */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "32px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>HELPERS</div>
            <h3 style={{ fontSize: "18px", fontWeight: "800", marginBottom: "20px" }}>People ready to support</h3>
            {helpersList.map(h => (
              <div key={h.name} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{ width: "40px", height: "40px", background: h.color, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "14px" }}>
                  {h.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{h.name}</div>
                  <div style={{ fontSize: "12px", color: "#6b7280" }}>{h.skills}</div>
                </div>
                <span style={{ background: "#f0fdf4", color: "#0d9488", padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>Trust {h.trust}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}