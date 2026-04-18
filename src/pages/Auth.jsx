import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("both");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true); setError("");
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/dashboard");
      } else {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", res.user.uid), { email, role, createdAt: new Date(), trustScore: 0, helpCount: 0, badges: [] });
        navigate("/onboarding");
      }
    } catch (err) { setError(err.message); }
    setLoading(false);
  };

  const inp = { width: "100%", padding: "12px 16px", background: "#f9f9f7", border: "1px solid #e5e0d8", borderRadius: "10px", color: "#1a1a1a", fontSize: "14px", outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "18px" }}>H</div>
          <span style={{ fontWeight: "700", fontSize: "16px" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {["Home", "Explore", "Leaderboard"].map(i => (
            <span key={i} onClick={() => navigate(i === "Home" ? "/" : `/${i.toLowerCase()}`)}
              style={{ fontSize: "14px", color: "#374151", cursor: "pointer" }}>{i}</span>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", width: "100%", maxWidth: "900px" }}>

          {/* Left Dark Card */}
          <div style={{ background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
            <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "16px" }}>COMMUNITY ACCESS</div>
            <h2 style={{ fontSize: "40px", fontWeight: "900", lineHeight: "1.1", marginBottom: "24px" }}>Enter the support network.</h2>
            <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: "1.7", marginBottom: "32px" }}>
              Choose a demo identity, set your role, and jump into a multi-page product flow designed for asking, offering, and tracking help with a premium interface.
            </p>
            {["Role-based entry for Need Help, Can Help, or Both", "Direct path into dashboard, requests, AI Center, and community feed", "Firebase-powered real authentication"].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <span style={{ color: "#0d9488" }}>•</span>
                <span style={{ color: "#d1d5db", fontSize: "14px" }}>{t}</span>
              </div>
            ))}
          </div>

          {/* Right Form */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
            <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "12px", fontWeight: "600" }}>LOGIN / SIGNUP</div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", marginBottom: "28px" }}>Authenticate your community profile</h2>

            {/* Toggle */}
            <div style={{ display: "flex", background: "#f5f0e8", borderRadius: "10px", padding: "4px", marginBottom: "24px" }}>
              {["Login", "Sign Up"].map((t, i) => (
                <button key={i} onClick={() => setIsLogin(i === 0)}
                  style={{ flex: 1, padding: "10px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "14px", background: (isLogin ? i === 0 : i === 1) ? "#1e2a25" : "transparent", color: (isLogin ? i === 0 : i === 1) ? "#fff" : "#6b7280", transition: "all 0.2s" }}>{t}</button>
              ))}
            </div>

            {!isLogin && (
              <div style={{ marginBottom: "16px" }}>
                <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Role selection</label>
                <select value={role} onChange={e => setRole(e.target.value)} style={inp}>
                  <option value="need_help">Need Help</option>
                  <option value="can_help">Can Help</option>
                  <option value="both">Both</option>
                </select>
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="community@helphub.ai" style={inp} />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="••••••••" style={inp} />
            </div>

            {error && (
              <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "8px", padding: "10px", color: "#dc2626", fontSize: "13px", marginBottom: "16px" }}>{error}</div>
            )}

            <button onClick={handleSubmit} disabled={loading}
              style={{ width: "100%", padding: "14px", background: "#0d9488", border: "none", borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
              {loading ? "Please wait..." : "Continue to dashboard"}
            </button>

            <p style={{ textAlign: "center", marginTop: "16px", fontSize: "13px", color: "#6b7280" }}>
              <span onClick={() => navigate("/")} style={{ color: "#0d9488", cursor: "pointer" }}>← Back to Home</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}