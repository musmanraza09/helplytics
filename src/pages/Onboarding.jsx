import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function Onboarding() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", skills: "", interests: "", location: "" });
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);

  const getAiSuggestion = () => {
    const skills = form.skills.toLowerCase();
    let canHelp = [], needHelp = [];
    if (skills.includes("react") || skills.includes("javascript")) { canHelp.push("Web Development", "React Debugging"); needHelp.push("System Design", "DevOps"); }
    if (skills.includes("python")) { canHelp.push("Python Scripting", "Data Analysis"); needHelp.push("Frontend Design", "Mobile Dev"); }
    if (skills.includes("design") || skills.includes("figma")) { canHelp.push("UI/UX Review", "Figma Feedback"); needHelp.push("Backend APIs", "Database Design"); }
    if (canHelp.length === 0) { canHelp = ["Community Support", "Peer Review"]; needHelp = ["Technical Skills", "Project Guidance"]; }
    setAiSuggestion({ canHelp, needHelp });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      if (auth.currentUser) {
        await updateDoc(doc(db, "users", auth.currentUser.uid), { ...form, onboarded: true });
      }
      navigate("/dashboard");
    } catch (err) { console.error(err); navigate("/dashboard"); }
    setLoading(false);
  };

  const inp = { width: "100%", padding: "12px 16px", background: "#f9f9f7", border: "1px solid #e5e0d8", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", color: "#1a1a1a" };

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
      </nav>

      {/* Header Card */}
      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>ONBOARDING</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Tell us who you are.</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>Set up your profile so the community knows how you can contribute and where you need support.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "0 40px 40px" }}>
        {/* Form */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>YOUR IDENTITY</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "28px" }}>Build your profile</h2>

          {[{ label: "Full Name", key: "name", placeholder: "Ayesha Khan" },
            { label: "Skills (comma separated)", key: "skills", placeholder: "React, Figma, Python" },
            { label: "Interests", key: "interests", placeholder: "Hackathons, UI/UX, Community Building" },
            { label: "Location", key: "location", placeholder: "Karachi" }
          ].map(f => (
            <div key={f.key} style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>{f.label}</label>
              <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} style={inp} />
            </div>
          ))}

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={getAiSuggestion} style={{ flex: 1, padding: "12px", background: "#f5f0e8", border: "1px solid #e5e0d8", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>✨ Get AI Suggestions</button>
            <button onClick={handleSave} disabled={loading} style={{ flex: 1, padding: "12px", background: "#0d9488", border: "none", borderRadius: "10px", color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>
              {loading ? "Saving..." : "Continue →"}
            </button>
          </div>
        </div>

        {/* AI Panel */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>AI SUGGESTIONS</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "20px" }}>Smart profile guidance</h2>
          {!aiSuggestion ? (
            <div style={{ background: "#f9f9f7", borderRadius: "12px", padding: "32px", textAlign: "center", color: "#9ca3af" }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>✨</div>
              <p style={{ fontSize: "14px" }}>Fill in your skills and click "Get AI Suggestions" to see personalized recommendations.</p>
            </div>
          ) : (
            <>
              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "#16a34a", marginBottom: "10px" }}>✅ YOU CAN HELP WITH</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {aiSuggestion.canHelp.map(s => <span key={s} style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{s}</span>)}
                </div>
              </div>
              <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "12px", padding: "20px" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "#2563eb", marginBottom: "10px" }}>🎯 YOU MAY NEED HELP WITH</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {aiSuggestion.needHelp.map(s => <span key={s} style={{ background: "#dbeafe", color: "#2563eb", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{s}</span>)}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}