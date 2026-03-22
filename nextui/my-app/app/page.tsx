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
  "Write about the future of AI in healthcare for 2025...",
  "Explain how blockchain is changing supply chains...",
  "Pitch a SaaS product that automates customer onboarding...",
  "Summarize the key differences between GPT-4 and Claude...",
  "Write a case study on how Notion grew to 30M users...",
]

const pillBase: React.CSSProperties = {
  padding: "6px 12px", borderRadius: 99, fontSize: 12, fontWeight: 500,
  cursor: "pointer", transition: "all 0.15s ease", lineHeight: 1.4,
  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
  color: "#71717a",
}
const pillActive: React.CSSProperties = {
  ...pillBase,
  background: "rgba(99,102,241,0.18)", border: "1px solid rgba(99,102,241,0.7)",
  color: "#c7d2fe", boxShadow: "0 0 10px rgba(99,102,241,0.2)",
}

function SinglePillGroup({ options, selected, onSelect }: {
  options: string[]; selected: string; onSelect: (v: string) => void
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
      {options.map((opt) => (
        <button key={opt} onClick={() => onSelect(selected === opt ? "" : opt)}
          style={selected === opt ? pillActive : pillBase}>
          {opt}
        </button>
      ))}
    </div>
  )
}

function MultiPillGroup({ options, selected, onToggle }: {
  options: string[]; selected: string[]; onToggle: (v: string) => void
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
      {options.map((opt) => {
        const active = selected.includes(opt)
        return (
          <button key={opt} onClick={() => onToggle(opt)}
            style={active ? pillActive : pillBase}>
            {active && <span style={{ marginRight: 4, fontSize: 9, opacity: 0.75 }}>✓</span>}
            {opt}
          </button>
        )
      })}
    </div>
  )
}

function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
      <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#52525b", fontFamily: "'JetBrains Mono', monospace" }}>
        {label}
      </span>
      {hint && <span style={{ fontSize: 10, color: "#3f3f46", fontFamily: "'JetBrains Mono', monospace" }}>{hint}</span>}
    </div>
  )
}

interface ConfigFieldsProps {
  text: string
  setText: (v: string) => void
  contentType: string
  setContentType: (v: string) => void
  tones: string[]
  toggleTone: (v: string) => void
  audiences: string[]
  toggleAudience: (v: string) => void
  intents: string[]
  toggleIntent: (v: string) => void
  placeholderIdx: number
}

function ConfigFields({
  text, setText, contentType, setContentType,
  tones, toggleTone, audiences, toggleAudience,
  intents, toggleIntent, placeholderIdx,
}: ConfigFieldsProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div>
        <FieldLabel label="Your Prompt" hint={text.length > 0 ? `${text.length} chars` : undefined} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={EXAMPLE_PROMPTS[placeholderIdx]}
          rows={4}
          style={{
            width: "100%", padding: "11px 13px", borderRadius: 10,
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            color: "#e4e4e7", fontSize: 14, lineHeight: 1.6, resize: "vertical",
            fontFamily: "'Inter', system-ui, sans-serif", outline: "none",
            transition: "border-color 0.2s, box-shadow 0.2s",
            minHeight: 88,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(99,102,241,0.45)"
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.09)"
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"
            e.currentTarget.style.boxShadow = "none"
          }}
        />
      </div>

      <div style={{ height: 1, background: "rgba(255,255,255,0.05)" }} />

      <div>
        <FieldLabel label="Content Type" />
        <SinglePillGroup options={CONTENT_TYPES} selected={contentType} onSelect={setContentType} />
      </div>

      <div>
        <FieldLabel label="Tone" hint={tones.length > 0 ? `${tones.length} selected` : undefined} />
        <MultiPillGroup options={TONES} selected={tones} onToggle={toggleTone} />
      </div>

      <div>
        <FieldLabel label="Audience" hint={audiences.length > 0 ? `${audiences.length} selected` : undefined} />
        <MultiPillGroup options={AUDIENCES} selected={audiences} onToggle={toggleAudience} />
      </div>

      <div>
        <FieldLabel label="Intent" hint={intents.length > 0 ? `${intents.length} selected` : undefined} />
        <MultiPillGroup options={INTENTS} selected={intents} onToggle={toggleIntent} />
      </div>
    </div>
  )
}

