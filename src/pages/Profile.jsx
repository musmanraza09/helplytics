import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: "Ayesha Khan", location: "Karachi", skills: "Figma, UI/UX, HTML/CSS, Career Guidance", interests: "Hackathons, UI/UX, Community Building" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (auth.currentUser) {
        try {
          const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
          if (snap.exists()) setProfile(prev => ({ ...prev, ...snap.data() }));
        } catch (err) { console.error(err); }
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, "users", auth.currentUser.uid), profile);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch (err) { console.error(err); }
    }
  };

  const inp = { width: "100%", padding: "12px 16px", background: "#f9f9f7", border: "1px solid #e5e0d8", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", color: "#1a1a1a" };
  const badges = ["Design Ally", "Fast Responder", "Top Mentor"];
  const skills = profile.skills ? profile.skills.split(",").map(s => s.trim()) : [];

  return (
    <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#0d9488", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800" }}>H</div>
          <span style={{ fontWeight: "700" }}>HelpHub AI</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Dashboard", "Onboarding", "Profile"].map(i => (
            <span key={i} onClick={() => navigate(i === "Dashboard" ? "/dashboard" : `/${i.toLowerCase()}`)}
              style={{ fontSize: "14px", color: i === "Profile" ? "#0d9488" : "#374151", cursor: "pointer", fontWeight: i === "Profile" ? "700" : "400", background: i === "Profile" ? "#f0fdf4" : "transparent", padding: "6px 14px", borderRadius: "8px" }}>{i}</span>
          ))}
        </div>
      </nav>

      <div style={{ margin: "0 40px 32px", background: "#1e2a25", borderRadius: "20px", padding: "48px", color: "#fff" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", letterSpacing: "2px", marginBottom: "12px" }}>PROFILE</div>
        <h1 style={{ fontSize: "48px", fontWeight: "900", marginBottom: "8px" }}>{profile.name || "Your Name"}</h1>
        <p style={{ color: "#9ca3af", fontSize: "15px" }}>Both • {profile.location || "Your City"}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "0 40px 40px" }}>
        
        {/* Public Profile */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>PUBLIC PROFILE</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Skills and reputation</h2>

          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f5f0e8", paddingBottom: "12px", marginBottom: "12px" }}>
            <span style={{ color: "#6b7280", fontSize: "14px" }}>Trust score</span>
            <span style={{ fontWeight: "700" }}>100%</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f5f0e8", paddingBottom: "12px", marginBottom: "20px" }}>
            <span style={{ color: "#6b7280", fontSize: "14px" }}>Contributions</span>
            <span style={{ fontWeight: "700" }}>35</span>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <div style={{ fontWeight: "700", marginBottom: "10px" }}>Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {skills.map(s => <span key={s} style={{ background: "#f5f0e8", color: "#374151", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{s}</span>)}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: "700", marginBottom: "10px" }}>Badges</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {badges.map(b => <span key={b} style={{ background: "#f0fdf4", color: "#0d9488", border: "1px solid #bbf7d0", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{b}</span>)}
            </div>
          </div>
        </div>

        {/* Edit Profile */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "40px" }}>
          <div style={{ fontSize: "11px", color: "#0d9488", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" }}>EDIT PROFILE</div>
          <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "24px" }}>Update your identity</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Name</label>
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} style={inp} />
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Location</label>
              <input value={profile.location} onChange={e => setProfile({ ...profile, location: e.target.value })} style={inp} />
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Skills</label>
            <input value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} style={inp} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", display: "block" }}>Interests</label>
            <input value={profile.interests} onChange={e => setProfile({ ...profile, interests: e.target.value })} style={inp} />
          </div>

          <button onClick={handleSave} style={{ width: "100%", padding: "14px", background: "#0d9488", border: "none", borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
            {saved ? "✅ Saved!" : "Save profile"}
          </button>
        </div>
      </div>
    </div>
  );
}