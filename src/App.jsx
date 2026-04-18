import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { supabase } from "../utils/supabase";
// ─── THEME ────────────────────────────────────────────────────────────────────
const NAVY = "#002147";
const RED = "#CC0000";         // navbar only
const MAROON = "#6B1A1A";      // body / primary accent
const DARK_MAROON = "#4a1010"; // darker panel
const GOLD = "#F5A623";
const WHITE = "#ffffff";

// ─── STAFF PASSWORD ───────────────────────────────────────────────────────────
const STAFF_PASSWORD = "ALU@SPD2024";

// ─── FORM QUESTIONS ───────────────────────────────────────────────────────────
const QUESTIONS = [
  { id: "project_name",        label: "Project / Task Name",               type: "text",     placeholder: "Enter your project or task name" },
  { id: "project_description", label: "Description",                       type: "textarea", placeholder: "Describe the project or task you worked on..." },
  { id: "spd_staff",           label: "SPD Staff Member You Worked With",  type: "text",     placeholder: "Enter the staff member's name" },
  { id: "challenges",          label: "Challenges Faced",                  type: "textarea", placeholder: "Describe any challenges you encountered..." },
  { id: "next_steps",          label: "Next Steps / Goals",                type: "textarea", placeholder: "What are your plans for the next week?" },
  { id: "support_needed",      label: "Support Needed from ALU SPD Staff", type: "textarea", placeholder: "What support do you need?" },
];