function ProgressDots({ text, contentType, tones, audiences, intents }: {
  text: string; contentType: string; tones: string[]; audiences: string[]; intents: string[]
}) {
  const vals = [text.trim(), contentType, tones.length > 0 ? "x" : "", audiences.length > 0 ? "x" : "", intents.length > 0 ? "x" : ""]
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, marginTop: 10 }}>
      {["Prompt", "Type", "Tone", "Audience", "Intent"].map((lbl, i) => {
        const done = Boolean(vals[i])
        return (
          <div key={lbl} title={lbl} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: done ? "#818cf8" : "rgba(255,255,255,0.1)",
              boxShadow: done ? "0 0 7px rgba(129,140,248,0.55)" : "none",
              transition: "all 0.3s ease",
            }} />
            {i < 4 && <div style={{ width: 12, height: 1, background: done ? "rgba(129,140,248,0.25)" : "rgba(255,255,255,0.06)", transition: "background 0.3s" }} />}
          </div>
        )
      })}
    </div>
  )
}

function GenerateButton({ loading, isReady, filledCount, onGenerate }: {
  loading: boolean; isReady: boolean; filledCount: number; onGenerate: () => void
}) {
  return (
    <button
      onClick={onGenerate}
      disabled={loading || !isReady}
      style={{
        width: "100%", height: 44, borderRadius: 10, fontSize: 13, fontWeight: 600,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
        cursor: loading || !isReady ? "not-allowed" : "pointer",
        border: loading ? "1px solid rgba(99,102,241,0.22)" : "none",
        transition: "all 0.2s ease",
        ...(loading
          ? { background: "rgba(99,102,241,0.1)", color: "rgba(165,180,252,0.85)" }
          : isReady
          ? { background: "linear-gradient(135deg, #4f46e5, #7c3aed)", color: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.4), 0 4px 18px rgba(99,102,241,0.32)" }
          : { background: "rgba(255,255,255,0.04)", color: "#3f3f46", border: "1px solid rgba(255,255,255,0.06)" }),
      }}
    >
      {loading ? (
        <>
          <svg className="spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 12a9 9 0 11-6.22-8.56" />
          </svg>
          Generating…
        </>
      ) : (
        <>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          {isReady ? "Generate Content" : `${5 - filledCount} field${5 - filledCount !== 1 ? "s" : ""} remaining`}
        </>
      )}
    </button>
  )
}

function ActionButtons({ output, loading, speaking, copied, onRewrite, onSpeak, onCopy }: {
  output: string; loading: boolean; speaking: boolean; copied: boolean
  onRewrite: () => void; onSpeak: () => void; onCopy: () => void
}) {
  return (
    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
      <button
        onClick={onRewrite}
        disabled={!output || loading}
        style={{
          height: 32, padding: "0 12px", borderRadius: 8, fontSize: 11, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 5,
          cursor: !output || loading ? "not-allowed" : "pointer",
          background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.22)",
          color: !output || loading ? "#52525b" : "rgba(251,191,36,0.85)",
          opacity: !output || loading ? 0.4 : 1, transition: "all 0.15s",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
        </svg>
        Rewrite
      </button>

      <button
        onClick={onSpeak}
        disabled={!output}
        style={{
          height: 32, padding: "0 12px", borderRadius: 8, fontSize: 11, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 5,
          cursor: !output ? "not-allowed" : "pointer",
          background: speaking ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.03)",
          border: speaking ? "1px solid rgba(99,102,241,0.35)" : "1px solid rgba(255,255,255,0.08)",
          color: speaking ? "#a5b4fc" : "#71717a",
          opacity: !output ? 0.3 : 1, transition: "all 0.15s",
        }}
      >
        {speaking ? (
          <>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 14 }}>
              <span className="wb" /><span className="wb" /><span className="wb" /><span className="wb" />
            </div>
            Pause
          </>
        ) : (
          <>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 010 7.07" />
              <path d="M19.07 4.93a10 10 0 010 14.14" />
            </svg>
            Read Aloud
          </>
        )}
      </button>

      <button
        onClick={onCopy}
        disabled={!output}
        style={{
          height: 32, padding: "0 12px", borderRadius: 8, fontSize: 11, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 5,
          cursor: !output ? "not-allowed" : "pointer",
          background: copied ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.03)",
          border: copied ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(255,255,255,0.08)",
          color: copied ? "#6ee7b7" : "#71717a",
          opacity: !output ? 0.3 : 1, transition: "all 0.15s",
        }}
      >
        {copied ? (
          <>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Copied!
          </>
        ) : (
          <>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
            Copy
          </>
        )}
      </button>
    </div>
  )
}

