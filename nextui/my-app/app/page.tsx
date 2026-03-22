"use client"

import { useState, useRef, useEffect } from "react"

const CONTENT_TYPES = [
  "Blog Post", "LinkedIn Post", "Tweet / Thread", "Email", "Newsletter",
  "Product Description", "Ad Copy", "Landing Page Copy", "Startup Pitch",
  "Press Release", "Case Study", "Documentation",
]

const TONES = [
  "Professional", "Casual", "Friendly", "Persuasive", "Conversational",
  "Empathetic", "Authoritative", "Playful", "Formal", "Minimalist",
  "Storytelling", "Confident",
]

const AUDIENCES = [
  "General Audience", "Students", "Developers", "Professionals",
  "Startup Founders", "Investors", "Marketers", "Beginners", "Experts",
  "Tech Enthusiasts", "Business Executives", "Content Creators",
]

const INTENTS = [
  "Inform", "Educate", "Explain", "Persuade", "Promote", "Convert",
  "Engage", "Inspire", "Summarize", "Simplify", "Analyze", "Compare",
]

const EXAMPLE_PROMPTS = [
  "Write about the future of AI in healthcare for 2025…",
  "Explain how blockchain is changing supply chains…",
  "Pitch a SaaS product that automates customer onboarding…",
  "Summarize the key differences between GPT-4 and Claude…",
  "Write a case study on how Notion grew to 30M users…",
]

