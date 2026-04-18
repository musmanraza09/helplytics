import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CreateRequest() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", tags: "", category: "Web Development", urgency: "Medium" });
  const [aiSuggestion, setAiSuggestion] = useState({ category: "Community", urgency: "Low", tags: "Add more detail for smarter tags", rewrite: "Start describing the challenge to generate a stronger version." });
  const [loading, setLoading] = useState(false);

  const getAiSuggestions = () => {
    const text = (form.title + " " + form.description).toLowerCase();
    let category = "Community", urgency = "Low", tags = [], rewrite = "";

    if (text.includes("react") || text.includes("javascript") || text.includes("html") || text.includes("css") || text.includes("web")) category = "Web Development";
    else if (text.includes("python") || text.includes("data") || text.includes("script")) category = "Programming";
    else if (text.includes("figma") || text.includes("design") || text.includes("ui") || text.includes("ux")) category = "Design";
    else if (text.includes("interview") || text.includes("job") || text.includes("career") || text.includes("internship")) category = "Career";

    if (text.includes("urgent") || text.includes("asap") || text.includes("today") || text.includes("tomorrow") || text.includes("deadline")) urgency = "High";
    else if (text.includes("soon") || text.includes("week") || text.includes("help")) urgency = "Medium";

    if (text.includes("react")) tags.push("React");
    if (text.includes("javascript") || text.includes("js")) tags.push("JavaScript");
    if (text.includes("css")) tags.push("CSS");
    if (text.includes("python")) tags.push("Python");
    if (text.includes("figma")) tags.push("Figma");
    if (text.includes("interview")) tags.push("Interview Prep");
    if (text.includes("portfolio")) tags.push("Portfolio");
    if (tags.length === 0) tags = ["Community", "Support"];

    rewrite = `${category} request with ${urgency.toLowerCase()} urgency. Best suited for members with relevant expertise in ${tags.join(", ")}.`;

    setAiSuggestion({ category, urgency, tags: tags.join(", "), rewrite });
    setForm(prev => ({ ...prev, category, urgency, tags: tags.join(", ") }));
  };

  const handlePublish = async () => {
    if (!form.title || !form.description) return alert("Please fill title and description!");
    setLoading(true);
    try {
      await addDoc(collection(db, "requests"), {
        ...form,
        tags: form.tags.split(",").map(t => t.trim()),
        author: auth.currentUser?.email || "Anonymous",
        authorId: auth.currentUser?.uid || "",
        status: "Open",
        helpers: 0,
        location: "Karachi",
        createdAt: serverTimestamp()
      });
      navigate("/explore");
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const inp = { width: "100%", padding: "12px 16px", background: "#f9f9f7", border: "1px solid #e5e0d8", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", color: "#1a1a1a" };

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {["Dashboard", "Explore", "Create Request"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : i === "Explore" ? "/explore" : "/create")}
              style={{ fontSize: "14px", color: i === "Create Request" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Create Request" ? "700" : "400", background: i === "Create Request" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      {/* Header */}
      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>CREATE REQUEST</div>
        <h1 style={{ fontSize: "40px", fontWeight: "900", marginBottom: "12px" }}>Turn a rough problem into a clear help request.</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Form */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Title</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Need review on my JavaScript quiz app before submission" style={inp} />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful." rows={5}
              style={{ ...inp, resize: "vertical", fontFamily: "inherit" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Tags</label>
              <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="JavaScript, Debugging, Review" style={inp} />
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inp}>
                {["Web Development", "Design", "Career", "Programming", "Data Science", "Community"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>Urgency</label>
            <select value={form.urgency} onChange={e => setForm({ ...form, urgency: e.target.value })} style={inp}>
              {["High", "Medium", "Low"].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={getAiSuggestions} style={{ flex: 1, padding: "14px", background: "#f5f0e8", border: "1px solid #e5e0d8", borderRadius: "12px", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>Apply AI suggestions</button>
            <button onClick={handlePublish} disabled={loading} style={{ flex: 1, padding: "14px", background: "#0d9488", border: "none", borderRadius: "12px", color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>
              {loading ? "Publishing..." : "Publish request"}
            </button>
          </div>
        </div>

        {/* AI Panel */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px", height: "fit-content" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>AI ASSISTANT</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Smart request guidance</h2>

          {[
            { label: "Suggested category", value: aiSuggestion.category },
            { label: "Detected urgency", value: aiSuggestion.urgency },
            { label: "Suggested tags", value: aiSuggestion.tags },
            { label: "Rewrite suggestion", value: aiSuggestion.rewrite }
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid #f5f0e8", paddingBottom: "16px", marginBottom: "16px", gap: "16px" }}>
              <span style={{ fontSize: "14px", color: "#6b7280", minWidth: "120px" }}>{item.label}</span>
              <span style={{ fontSize: "14px", fontWeight: "600", textAlign: "right" }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}