function OutputContent({ output, loading, docFilename, todayStr }: {
  output: string; loading: boolean; docFilename: string; todayStr: string
}) {
  const wordCount = output.trim() ? output.trim().split(/\s+/).length : 0

  if (output || loading) {
    return (
      <div style={{
        background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, width: "100%", maxWidth: 780, margin: "0 auto",
        boxShadow: "0 2px 0 rgba(255,255,255,0.03) inset, 0 24px 64px rgba(0,0,0,0.22)",
        overflow: "hidden",
      }}>
        {/* Chrome bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.015)" }}>
          <div style={{ display: "flex", gap: 5 }}>
            {["rgba(248,113,113,0.35)", "rgba(251,191,36,0.35)", "rgba(52,211,153,0.35)"].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{ flex: 1, height: 18, margin: "0 8px", background: "rgba(255,255,255,0.03)", borderRadius: 4, display: "flex", alignItems: "center", padding: "0 8px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>{docFilename}</span>
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>{todayStr}</span>
        </div>
        {/* Content */}
        <div style={{ padding: "24px 24px 28px" }}>
          {loading && !output ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {[100, 87, 94, 71, 83, 54, 91, 77, 63, 88, 69, 95, 74, 82].map((w, i) => (
                <div key={i} className={`sk ${["sk1", "sk2", "sk3"][i % 3]}`} style={{ height: 12, width: `${w}%` }} />
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 14.5, color: "#d4d4d8", lineHeight: 1.88, whiteSpace: "pre-wrap", letterSpacing: "0.01em", margin: 0 }}>
              {output}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "32px 24px" }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, marginBottom: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(99,102,241,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: "#52525b", marginBottom: 6, letterSpacing: "-0.2px" }}>
        Your content will forge here
      </div>
      <div style={{ fontSize: 12, color: "#3f3f46", lineHeight: 1.65, maxWidth: 260 }}>
        Define your intent — IntentForge turns structured inputs into high-quality content.
      </div>
      <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 7, width: "100%", maxWidth: 280, textAlign: "left" }}>
        {[["01","Write your topic or idea"],["02","Choose content type"],["03","Set tone, audience & intent"],["04","Hit Generate Content"]].map(([num, label]) => (
          <div key={num} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 13px", borderRadius: 10, background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 600, color: "rgba(99,102,241,0.45)", flexShrink: 0, width: 16 }}>{num}</span>
            <span style={{ fontSize: 12, color: "#52525b" }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, maxWidth: 280 }}>
        <div style={{ fontSize: 10, color: "#3f3f46", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>EXAMPLE PROMPT</div>
        <div style={{ fontSize: 11.5, color: "#52525b", fontStyle: "italic", lineHeight: 1.6, padding: "8px 12px", borderRadius: 9, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          &ldquo;{EXAMPLE_PROMPTS[0]}&rdquo;
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [text, setText] = useState("")
  const [contentType, setContentType] = useState("")
  const [tones, setTones] = useState<string[]>([])
  const [audiences, setAudiences] = useState<string[]>([])
  const [intents, setIntents] = useState<string[]>([])
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [copied, setCopied] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const [mobileTab, setMobileTab] = useState<"configure" | "output">("configure")

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    setPlaceholderIdx(Math.floor(Math.random() * EXAMPLE_PROMPTS.length))
  }, [])

  useEffect(() => {
    if (output) setMobileTab("output")
  }, [output])

  const toggleTone = (v: string) => setTones((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])
  const toggleAudience = (v: string) => setAudiences((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])
  const toggleIntent = (v: string) => setIntents((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v])

  const filledCount = [text.trim(), contentType, tones.length > 0 ? "x" : "", audiences.length > 0 ? "x" : "", intents.length > 0 ? "x" : ""].filter(Boolean).length
  const isReady = filledCount === 5
  const wordCount = output.trim() ? output.trim().split(/\s+/).length : 0

  const callGenerate = async () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; setSpeaking(false) }
    setLoading(true)
    try {
      const res = await fetch("https://amazon-nova-ai-hackathon-project.onrender.com/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, content_type: contentType, tone: tones.join(", "), audience: audiences.join(", "), intent: intents.join(", ") }),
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

  const docFilename = (contentType ? contentType.toLowerCase().replace(/ \/ /g, "-").replace(/ /g, "-") : "document") + "." + (tones[0] ? tones[0].toLowerCase() : "txt")
  const todayStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })

  const configProps: ConfigFieldsProps = { text, setText, contentType, setContentType, tones, toggleTone, audiences, toggleAudience, intents, toggleIntent, placeholderIdx }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100dvh", background: "#09090b", fontFamily: "'Inter', system-ui, sans-serif", color: "#e4e4e7", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        html, body { height: 100%; overflow: hidden; margin: 0; padding: 0; }
        *, *::before, *::after { box-sizing: border-box; }
        button { font-family: 'Inter', system-ui, sans-serif; }

        .sb::-webkit-scrollbar { width: 2px; }
        .sb::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 99px; }
        .sb::-webkit-scrollbar-track { background: transparent; }
        .ob::-webkit-scrollbar { width: 3px; }
        .ob::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.07); border-radius: 99px; }
        .ob::-webkit-scrollbar-track { background: transparent; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.9s linear infinite; }
        @keyframes skpulse { 0%,100% { opacity:0.3; } 50% { opacity:0.65; } }
        .sk { border-radius: 5px; background: rgba(255,255,255,0.05); }
        .sk1 { animation: skpulse 1.7s ease infinite; }
        .sk2 { animation: skpulse 1.7s ease 0.28s infinite; }
        .sk3 { animation: skpulse 1.7s ease 0.56s infinite; }
        @keyframes wv { 0%,100% { height:3px; } 50% { height:13px; } }
        .wb { display:inline-block; width:2.5px; border-radius:2px; background:#818cf8; height:3px; }
        .wb:nth-child(1) { animation: wv 1.1s ease-in-out infinite; }
        .wb:nth-child(2) { animation: wv 1.1s ease-in-out 0.15s infinite; }
        .wb:nth-child(3) { animation: wv 1.1s ease-in-out 0.3s infinite; }
        .wb:nth-child(4) { animation: wv 1.1s ease-in-out 0.45s infinite; }
        @keyframes livepulse { 0%,100% { box-shadow:0 0 0 0 rgba(52,211,153,0.5); } 60% { box-shadow:0 0 0 4px rgba(52,211,153,0); } }
        .livedot { animation: livepulse 2.2s ease infinite; }

        .desktop-layout { display: flex; }
        .mobile-layout { display: none; }
        @media (max-width: 768px) {
          .desktop-layout { display: none; }
          .mobile-layout { display: flex; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ height: 52, minHeight: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(9,9,11,0.9)", backdropFilter: "blur(20px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <img src="/IntentForgeLogo.png" alt="IntentForge" style={{ width: 28, height: 28, borderRadius: 8, objectFit: "contain", flexShrink: 0 }} />
          <span style={{ fontWeight: 700, fontSize: 14, color: "#f4f4f5", letterSpacing: "-0.3px" }}>IntentForge</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 500, padding: "2px 7px", borderRadius: 5, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#71717a" }}>AI Studio</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 99, background: "rgba(16,185,129,0.07)", border: "1px solid rgba(16,185,129,0.16)" }}>
          <span className="livedot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", flexShrink: 0, display: "inline-block" }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#34d399", fontWeight: 500 }}>Nova · Live</span>
        </div>
      </nav>

      <div className="desktop-layout" style={{ flex: 1, overflow: "hidden" }}>

        {/* Sidebar */}
        <aside style={{ width: 310, minWidth: 310, maxWidth: 310, display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.012)", overflow: "hidden" }}>
          <div style={{ padding: "16px 18px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#d4d4d8" }}>Prompt Studio</div>
                <div style={{ fontSize: 11, color: "#52525b", marginTop: 2 }}>Shape your content intent</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#52525b" }}>{filledCount}/5</span>
                <div style={{ width: 60, height: 2, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                  <div style={{ height: "100%", borderRadius: 99, background: "linear-gradient(90deg,#6366f1,#a78bfa)", width: `${(filledCount / 5) * 100}%`, transition: "width 0.5s cubic-bezier(0.34,1.56,0.64,1)" }} />
                </div>
              </div>
            </div>
          </div>
          <div className="sb" style={{ flex: 1, overflowY: "auto", padding: "18px 18px" }}>
            <ConfigFields {...configProps} />
          </div>
          <div style={{ padding: "14px 18px 16px", borderTop: "1px solid rgba(255,255,255,0.05)", flexShrink: 0, background: "rgba(9,9,11,0.5)" }}>
            <GenerateButton loading={loading} isReady={isReady} filledCount={filledCount} onGenerate={callGenerate} />
            <ProgressDots text={text} contentType={contentType} tones={tones} audiences={audiences} intents={intents} />
          </div>
        </aside>

        {/* Output panel */}
        <section style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ height: 50, minHeight: 50, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: output ? "#818cf8" : "rgba(255,255,255,0.1)", boxShadow: output ? "0 0 8px rgba(129,140,248,0.5)" : "none", transition: "all 0.4s ease", flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#d4d4d8" }}>Generated Output</span>
              {output && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 500, padding: "2px 8px", borderRadius: 99, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.22)", color: "#a5b4fc" }}>{wordCount} words</span>}
              {contentType && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46" }}>{contentType}{tones.length > 0 ? ` · ${tones.slice(0, 2).join(", ")}` : ""}{tones.length > 2 ? ` +${tones.length - 2}` : ""}</span>}
            </div>
            <ActionButtons output={output} loading={loading} speaking={speaking} copied={copied} onRewrite={callGenerate} onSpeak={handleSpeak} onCopy={handleCopy} />
          </div>
          <div className="ob" style={{ flex: 1, overflowY: "auto", padding: 24 }}>
            <OutputContent output={output} loading={loading} docFilename={docFilename} todayStr={todayStr} />
          </div>
          {output && (
            <div style={{ height: 38, minHeight: 38, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ display: "flex", gap: 16 }}>
                {([["Words", wordCount], ["Chars", output.length], ["Sentences", output.split(/[.!?]+/).filter((s) => s.trim()).length]] as [string, number][]).map(([label, val]) => (
                  <div key={label} style={{ display: "flex", gap: 5, fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
                    <span style={{ color: "#3f3f46" }}>{label}</span>
                    <span style={{ color: "#71717a", fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(129,140,248,0.45)" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#3f3f46" }}>amazon-nova-pro</span>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="mobile-layout" style={{ flex: 1, flexDirection: "column", overflow: "hidden" }}>

        {/* Tab bar */}
        <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0, background: "rgba(9,9,11,0.8)" }}>
          {(["configure", "output"] as const).map((tab) => {
            const active = mobileTab === tab
            const badge = tab === "output" && output ? `${wordCount}w` : tab === "configure" ? `${filledCount}/5` : null
            return (
              <button
                key={tab}
                onClick={() => setMobileTab(tab)}
                style={{ flex: 1, height: 44, border: "none", background: "transparent", fontSize: 13, fontWeight: active ? 600 : 500, color: active ? "#e4e4e7" : "#52525b", borderBottom: active ? "2px solid #6366f1" : "2px solid transparent", cursor: "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}
              >
                {tab === "configure"
                  ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></svg>
                  : <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                }
                {tab === "configure" ? "Configure" : "Output"}
                {badge && (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, padding: "1px 6px", borderRadius: 99, background: active ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.06)", color: active ? "#a5b4fc" : "#52525b" }}>
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Configure tab */}
        {mobileTab === "configure" && (
          <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
            <div className="sb" style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
              <ConfigFields {...configProps} />
              <div style={{ height: 100 }} />
            </div>
            <div style={{ padding: "12px 16px 20px", borderTop: "1px solid rgba(255,255,255,0.06)", flexShrink: 0, background: "rgba(9,9,11,0.95)", backdropFilter: "blur(16px)" }}>
              <GenerateButton loading={loading} isReady={isReady} filledCount={filledCount} onGenerate={callGenerate} />
              <ProgressDots text={text} contentType={contentType} tones={tones} audiences={audiences} intents={intents} />
            </div>
          </div>
        )}

        {/* Output tab */}
        {mobileTab === "output" && (
          <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
            <div style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflow: "hidden" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: output ? "#818cf8" : "rgba(255,255,255,0.1)", boxShadow: output ? "0 0 8px rgba(129,140,248,0.5)" : "none", flexShrink: 0 }} />
                {output && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 500, padding: "2px 7px", borderRadius: 99, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.22)", color: "#a5b4fc", flexShrink: 0 }}>{wordCount}w</span>}
                {contentType && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#3f3f46", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{contentType}</span>}
              </div>
              <ActionButtons output={output} loading={loading} speaking={speaking} copied={copied} onRewrite={callGenerate} onSpeak={handleSpeak} onCopy={handleCopy} />
            </div>
            <div className="ob" style={{ flex: 1, overflowY: "auto", padding: "16px 16px" }}>
              <OutputContent output={output} loading={loading} docFilename={docFilename} todayStr={todayStr} />
            </div>
            {output && (
              <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(255,255,255,0.05)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: 14 }}>
                  {([["Words", wordCount], ["Chars", output.length]] as [string, number][]).map(([label, val]) => (
                    <div key={label} style={{ display: "flex", gap: 4, fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
                      <span style={{ color: "#3f3f46" }}>{label}</span>
                      <span style={{ color: "#71717a", fontWeight: 500 }}>{val}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(129,140,248,0.45)" }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#3f3f46" }}>nova-pro</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}