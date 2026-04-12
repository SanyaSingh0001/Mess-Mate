"use client"

import { useState } from "react"
import toast from "react-hot-toast"

/* ─── SVG icons (line-art, clean, large) ──────────────────────────── */
const icons = {
  Food: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><line x1="7" y1="2" x2="7" y2="11"/>
      <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
    </svg>
  ),
  Hygiene: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
    </svg>
  ),
  Staff: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Infrastructure: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
    </svg>
  ),
  Other: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
}

/* ─── category tile config ─────────────────────────────────────────── */
const categories = [
  { value: "Food",           inactiveBorder: "#EDEDED", inactiveText: "#374151" },
  { value: "Hygiene",        inactiveBorder: "#BAE6FD", inactiveText: "#0369a1" },
  { value: "Staff",          inactiveBorder: "#DDD6FE", inactiveText: "#6d28d9" },
  { value: "Infrastructure", inactiveBorder: "#FDE68A", inactiveText: "#92400e" },
  { value: "Other",          inactiveBorder: "#EDEDED", inactiveText: "#6b7280" },
]

/* ─── select field helper ──────────────────────────────────────────── */
function SelectField({ value, onChange, placeholder, options }) {
  return (
    <div style={{ position: "relative" }}>
      <select
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          border: "1.5px solid #DEE2E6",
          borderRadius: "12px",
          padding: "12px 40px 12px 14px",
          background: "#fff",
          color: value ? "#111827" : "#9ca3af",
          fontSize: "14px",
          fontWeight: 500,
          appearance: "none",
          outline: "none",
          cursor: "pointer",
          transition: "border-color 0.2s",
        }}
        onFocus={e => (e.target.style.borderColor = "#3D7E5A")}
        onBlur={e => (e.target.style.borderColor = "#DEE2E6")}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {/* chevron */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"
        style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  )
}

/* ─── page ─────────────────────────────────────────────────────────── */
export default function IssuesPage() {
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    description: "",
    foodDetails: { day: "", mealTime: "", foodIssueType: "" }
  })

  const handleSubmit = async () => {
    if (!formData.category) { toast.error("Please select a category"); return }
    if (!formData.description.trim()) { toast.error("Please describe your issue"); return }
    if (formData.category === "Food") {
      const { day, mealTime, foodIssueType } = formData.foodDetails
      if (!day || !mealTime || !foodIssueType) {
        toast.error("Please fill all food issue details"); return
      }
    }

    setLoading(true)
    try {
      const payload = { category: formData.category, description: formData.description }
      if (formData.category === "Food") payload.foodDetails = formData.foodDetails

      const res  = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (res.ok) {
        toast.success("Issue submitted successfully!")
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setFormData({ category: "", description: "", foodDetails: { day: "", mealTime: "", foodIssueType: "" } })
        }, 2500)
      } else {
        toast.error(data.message || "Something went wrong")
      }
    } catch {
      toast.error("Network error — check console")
    }
    setLoading(false)
  }

  /* ── success screen ── */
  if (submitted) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: "linear-gradient(135deg, #3D7E5A, #065f46)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 32px rgba(61,126,90,0.35)"
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p style={{ fontSize: "20px", fontWeight: 800, color: "#111827" }}>Issue Submitted!</p>
        <p style={{ fontSize: "14px", color: "#6b7280", fontWeight: 500 }}>The warden will review your complaint.</p>
      </div>
    )
  }

  /* ── form ── */
  return (
    <>
      <style>{`
        .issue-tile { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .issue-tile:hover { transform: translateY(-2px); }
        .issue-tile:active { transform: scale(0.96); }
        .submit-btn {
          background: linear-gradient(135deg, #3D7E5A 0%, #2d5f43 100%);
          color: #fff;
          border: none;
          border-radius: 14px;
          padding: 15px 20px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.02em;
          width: 100%;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(61,126,90,0.38), 0 1px 3px rgba(0,0,0,0.12);
          transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(61,126,90,0.45), 0 2px 6px rgba(0,0,0,0.12);
        }
        .submit-btn:active:not(:disabled) { transform: scale(0.98); }
        .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }

        .desc-area {
          width: 100%;
          border: 1.5px solid #DEE2E6;
          border-radius: 12px;
          padding: 13px 14px;
          font-size: 14px;
          font-weight: 500;
          color: #111827;
          background: #fff;
          resize: none;
          height: 128px;
          outline: none;
          transition: border-color 0.2s;
          font-family: inherit;
          box-sizing: border-box;
        }
        .desc-area:focus { border-color: #3D7E5A; }
        .desc-area::placeholder { color: #9ca3af; }
      `}</style>

      <div style={{ maxWidth: "520px", margin: "0 auto" }}>

        {/* ── Page header ── */}
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#111827", margin: 0 }}>
            Report Issue
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", marginTop: "4px", fontWeight: 500 }}>
            Raise a complaint to the warden
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* ── CATEGORY SECTION ── */}
          <div style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "20px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "#374151", display: "block", marginBottom: "14px", letterSpacing: "0.02em" }}>
              ISSUE CATEGORY
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
              {categories.map(({ value, inactiveBorder, inactiveText }) => {
                const active = formData.category === value
                return (
                  <button
                    key={value}
                    type="button"
                    className="issue-tile"
                    onClick={() => setFormData({ ...formData, category: value })}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: "8px",
                      padding: "14px 12px",
                      borderRadius: "14px",
                      border: `1.5px solid ${active ? "#3D7E5A" : inactiveBorder}`,
                      background: active ? "#3D7E5A" : "#fff",
                      color: active ? "#fff" : inactiveText,
                      cursor: "pointer",
                      boxShadow: active ? "0 4px 16px rgba(61,126,90,0.30)" : "none",
                    }}
                  >
                    <span style={{ display: "flex", opacity: active ? 1 : 0.85 }}>
                      {icons[value]}
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: 700 }}>{value}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── FOOD DETAILS (conditional) ── */}
          {formData.category === "Food" && (
            <div style={{
              background: "#F1F3F5",
              borderRadius: "16px",
              padding: "18px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#374151", letterSpacing: "0.02em", margin: 0 }}>
                FOOD ISSUE DETAILS
              </p>

              <SelectField
                value={formData.foodDetails.day}
                onChange={e => setFormData({ ...formData, foodDetails: { ...formData.foodDetails, day: e.target.value } })}
                placeholder="Select Day"
                options={["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]}
              />
              <SelectField
                value={formData.foodDetails.mealTime}
                onChange={e => setFormData({ ...formData, foodDetails: { ...formData.foodDetails, mealTime: e.target.value } })}
                placeholder="Select Meal"
                options={["Breakfast", "Lunch", "Dinner"]}
              />
              <SelectField
                value={formData.foodDetails.foodIssueType}
                onChange={e => setFormData({ ...formData, foodDetails: { ...formData.foodDetails, foodIssueType: e.target.value } })}
                placeholder="Type of Issue?"
                options={["Poor Quality","Less Quantity","Not Hygienic","Wrong Item Served","Other"]}
              />
            </div>
          )}

          {/* ── DESCRIPTION ── */}
          <div>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "#374151", display: "block", marginBottom: "8px", letterSpacing: "0.02em" }}>
              DESCRIPTION
            </label>
            <textarea
              className="desc-area"
              placeholder="Describe your issue clearly..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* ── SUBMIT ── */}
          <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" style={{ animation: "spin 1s linear infinite" }}>
                  <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                  <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                </svg>
                Submitting...
              </span>
            ) : (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                Submit Issue
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </span>
            )}
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

        </div>
      </div>
    </>
  )
}