// ─── ALU LOGO ─────────────────────────────────────────────────────────────────
function ALULogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", userSelect: "none" }}>
      <svg width="58" height="38" viewBox="0 0 58 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="30" fontSize="32" fontWeight="900" fontFamily="Arial Black, Arial, sans-serif" fill={WHITE} letterSpacing="-1">ALU</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: "1.5px solid rgba(255,255,255,0.4)", paddingLeft: 8, marginLeft: 4 }}>
        <div style={{ fontSize: 8, fontFamily: "Arial, sans-serif", fontWeight: 700, color: WHITE, lineHeight: 1.25, letterSpacing: 0.5 }}>AFRICAN</div>
        <div style={{ fontSize: 8, fontFamily: "Arial, sans-serif", fontWeight: 700, color: WHITE, lineHeight: 1.25, letterSpacing: 0.5 }}>LEADERSHIP</div>
        <div style={{ fontSize: 8, fontFamily: "Arial, sans-serif", fontWeight: 700, color: WHITE, lineHeight: 1.25, letterSpacing: 0.5 }}>UNIVERSITY</div>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function NavBar({ onLogoClick }) {
  return (
    <nav style={{ background: NAVY, padding: "0 2.5rem", display: "flex", alignItems: "center", height: 68, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>
      <div style={{ cursor: "pointer" }} onClick={onLogoClick}><ALULogo /></div>
      <div style={{ flex: 1 }} />
      <span onClick={onLogoClick} style={{ color: "rgba(255,255,255,0.85)", fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 0.8, cursor: "pointer", marginLeft: "2rem" }}>HOME</span>
      <div style={{ background: RED, color: WHITE, fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 11, letterSpacing: 1, padding: "10px 16px", marginLeft: "2rem", lineHeight: 1.3, textAlign: "center", textTransform: "uppercase" }}>
        SPD<br />HUB
      </div>
    </nav>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({ volunteers, onVolunteer, onStaff }) {
  const [showVolDrop, setShowVolDrop] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [selVol, setSelVol] = useState("");
  const [password, setPassword] = useState("");
  const [passErr, setPassErr] = useState("");

  function tryStaffLogin() {
    if (password === STAFF_PASSWORD) onStaff();
    else setPassErr("Incorrect password. Please try again.");
  }

  return (
    <div>
      {/* Hero */}
      <div style={{ position: "relative", background: MAROON, minHeight: "88vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "52%", height: "100%", background: DARK_MAROON, clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)", zIndex: 0 }} />
        <div style={{ position: "absolute", top: "8%", right: "12%", width: 320, height: 320, background: "rgba(0,0,0,0.15)", transform: "rotate(25deg)", clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)", zIndex: 1 }} />
        <div style={{ position: "absolute", bottom: "5%", right: "30%", width: 180, height: 180, background: GOLD, opacity: 0.9, clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(135deg,rgba(255,255,255,0.03) 0px,rgba(255,255,255,0.03) 1px,transparent 1px,transparent 55px)", zIndex: 0 }} />

        <div style={{ position: "relative", zIndex: 2, padding: "4rem 5vw", maxWidth: 680 }}>
          <div style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: "1.25rem" }}>
            ALU SPD HUB · VOLUNTEER PROGRAM
          </div>
          <h1 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", color: WHITE, fontWeight: 900, lineHeight: 1.08, margin: "0 0 1.25rem" }}>
            ALU SPD HUB<br />
            <span style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}>Volunteer Program</span>
          </h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 16, color: "rgba(255,255,255,0.88)", lineHeight: 1.75, margin: "0 0 2.5rem", maxWidth: 520 }}>
            Track your contributions, submit progress reports, and drive meaningful change at African Leadership University's Student Programs &amp; Development Hub.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {/* Volunteer access */}
            <div>
              {!showVolDrop ? (
                <button onClick={() => setShowVolDrop(true)}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: NAVY, color: WHITE, border: "none", padding: "15px 28px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 13, letterSpacing: 1, cursor: "pointer", textTransform: "uppercase" }}
                  onMouseOver={e => e.currentTarget.style.background = "#001530"} onMouseOut={e => e.currentTarget.style.background = NAVY}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  ACCESS AS VOLUNTEER
                </button>
              ) : (
                <div style={{ background: WHITE, padding: "1rem 1.25rem", minWidth: 280 }}>
                  <div style={{ fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 800, color: NAVY, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Select Your Name</div>
                  <select value={selVol} onChange={e => setSelVol(e.target.value)}
                    style={{ width: "100%", padding: "10px 12px", border: `2px solid ${NAVY}`, fontFamily: "Arial, sans-serif", fontSize: 14, marginBottom: "0.75rem", background: WHITE, color: "#111", outline: "none", boxSizing: "border-box" }}>
                    <option value="">— Choose your name —</option>
                    {volunteers.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                  </select>
                  <button onClick={() => selVol && onVolunteer(selVol)} disabled={!selVol}
                    style={{ width: "100%", padding: "12px", background: selVol ? MAROON : "#ccc", color: WHITE, border: "none", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: 1, textTransform: "uppercase", cursor: selVol ? "pointer" : "default" }}>
                    CONTINUE →
                  </button>
                </div>
              )}
            </div>

            {/* Staff access */}
            <div>
              {!showPassModal ? (
                <button onClick={() => setShowPassModal(true)}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.12)", color: WHITE, border: "2px solid rgba(255,255,255,0.55)", padding: "15px 28px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 13, letterSpacing: 1, cursor: "pointer", textTransform: "uppercase" }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.22)"} onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  ACCESS AS ALU SPD STAFF
                </button>
              ) : (
                <div style={{ background: WHITE, padding: "1rem 1.25rem", minWidth: 280 }}>
                  <div style={{ fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 800, color: NAVY, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Staff Authentication</div>
                  <input type="password" placeholder="Enter staff password" value={password}
                    onChange={e => { setPassword(e.target.value); setPassErr(""); }}
                    onKeyDown={e => e.key === "Enter" && tryStaffLogin()}
                    style={{ width: "100%", padding: "10px 12px", border: `2px solid ${passErr ? MAROON : NAVY}`, fontFamily: "Arial, sans-serif", fontSize: 14, marginBottom: passErr ? "0.4rem" : "0.75rem", boxSizing: "border-box", outline: "none" }} />
                  {passErr && <p style={{ color: MAROON, fontSize: 12, margin: "0 0 0.6rem", fontFamily: "Arial, sans-serif", fontWeight: 700 }}>{passErr}</p>}
                  <button onClick={tryStaffLogin}
                    style={{ width: "100%", padding: "12px", background: MAROON, color: WHITE, border: "none", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
                    AUTHENTICATE →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Info strip */}
      <div style={{ background: NAVY, padding: "2rem 5vw", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        {[
          ["Volunteer-Led",    "Projects driven by passionate student volunteers across ALU"],
          ["SPD Hub",          "Student Programs & Development at African Leadership University"],
          ["Real-Time Tracking","Submit and review progress reports instantly"],
        ].map(([t, d]) => (
          <div key={t} style={{ flex: "1 1 200px" }}>
            <div style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: 1.5, marginBottom: 6, textTransform: "uppercase" }}>{t}</div>
            <div style={{ color: "rgba(255,255,255,0.68)", fontFamily: "Arial, sans-serif", fontSize: 13, lineHeight: 1.6 }}>{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── VOLUNTEER PAGE ───────────────────────────────────────────────────────────
function VolunteerPage({ name, onBack, onSubmit }) {
  const [form, setForm] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  function handleChange(id, value) { setForm(p => ({ ...p, [id]: value })); }

  async function handleSubmit() {
    const missing = QUESTIONS.filter(q => !form[q.id]);
    if (missing.length) { alert(`Please fill in: ${missing.map(q => q.label).join(", ")}`); return; }
    setSaving(true);
    setError("");
    const { error: err } = await supabase.from("reports").insert({
      volunteer:           name,
      project_name:        form.project_name,
      project_description: form.project_description,
      spd_staff:           form.spd_staff,
      challenges:          form.challenges,
      next_steps:          form.next_steps,
      support_needed:      form.support_needed,
    });
    setSaving(false);
    if (err) { setError("Failed to submit report. Please try again."); return; }
    onSubmit();
    setSubmitted(true);
  }

  if (submitted) return (
    <div style={{ minHeight: "calc(100vh - 68px)", background: "#f2f4f7", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ background: WHITE, padding: "3rem", maxWidth: 480, width: "100%", textAlign: "center", borderTop: `6px solid ${MAROON}` }}>
        <div style={{ width: 64, height: 64, background: "#e6f4ea", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2d7a3a" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", color: NAVY, fontSize: 22, margin: "0 0 0.75rem", fontWeight: 900, textTransform: "uppercase" }}>Report Submitted!</h2>
        <p style={{ fontFamily: "Arial, sans-serif", color: "#555", fontSize: 15, lineHeight: 1.7, margin: "0 0 2rem" }}>
          Thank you, <strong>{name}</strong>! Your weekly progress report has been saved and will be reviewed by the ALU SPD Staff team.
        </p>
        <button onClick={onBack} style={{ background: MAROON, color: WHITE, border: "none", padding: "14px 36px", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          BACK TO HOME
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#f2f4f7", minHeight: "calc(100vh - 68px)", paddingBottom: "3rem" }}>
      {/* Greeting banner */}
      <div style={{ background: NAVY, padding: "2.5rem 5vw", display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <div style={{ width: 62, height: 62, background: MAROON, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Arial Black, sans-serif", fontSize: 20, fontWeight: 900, color: WHITE, flexShrink: 0 }}>{initials}</div>
        <div>
          <div style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>WELCOME BACK · SPD HUB VOLUNTEER</div>
          <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 26, fontWeight: 900, color: WHITE }}>Hello, {name.split(" ")[0]}!</div>
          <div style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.68)", marginTop: 4 }}>Complete your weekly progress report below</div>
        </div>
      </div>

      {/* Form */}
      <div style={{ maxWidth: 700, margin: "2rem auto 0", padding: "0 1.5rem" }}>
        <div style={{ background: WHITE, borderTop: `5px solid ${MAROON}`, padding: "2rem 2.5rem" }}>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", color: NAVY, fontSize: 17, fontWeight: 900, margin: "0 0 2rem", textTransform: "uppercase", letterSpacing: 0.5 }}>Weekly Progress Report</h2>

          {QUESTIONS.map(q => (
            <div key={q.id} style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 800, color: NAVY, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>
                {q.label} <span style={{ color: MAROON }}>*</span>
              </label>
              {q.type === "text" && (
                <input type="text" placeholder={q.placeholder} value={form[q.id] || ""} onChange={e => handleChange(q.id, e.target.value)}
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #ccc", fontFamily: "Arial, sans-serif", fontSize: 14, boxSizing: "border-box", outline: "none" }}
                  onFocus={e => e.target.style.border = `1.5px solid ${NAVY}`} onBlur={e => e.target.style.border = "1.5px solid #ccc"} />
              )}
              {q.type === "textarea" && (
                <textarea placeholder={q.placeholder} value={form[q.id] || ""} onChange={e => handleChange(q.id, e.target.value)} rows={3}
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #ccc", fontFamily: "Arial, sans-serif", fontSize: 14, boxSizing: "border-box", resize: "vertical", outline: "none" }}
                  onFocus={e => e.target.style.border = `1.5px solid ${NAVY}`} onBlur={e => e.target.style.border = "1.5px solid #ccc"} />
              )}
            </div>
          ))}

          {error && <p style={{ color: MAROON, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 700, marginBottom: "1rem" }}>{error}</p>}

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", borderTop: "1px solid #eee", paddingTop: "1.5rem" }}>
            <button onClick={onBack} style={{ flex: 1, padding: "13px", background: WHITE, color: NAVY, border: `2px solid ${NAVY}`, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
              ← BACK
            </button>
            <button onClick={handleSubmit} disabled={saving}
              style={{ flex: 2, padding: "13px", background: saving ? "#999" : MAROON, color: WHITE, border: "none", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: saving ? "default" : "pointer" }}>
              {saving ? "SUBMITTING…" : "SUBMIT PROGRESS REPORT"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STAFF DASHBOARD ──────────────────────────────────────────────────────────
function StaffDashboard({ volunteers, reports, onAddVolunteer, onDeleteVolunteer, onBack }) {
  const [newName, setNewName] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState("");

  // PDF helper
  function triggerDownload(doc, filename) {
    try {
      const dataUri = doc.output("datauristring");
      const a = document.createElement("a");
      a.href = dataUri;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => document.body.removeChild(a), 300);
    } catch (e) {
      try { window.open(doc.output("datauristring"), "_blank"); }
      catch { alert("Could not download PDF."); }
    }
  }

  // Build lookup maps
  const byVol = {};
  volunteers.forEach(v => { byVol[v.name] = []; });
  reports.forEach(r => {
    if (!byVol[r.volunteer]) byVol[r.volunteer] = [];
    byVol[r.volunteer].push(r);
  });
  const maxCount = Math.max(...volunteers.map(v => (byVol[v.name] || []).length), 1);

  // Group reports by month
  const byMonth = {};
  [...reports].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).forEach(r => {
    const d = new Date(r.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("default", { month: "long", year: "numeric" });
    if (!byMonth[key]) byMonth[key] = { label, reports: [] };
    byMonth[key].reports.push(r);
  });
  const monthKeys = Object.keys(byMonth).sort((a, b) => b.localeCompare(a));

  async function handleAdd() {
    const t = newName.trim();
    if (!t || volunteers.find(v => v.name === t)) return;
    setAddLoading(true);
    setAddError("");
    const { data, error } = await supabase.from("volunteers").insert({ name: t }).select().single();
    setAddLoading(false);
    if (error) { setAddError("Failed to add volunteer. Please try again."); return; }
    onAddVolunteer(data);
    setNewName("");
  }

  async function handleDelete(vol) {
    if (!window.confirm(`Remove "${vol.name}" from the volunteer list?`)) return;
    const { error } = await supabase.from("volunteers").delete().eq("id", vol.id);
    if (error) { alert("Failed to remove volunteer."); return; }
    onDeleteVolunteer(vol.id);
  }

  // PDF — single report
  function downloadReportPDF(r) {
    const doc = new jsPDF();
    const m = 18; let y = 20;
    doc.setFillColor(0, 33, 71);   doc.rect(0, 0, 210, 18, "F");
    doc.setFillColor(107, 26, 26); doc.rect(0, 18, 210, 4, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(13);
    doc.text("ALU SPD HUB — Volunteer Progress Report", m, 12);
    y = 34;
    doc.setTextColor(0, 33, 71); doc.setFontSize(16);
    doc.text(r.volunteer, m, y); y += 7;
    doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(100, 100, 100);
    doc.text(new Date(r.created_at).toLocaleString(), m, y); y += 10;
    doc.setDrawColor(107, 26, 26); doc.setLineWidth(0.8);
    doc.line(m, y, 210 - m, y); y += 8;
    const fields = [
      ["Project / Task Name",        r.project_name],
      ["Description",                r.project_description],
      ["SPD Staff Member Worked With", r.spd_staff],
      ["Challenges Faced",           r.challenges],
      ["Next Steps / Goals",         r.next_steps],
      ["Support Needed",             r.support_needed],
    ];
    fields.forEach(([label, value]) => {
      if (!value) return;
      doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(0, 33, 71);
      doc.text(label.toUpperCase(), m, y); y += 5;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      const lines = doc.splitTextToSize(value, 170);
      doc.text(lines, m, y); y += lines.length * 5 + 6;
      if (y > 270) { doc.addPage(); y = 20; }
    });
    doc.setFillColor(0, 33, 71); doc.rect(0, 287, 210, 10, "F");
    doc.setTextColor(180, 180, 180); doc.setFontSize(8);
    doc.text("African Leadership University · SPD HUB Volunteer Program", m, 293);
    triggerDownload(doc, `${r.volunteer.replace(/ /g, "_")}_report_${new Date(r.created_at).toISOString().slice(0, 10)}.pdf`);
  }

  // PDF — full month
  function downloadMonthPDF(monthKey) {
    const doc = new jsPDF();
    const m = 18; let y = 20;
    const { label: monthLabel, reports: monthReports } = byMonth[monthKey];
    doc.setFillColor(0, 33, 71);   doc.rect(0, 0, 210, 18, "F");
    doc.setFillColor(107, 26, 26); doc.rect(0, 18, 210, 4, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(12);
    doc.text(`ALU SPD HUB — ${monthLabel} Reports`, m, 12);
    y = 34;
    monthReports.forEach((r, idx) => {
      if (idx > 0) {
        doc.setDrawColor(200, 200, 200); doc.setLineWidth(0.3);
        doc.line(m, y, 210 - m, y); y += 6;
      }
      doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(0, 33, 71);
      doc.text(r.volunteer, m, y); y += 6;
      doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(130, 130, 130);
      doc.text(new Date(r.created_at).toLocaleString(), m, y); y += 7;
      const fields = [
        ["Project / Task",  r.project_name],
        ["Description",     r.project_description],
        ["SPD Staff",       r.spd_staff],
        ["Challenges",      r.challenges],
        ["Next Steps",      r.next_steps],
        ["Support Needed",  r.support_needed],
      ];
      fields.forEach(([label, value]) => {
        if (!value) return;
        doc.setFont("helvetica", "bold"); doc.setFontSize(8); doc.setTextColor(107, 26, 26);
        doc.text(label + ":", m, y); y += 4;
        doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(40, 40, 40);
        const lines = doc.splitTextToSize(value, 170);
        doc.text(lines, m, y); y += lines.length * 4.5 + 3;
        if (y > 275) { doc.addPage(); y = 20; }
      });
      y += 4;
    });
    doc.setFillColor(0, 33, 71); doc.rect(0, 287, 210, 10, "F");
    doc.setTextColor(180, 180, 180); doc.setFontSize(8);
    doc.text("African Leadership University · SPD HUB Volunteer Program", m, 293);
    triggerDownload(doc, `SPD_HUB_Reports_${monthLabel.replace(/ /g, "_")}.pdf`);
  }

  const Tab = ({ id, label }) => (
    <button onClick={() => setActiveTab(id)}
      style={{ padding: "12px 24px", border: "none", background: activeTab === id ? MAROON : "transparent", color: activeTab === id ? WHITE : "#555", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "background 0.2s" }}>
      {label}
    </button>
  );

  const inputFocus = e => e.target.style.border = `1.5px solid ${NAVY}`;
  const inputBlur  = e => e.target.style.border = "1.5px solid #ccc";

  return (
    <div style={{ background: "#f0f2f5", minHeight: "calc(100vh - 68px)" }}>
      {/* Staff header */}
      <div style={{ background: NAVY, padding: "1.75rem 5vw", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>ALU SPD HUB · STAFF PORTAL</div>
          <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 24, fontWeight: 900, color: WHITE }}>Volunteer Dashboard</div>
        </div>
        <button onClick={onBack} style={{ background: "transparent", color: "rgba(255,255,255,0.75)", border: "1.5px solid rgba(255,255,255,0.4)", padding: "10px 20px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          SIGN OUT
        </button>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
          {[[volunteers.length, "Total Volunteers", NAVY], [reports.length, "Reports Submitted", MAROON]].map(([val, label, color]) => (
            <div key={label} style={{ background: WHITE, borderTop: `5px solid ${color}`, padding: "1.5rem" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 38, fontWeight: 900, color }}>{val}</div>
              <div style={{ fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, color: "#666", textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ background: WHITE, borderBottom: `3px solid ${NAVY}`, display: "flex" }}>
          <Tab id="overview" label="Progress Overview" />
          <Tab id="reports"  label="All Reports" />
          <Tab id="manage"   label="Manage Volunteers" />
        </div>

        <div style={{ background: WHITE, padding: "2rem" }}>

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && (
            <div>
              <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", color: NAVY, margin: "0 0 1.5rem", fontSize: 14, fontWeight: 900, textTransform: "uppercase", letterSpacing: 0.5 }}>Reports Submitted per Volunteer</h3>
              {volunteers.length === 0
                ? <p style={{ color: "#666", fontFamily: "Arial, sans-serif" }}>No volunteers yet.</p>
                : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {volunteers.map(v => {
                      const count = (byVol[v.name] || []).length;
                      const pct   = Math.round((count / maxCount) * 100);
                      return (
                        <div key={v.id}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                            <span style={{ fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 700, color: NAVY }}>{v.name}</span>
                            <span style={{ fontWeight: 900, color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 12 }}>{count} report{count !== 1 ? "s" : ""}</span>
                          </div>
                          <div style={{ background: "#e5e7eb", height: 22 }}>
                            <div style={{ width: `${count === 0 ? 0 : Math.max(pct, 3)}%`, height: "100%", background: NAVY, transition: "width 0.6s ease", display: "flex", alignItems: "center", paddingLeft: 6 }}>
                              {count > 0 && <span style={{ fontFamily: "Arial, sans-serif", fontSize: 10, fontWeight: 700, color: WHITE }}>{pct}%</span>}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
            </div>
          )}

          {/* ── ALL REPORTS ── */}
          {activeTab === "reports" && (
            <div>
              <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", color: NAVY, margin: "0 0 1.5rem", fontSize: 14, fontWeight: 900, textTransform: "uppercase", letterSpacing: 0.5 }}>All Reports</h3>
              {reports.length === 0
                ? <p style={{ color: "#666", fontFamily: "Arial, sans-serif" }}>No reports submitted yet.</p>
                : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    {monthKeys.map(mk => (
                      <div key={mk}>
                        {/* Month header */}
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: NAVY, padding: "10px 16px", marginBottom: "0.75rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 4, height: 20, background: GOLD }} />
                            <span style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: 14, fontWeight: 900, color: WHITE }}>{byMonth[mk].label}</span>
                            <span style={{ fontFamily: "Arial, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{byMonth[mk].reports.length} report{byMonth[mk].reports.length !== 1 ? "s" : ""}</span>
                          </div>
                          <button onClick={() => downloadMonthPDF(mk)}
                            style={{ display: "flex", alignItems: "center", gap: 6, background: MAROON, color: WHITE, border: "none", padding: "7px 14px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            Download Month PDF
                          </button>
                        </div>

                        {/* Report cards */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          {byMonth[mk].reports.map((r, i) => (
                            <div key={r.id || i} style={{ border: "1px solid #e0e0e0", borderLeft: `4px solid ${MAROON}`, padding: "1.25rem", background: "#fafafa" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: 8 }}>
                                <div>
                                  <span style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: 15, color: NAVY }}>{r.volunteer}</span>
                                  <span style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", marginLeft: 10 }}>· {r.project_name}</span>
                                </div>
                                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                  {r.spd_staff && <span style={{ background: NAVY, color: WHITE, padding: "3px 10px", fontSize: 11, fontFamily: "Arial, sans-serif", fontWeight: 700 }}>With: {r.spd_staff}</span>}
                                  <button onClick={() => downloadReportPDF(r)}
                                    style={{ display: "flex", alignItems: "center", gap: 5, background: MAROON, color: WHITE, border: "none", padding: "6px 12px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: 0.5, textTransform: "uppercase", cursor: "pointer" }}>
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                    PDF
                                  </button>
                                </div>
                              </div>
                              {r.project_description && <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#444", margin: "0 0 0.4rem", lineHeight: 1.6 }}><strong>Description:</strong> {r.project_description}</p>}
                              {r.challenges        && <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#444", margin: "0 0 0.4rem", lineHeight: 1.6 }}><strong>Challenges:</strong> {r.challenges}</p>}
                              {r.next_steps        && <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#444", margin: "0 0 0.4rem", lineHeight: 1.6 }}><strong>Next Steps:</strong> {r.next_steps}</p>}
                              {r.support_needed    && <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#444", margin: 0,           lineHeight: 1.6 }}><strong>Support Needed:</strong> {r.support_needed}</p>}
                              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 11, color: "#999", margin: "0.75rem 0 0" }}>{new Date(r.created_at).toLocaleString()}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          )}

          {/* ── MANAGE VOLUNTEERS ── */}
          {activeTab === "manage" && (
            <div>
              <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", color: NAVY, margin: "0 0 1.25rem", fontSize: 14, fontWeight: 900, textTransform: "uppercase", letterSpacing: 0.5 }}>Volunteer Roster</h3>
              <div style={{ display: "flex", gap: "0.75rem", marginBottom: "0.5rem" }}>
                <input type="text" placeholder="Enter new volunteer full name..." value={newName}
                  onChange={e => { setNewName(e.target.value); setAddError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleAdd()}
                  onFocus={inputFocus} onBlur={inputBlur}
                  style={{ flex: 1, padding: "11px 14px", border: `2px solid ${NAVY}`, fontFamily: "Arial, sans-serif", fontSize: 14, outline: "none" }} />
                <button onClick={handleAdd} disabled={addLoading || !newName.trim() || !!volunteers.find(v => v.name === newName.trim())}
                  style={{ padding: "11px 28px", background: (!addLoading && newName.trim() && !volunteers.find(v => v.name === newName.trim())) ? NAVY : "#bbb", color: WHITE, border: "none", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
                  {addLoading ? "ADDING…" : "+ ADD"}
                </button>
              </div>
              {addError && <p style={{ color: MAROON, fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 700, marginBottom: "1rem" }}>{addError}</p>}

              {volunteers.length === 0
                ? <p style={{ color: "#666", fontFamily: "Arial, sans-serif", marginTop: "1rem" }}>No volunteers in roster.</p>
                : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "0.75rem", marginTop: "1.5rem" }}>
                    {volunteers.map(v => {
                      const count = (byVol[v.name] || []).length;
                      const ini   = v.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
                      return (
                        <div key={v.id} style={{ background: "#f8f8f8", border: "1px solid #e0e0e0", borderLeft: `3px solid ${NAVY}`, padding: "1rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 38, height: 38, background: NAVY, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Arial Black, sans-serif", fontSize: 12, fontWeight: 900, color: WHITE, flexShrink: 0 }}>{ini}</div>
                            <div>
                              <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 700, color: NAVY }}>{v.name}</div>
                              <div style={{ fontFamily: "Arial, sans-serif", fontSize: 11, color: "#888" }}>{count} report{count !== 1 ? "s" : ""}</div>
                            </div>
                          </div>
                          <button onClick={() => handleDelete(v)}
                            style={{ display: "flex", alignItems: "center", gap: 5, background: MAROON, border: "none", padding: "7px 12px", cursor: "pointer", color: WHITE, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: 0.5, textTransform: "uppercase" }}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                            Remove
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [volunteers, setVolunteers] = useState([]);
  const [reports, setReports] = useState([]);
  const [selVol, setSelVol] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [dbError, setDbError] = useState(false);

  useEffect(() => {
    async function load() {
      console.log("Loading volunteers and reports...");
      const { data: vols, error: vErr } = await supabase
        .from("volunteers")
        .select("*")
        .order("created_at");

      const { data: reps, error: rErr } = await supabase
        .from("reports")
        .select("*")
        .order("created_at", { ascending: false });

      console.log("Volunteers data:", vols);
      console.log("Volunteers error:", vErr);
      console.log("Reports data:", reps);
      console.log("Reports error:", rErr);

      if (vErr) { console.error("Volunteers error:", vErr); setDbError(true); }
      if (rErr) { console.error("Reports error:", rErr); setDbError(true); }
      if (vols) setVolunteers(vols);
      if (reps) setReports(reps);
      setLoaded(true);
    }
    load();
  }, []);

  if (!loaded) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: NAVY, gap: "1rem" }}>
      <div style={{ color: WHITE, fontFamily: "Arial, sans-serif", fontSize: 16, letterSpacing: 1 }}>Connecting to database…</div>
    </div>
  );

  if (dbError) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: NAVY, gap: "1rem", padding: "2rem", textAlign: "center" }}>
      <div style={{ color: GOLD, fontFamily: "Arial Black, sans-serif", fontSize: 20, fontWeight: 900 }}>Database Connection Error</div>
      <div style={{ color: "rgba(255,255,255,0.75)", fontFamily: "Arial, sans-serif", fontSize: 14, maxWidth: 420, lineHeight: 1.7 }}>
        Could not connect to Supabase. Make sure you have replaced <strong>SUPABASE_URL</strong> and <strong>SUPABASE_ANON_KEY</strong> at the top of App.jsx with your project credentials.
      </div>
    </div>
  );

  return (
    <div>
      <NavBar onLogoClick={() => setPage("landing")} />

      {page === "landing" && (
        <LandingPage
          volunteers={volunteers}
          onVolunteer={name => { setSelVol(name); setPage("volunteer"); }}
          onStaff={() => setPage("staff")}
        />
      )}

      {page === "volunteer" && (
        <VolunteerPage
          name={selVol}
          onBack={() => setPage("landing")}
          onSubmit={async () => {
            // Refresh reports from Supabase after submission
            const { data } = await supabase.from("reports").select("*").order("created_at", { ascending: false });
            if (data) setReports(data);
          }}
        />
      )}

      {page === "staff" && (
        <StaffDashboard
          volunteers={volunteers}
          reports={reports}
          onAddVolunteer={vol => setVolunteers(prev => [...prev, vol])}
          onDeleteVolunteer={id => setVolunteers(prev => prev.filter(v => v.id !== id))}
          onBack={() => setPage("landing")}
        />
      )}
    </div>
  );
}