function PillGroup({
  options, selected, onSelect,
}: {
  options: string[]
  selected: string
  onSelect: (v: string) => void
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {options.map((opt) => {
        const active = selected === opt
        return (
          <button
            key={opt}
            onClick={() => onSelect(active ? "" : opt)}
            style={{
              padding: "5px 11px",
              borderRadius: 99,
              fontSize: 11,
              fontWeight: 500,
              border: active
                ? "1px solid rgba(99,102,241,0.7)"
                : "1px solid rgba(255,255,255,0.08)",
              background: active
                ? "rgba(99,102,241,0.18)"
                : "rgba(255,255,255,0.03)",
              color: active ? "#c7d2fe" : "#71717a",
              cursor: "pointer",
              transition: "all 0.15s ease",
              boxShadow: active ? "0 0 10px rgba(99,102,241,0.2)" : "none",
              lineHeight: 1.4,
            }}
            onMouseEnter={(e) => {
              if (!active) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.2)"
                ;(e.currentTarget as HTMLButtonElement).style.color = "#a1a1aa"
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)"
                ;(e.currentTarget as HTMLButtonElement).style.color = "#71717a"
              }
            }}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

function SectionLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
      <span style={{
        fontSize: 9.5,
        fontWeight: 600,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#52525b",
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        {label}
      </span>
      {hint && (
        <span style={{ fontSize: 10, color: "#3f3f46", fontFamily: "'JetBrains Mono', monospace" }}>
          {hint}
        </span>
      )}
    </div>
  )
}

function Divider() {
  return <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "2px 0" }} />
}

export default function HomePage() {
  const [text, setText] = useState("")
  const [contentType, setContentType] = useState("")
  const [tone, setTone] = useState("")
  const [audience, setAudience] = useState("")
  const [intent, setIntent] = useState("")
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [copied, setCopied] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  useEffect(() => { setPlaceholderIdx(Math.floor(Math.random() * EXAMPLE_PROMPTS.length)) }, [])
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const filledCount = [text, contentType, tone, audience, intent].filter(Boolean).length
  const isReady = filledCount === 5
  const wordCount = output.trim() ? output.trim().split(/\s+/).length : 0

  const handleGenerate = async () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; setSpeaking(false) }
    setLoading(true)
    try {
      const res = await fetch("https://amazon-nova-ai-hackathon-project.onrender.com/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, content_type: contentType, tone, audience, intent }),
      })
      const data = await res.json()
      setOutput(data.generated_text)
    } catch (err) { console.error(err) }
    setLoading(false)
  }

  const handleSpeak = async () => {
    if (!output) return
    if (audioRef.current && speaking) { audioRef.current.pause(); setSpeaking(false); return }
    if (audioRef.current && !speaking) { audioRef.current.play(); setSpeaking(true); return }
    setSpeaking(true)
    try {
      const res = await fetch("https://amazon-nova-ai-hackathon-project.onrender.com/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: output }),
      })
      const audio = new Audio(URL.createObjectURL(await res.blob()))
      audioRef.current = audio
      audio.onended = () => { setSpeaking(false); audioRef.current = null }
      audio.onerror = () => { setSpeaking(false); audioRef.current = null }
      await audio.play()
    } catch { setSpeaking(false) }
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

        html, body { height: 100%; overflow: hidden; margin: 0; padding: 0; }
        *, *::before, *::after { box-sizing: border-box; }
        body { font-family: 'Inter', system-ui, sans-serif; background: #09090b; color: #e4e4e7; }

        .app-shell {
          display: flex;
          flex-direction: column;
          height: 100dvh;
          background:
            radial-gradient(ellipse 1100px 600px at 70% -10%, rgba(99,102,241,0.06) 0%, transparent 65%),
            radial-gradient(ellipse 700px 500px at 0% 100%, rgba(139,92,246,0.04) 0%, transparent 60%),
            #09090b;
        }

        /* ── NAV ── */
        .top-nav {
          height: 52px;
          min-height: 52px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 22px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(9,9,11,0.8);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        /* ── BODY ── */
        .body-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        /* ── SIDEBAR ── */
        .sidebar {
          width: 310px;
          min-width: 310px;
          max-width: 310px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.012);
          overflow: hidden;
        }

        .sidebar-top {
          padding: 16px 18px 14px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          flex-shrink: 0;
        }

        .sidebar-body {
          flex: 1;
          overflow-y: auto;
          padding: 18px 18px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .sidebar-body::-webkit-scrollbar { width: 2px; }
        .sidebar-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 99px; }
        .sidebar-body::-webkit-scrollbar-track { background: transparent; }

        .sidebar-bottom {
          padding: 14px 18px 16px;
          border-top: 1px solid rgba(255,255,255,0.05);
          flex-shrink: 0;
          background: rgba(9,9,11,0.5);
        }

        /* ── OUTPUT ── */
        .output-panel {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .output-top {
          height: 50px;
          min-height: 50px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 22px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .output-body {
          flex: 1;
          overflow-y: auto;
          padding: 24px 24px;
        }

        .output-body::-webkit-scrollbar { width: 3px; }
        .output-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.07); border-radius: 99px; }
        .output-body::-webkit-scrollbar-track { background: transparent; }

        .output-foot {
          height: 38px;
          min-height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 22px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        /* ── INPUTS ── */
        .inp {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          color: #e4e4e7;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
          line-height: 1.6;
          transition: border-color 0.18s, box-shadow 0.18s;
        }
        .inp:focus {
          outline: none;
          border-color: rgba(99,102,241,0.45);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.09);
        }
        .inp::placeholder { color: #3f3f46; }
        .inp option { background: #18181b; color: #e4e4e7; }

        /* ── PROGRESS ── */
        .prog-track {
          height: 2px;
          border-radius: 99px;
          background: rgba(255,255,255,0.07);
          overflow: hidden;
        }
        .prog-fill {
          height: 100%;
          border-radius: 99px;
          background: linear-gradient(90deg, #6366f1, #a78bfa);
          transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* ── GENERATE BUTTON ── */
        .btn-generate {
          width: 100%;
          height: 40px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          cursor: pointer;
          border: none;
          transition: all 0.2s ease;
          letter-spacing: -0.1px;
        }
        .btn-generate-on {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: #fff;
          box-shadow: 0 1px 3px rgba(0,0,0,0.4), 0 4px 18px rgba(99,102,241,0.32);
        }
        .btn-generate-on:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(0,0,0,0.4), 0 8px 28px rgba(99,102,241,0.42);
        }
        .btn-generate-on:active { transform: translateY(0px); }
        .btn-generate-off {
          background: rgba(255,255,255,0.04);
          color: #3f3f46;
          cursor: not-allowed;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .btn-generate-loading {
          background: rgba(99,102,241,0.1);
          color: rgba(165,180,252,0.85);
          border: 1px solid rgba(99,102,241,0.22);
          cursor: wait;
        }

        /* ── SMALL BUTTONS ── */
        .btn-sm {
          height: 30px;
          padding: 0 11px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 500;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: #71717a;
          transition: all 0.15s ease;
        }
        .btn-sm:hover:not(:disabled) {
          border-color: rgba(255,255,255,0.16);
          color: #a1a1aa;
          background: rgba(255,255,255,0.05);
        }
        .btn-sm:disabled { opacity: 0.28; cursor: not-allowed; }
        .btn-sm-active-speak {
          background: rgba(99,102,241,0.12);
          border-color: rgba(99,102,241,0.35);
          color: #a5b4fc;
        }
        .btn-sm-active-copy {
          background: rgba(16,185,129,0.1);
          border-color: rgba(16,185,129,0.3);
          color: #6ee7b7;
        }

        /* ── DOC PAPER ── */
        .doc-paper {
          background: rgba(255,255,255,0.018);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          width: 100%;
          max-width: 780px;
          margin: 0 auto;
          box-shadow: 0 2px 0 rgba(255,255,255,0.03) inset, 0 24px 64px rgba(0,0,0,0.22);
          overflow: hidden;
        }

        .doc-chrome {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.015);
        }

        .doc-body {
          padding: 26px 30px 28px;
        }

        /* ── SKELETON ── */
        .sk {
          border-radius: 5px;
          background: rgba(255,255,255,0.05);
        }
        @keyframes sk-pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.65; } }
        .sk-a { animation: sk-pulse 1.7s ease infinite; }
        .sk-b { animation: sk-pulse 1.7s ease 0.28s infinite; }
        .sk-c { animation: sk-pulse 1.7s ease 0.56s infinite; }

        /* ── SPIN ── */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.85s linear infinite; }

        /* ── WAVEFORM ── */
        @keyframes wv { 0%, 100% { height: 3px; } 50% { height: 13px; } }
        .wb {
          display: inline-block;
          width: 2.5px;
          border-radius: 2px;
          background: #818cf8;
          height: 3px;
        }
        .wb:nth-child(1) { animation: wv 1.1s ease-in-out infinite; }
        .wb:nth-child(2) { animation: wv 1.1s ease-in-out 0.15s infinite; }
        .wb:nth-child(3) { animation: wv 1.1s ease-in-out 0.3s infinite; }
        .wb:nth-child(4) { animation: wv 1.1s ease-in-out 0.45s infinite; }

        /* ── LIVE DOT ── */
        @keyframes live-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(52,211,153,0.5); }
          60% { box-shadow: 0 0 0 4px rgba(52,211,153,0); }
        }
        .live-dot { animation: live-pulse 2.2s ease infinite; }

        /* ── BADGE ── */
        .badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          font-weight: 500;
          padding: 2px 7px;
          border-radius: 5px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #71717a;
          letter-spacing: 0.02em;
        }

        .badge-indigo {
          background: rgba(99,102,241,0.1);
          border-color: rgba(99,102,241,0.22);
          color: #a5b4fc;
        }

        /* ── STEP CARD ── */
        .step-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 13px;
          border-radius: 10px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
        }
      `}</style>

      <div className="app-shell">

        {/* ───── NAV ───── */}
        <nav className="top-nav">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
            src="/IntentForgeLogo.png"
            alt="IntentForge"
            style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, objectFit: "contain" }}
            />
            <span style={{ fontWeight: 700, fontSize: 14, color: "#f4f4f5", letterSpacing: "-0.3px" }}>
              IntentForge
            </span>
            <span className="badge">AI Studio</span>
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "4px 10px", borderRadius: 99,
            background: "rgba(16,185,129,0.07)",
            border: "1px solid rgba(16,185,129,0.16)",
          }}>
            <span className="live-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", flexShrink: 0, display: "inline-block" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#34d399", fontWeight: 500 }}>
              Nova Pro · Live
            </span>
          </div>
        </nav>

        <div className="body-row">

          <aside className="sidebar">

            <div className="sidebar-top">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#d4d4d8", letterSpacing: "-0.2px" }}>
                    Prompt Studio
                  </div>
                  <div style={{ fontSize: 11, color: "#52525b", marginTop: 2 }}>
                    Shape your content intent
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#52525b" }}>
                    {filledCount}/5
                  </span>
                  <div className="prog-track" style={{ width: 60 }}>
                    <div className="prog-fill" style={{ width: `${(filledCount / 5) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Scrollable fields */}
            <div className="sidebar-body">

              <div>
                <SectionLabel label="Your Prompt" hint={text.length > 0 ? `${text.length} chars` : undefined} />
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={EXAMPLE_PROMPTS[placeholderIdx]}
                  rows={4}
                  className="inp"
                  style={{ padding: "10px 12px", resize: "none" }}
                />
              </div>

              <div style={{ height: 1, background: "rgba(255,255,255,0.05)" }} />

              <div>
                <SectionLabel label="Content Type" />
                <PillGroup options={CONTENT_TYPES} selected={contentType} onSelect={setContentType} />
              </div>

              <div>
                <SectionLabel label="Tone" />
                <PillGroup options={TONES} selected={tone} onSelect={setTone} />
              </div>

              <div>
                <SectionLabel label="Audience" />
                <div style={{ position: "relative" }}>
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className="inp"
                    style={{ padding: "9px 32px 9px 12px", appearance: "none", cursor: "pointer" }}
                  >
                    <option value="">Select your audience…</option>
                    {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <svg style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#52525b" }} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              <div>
                <SectionLabel label="Intent" />
                <PillGroup options={INTENTS} selected={intent} onSelect={setIntent} />
              </div>

            </div>

            <div className="sidebar-bottom">
              <button
                onClick={handleGenerate}
                disabled={loading || !isReady}
                className={`btn-generate ${
                  loading ? "btn-generate-loading" :
                  isReady  ? "btn-generate-on"     :
                  "btn-generate-off"
                }`}
              >
                {loading ? (
                  <>
                    <svg className="spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 12a9 9 0 11-6.22-8.56"/>
                    </svg>
                    Generating…
                  </>
                ) : (
                  <>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                    {isReady ? "Generate Content" : `${5 - filledCount} field${5 - filledCount !== 1 ? "s" : ""} remaining`}
                  </>
                )}
              </button>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, marginTop: 11 }}>
                {["Prompt", "Type", "Tone", "Audience", "Intent"].map((lbl, i) => {
                  const vals = [text, contentType, tone, audience, intent]
                  const done = Boolean(vals[i])
                  return (
                    <div key={lbl} title={lbl} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{
                        width: 6, height: 6, borderRadius: "50%",
                        background: done ? "#818cf8" : "rgba(255,255,255,0.1)",
                        boxShadow: done ? "0 0 7px rgba(129,140,248,0.55)" : "none",
                        transition: "all 0.3s ease",
                      }} />
                      {i < 4 && (
                        <div style={{
                          width: done ? 12 : 12, height: 1,
                          background: done ? "rgba(129,140,248,0.25)" : "rgba(255,255,255,0.06)",
                          transition: "background 0.3s",
                        }} />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </aside>
          <section className="output-panel">

            {/* Output header */}
            <div className="output-top">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: output ? "#818cf8" : "rgba(255,255,255,0.1)",
                  boxShadow: output ? "0 0 8px rgba(129,140,248,0.5)" : "none",
                  transition: "all 0.4s ease",
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#d4d4d8", letterSpacing: "-0.2px" }}>
                  Generated Output
                </span>
                {output && (
                  <span className="badge badge-indigo">{wordCount} words</span>
                )}
                {contentType && (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>
                    {contentType}{tone ? ` · ${tone}` : ""}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", gap: 7 }}>
                <button
                  onClick={handleSpeak}
                  disabled={!output}
                  className={`btn-sm ${speaking ? "btn-sm-active-speak" : ""}`}
                >
                  {speaking ? (
                    <>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 14 }}>
                        <span className="wb"/><span className="wb"/><span className="wb"/><span className="wb"/>
                      </div>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                        <path d="M15.54 8.46a5 5 0 010 7.07"/>
                        <path d="M19.07 4.93a10 10 0 010 14.14"/>
                      </svg>
                      Read Aloud
                    </>
                  )}
                </button>

                <button
                  onClick={handleCopy}
                  disabled={!output}
                  className={`btn-sm ${copied ? "btn-sm-active-copy" : ""}`}
                >
                  {copied ? (
                    <>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Output body */}
            <div className="output-body">
              {output || loading ? (
                <div className="doc-paper">
                  <div className="doc-chrome">
                    <div style={{ display: "flex", gap: 5 }}>
                      {["rgba(248,113,113,0.35)", "rgba(251,191,36,0.35)", "rgba(52,211,153,0.35)"].map((c, i) => (
                        <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, border: `1px solid ${c.replace("0.35", "0.15")}` }} />
                      ))}
                    </div>
                    <div style={{
                      flex: 1, height: 18, margin: "0 10px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: 4,
                      display: "flex", alignItems: "center", padding: "0 8px",
                    }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>
                        {contentType ? contentType.toLowerCase().replace(/ \/ /g, "-").replace(/ /g, "-") : "document"}
                        .{tone ? tone.toLowerCase() : "txt"}
                      </span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>
                      {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                  <div className="doc-body">
                    {loading && !output ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                        {[100, 87, 94, 71, 83, 54, 91, 77, 63, 88, 69, 95, 74, 82].map((w, i) => (
                          <div
                            key={i}
                            className={`sk ${["sk-a","sk-b","sk-c"][i % 3]}`}
                            style={{ height: 12, width: `${w}%` }}
                          />
                        ))}
                      </div>
                    ) : (
                      <p style={{
                        fontSize: 14.5,
                        color: "#d4d4d8",
                        lineHeight: 1.88,
                        whiteSpace: "pre-wrap",
                        letterSpacing: "0.01em",
                        fontWeight: 400,
                      }}>
                        {output}
                      </p>
                    )}
                  </div>
                </div>

              ) : (
                <div style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: "32px 24px",
                }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, marginBottom: 16,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(99,102,241,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                    </svg>
                  </div>

                  <div style={{ fontSize: 15, fontWeight: 600, color: "#52525b", marginBottom: 6, letterSpacing: "-0.2px" }}>
                    Your content will forge here
                  </div>
                  <div style={{ fontSize: 12, color: "#3f3f46", lineHeight: 1.65, maxWidth: 260 }}>
                    Define your intent on the left — IntentForge turns your inputs into structured, high-quality content.
                  </div>
                  <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 7, width: "100%", maxWidth: 280, textAlign: "left" }}>
                    {[
                      ["01", "Write your topic or idea"],
                      ["02", "Choose content type & tone"],
                      ["03", "Set your audience & intent"],
                      ["04", "Hit Generate Content"],
                    ].map(([num, label]) => (
                      <div key={num} className="step-card">
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 9, fontWeight: 600,
                          color: "rgba(99,102,241,0.45)",
                          flexShrink: 0, width: 16,
                        }}>
                          {num}
                        </span>
                        <span style={{ fontSize: 11.5, color: "#52525b" }}>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 20, maxWidth: 280 }}>
                    <div style={{ fontSize: 10, color: "#3f3f46", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>
                      EXAMPLE PROMPT
                    </div>
                    <div style={{
                      fontSize: 11.5, color: "#52525b",
                      fontStyle: "italic",
                      lineHeight: 1.6,
                      padding: "8px 12px",
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 9,
                    }}>
                      "{EXAMPLE_PROMPTS[placeholderIdx]}"
                    </div>
                  </div>
                </div>
              )}
            </div>
            {output && (
              <div className="output-foot">
                <div style={{ display: "flex", gap: 18 }}>
                  {[
                    ["Words", wordCount],
                    ["Chars", output.length],
                    ["Sentences", output.split(/[.!?]+/).filter(s => s.trim()).length],
                  ].map(([label, val]) => (
                    <div key={label as string} style={{ display: "flex", gap: 5, fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
                      <span style={{ color: "#3f3f46" }}>{label}</span>
                      <span style={{ color: "#71717a", fontWeight: 500 }}>{val}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(129,140,248,0.45)" }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#3f3f46" }}>
                    amazon-nova-pro
                  </span>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}