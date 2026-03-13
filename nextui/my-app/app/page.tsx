"use client"

import { useState, useRef } from "react"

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

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleGenerate = async () => {

  if (audioRef.current) {
    audioRef.current.pause()
    audioRef.current.currentTime = 0
    audioRef.current = null
    setSpeaking(false)
  }

  setLoading(true)

  try {

    const res = await fetch("https://amazon-nova-ai-hackathon-project.onrender.com/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: text,
        content_type: contentType,
        tone: tone,
        audience: audience,
        intent: intent
      })
    })

    const data = await res.json()
    setOutput(data.generated_text)

  } catch (err) {
    console.error(err)
  }

  setLoading(false)
}
  const handleSpeak = async () => {

    if (!output) return

    if (audioRef.current && speaking) {
      audioRef.current.pause()
      setSpeaking(false)
      return
    }

    if (audioRef.current && !speaking) {
      audioRef.current.play()
      setSpeaking(true)
      return
    }

    setSpeaking(true)

    try {

      const res = await fetch("https://amazon-nova-ai-hackathon-project.onrender.com/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: output })
      })

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)

      const audio = new Audio(url)
      audioRef.current = audio

      audio.onended = () => {
        setSpeaking(false)
        audioRef.current = null
      }

      audio.onerror = () => {
        setSpeaking(false)
        audioRef.current = null
      }

      await audio.play()

    } catch (err) {
      console.error(err)
      setSpeaking(false)
    }
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="grid grid-cols-12 gap-6 h-full">

      <div className="col-span-4 bg-gray-950 rounded-xl shadow p-6 flex flex-col">

        <h2 className="text-lg font-semibold mb-6">
          Prompt Configuration
        </h2>

        <div className="space-y-4 flex-1">

          <div>
            <label className="block text-sm mb-1">Input Text</label>
            <textarea
              className="w-full border border-gray-700 bg-gray-900 rounded-lg px-3 py-2"
              value={text}
              onChange={(e)=>setText(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Content Type</label>
            <input
              className="w-full border border-gray-700 bg-gray-900 rounded-lg px-3 py-2"
              value={contentType}
              onChange={(e)=>setContentType(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Tone</label>
            <input
              className="w-full border border-gray-700 bg-gray-900 rounded-lg px-3 py-2"
              value={tone}
              onChange={(e)=>setTone(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Audience</label>
            <input
              className="w-full border border-gray-700 bg-gray-900 rounded-lg px-3 py-2"
              value={audience}
              onChange={(e)=>setAudience(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Intent</label>
            <input
              className="w-full border border-gray-700 bg-gray-900 rounded-lg px-3 py-2"
              value={intent}
              onChange={(e)=>setIntent(e.target.value)}
            />
          </div>

        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
        >
          {loading ? "⏳ Generating..." : "Generate"}
        </button>

      </div>

      <div className="col-span-8 bg-gray-950 rounded-xl shadow p-6 flex flex-col">

        <h2 className="text-lg font-semibold mb-4">
          Generated Output
        </h2>

        <textarea
          className={`flex-1 w-full border border-gray-700 bg-gray-900 rounded-lg p-4 resize-none transition-all duration-300
          ${speaking ? "shadow-[0_0_20px_rgba(168,85,247,0.6)] border-purple-500" : ""}`}
          value={output}
          readOnly
          rows={12}
          placeholder="AI generated text will appear here..."
        />

        <div className="flex justify-end gap-3 mt-4">

          <button
            onClick={handleCopy}
            disabled={!output}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition disabled:opacity-50"
          >
            {copied ? "Copied!" : "Copy"}
          </button>

          <button
            onClick={handleSpeak}
            disabled={!output}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            {speaking ? "⏸ Pause" : "🔊 Read"}
          </button>

        </div>

      </div>

    </div>
  )
}