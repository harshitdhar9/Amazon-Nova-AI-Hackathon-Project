"use client"

import { useState } from "react"

export default function HomePage() {

  const [text, setText] = useState("")
  const [contentType, setContentType] = useState("")
  const [tone, setTone] = useState("")
  const [audience, setAudience] = useState("")
  const [intent, setIntent] = useState("")
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {

    setLoading(true)

    const res = await fetch("http://localhost:8000/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text,
        content_type: contentType,
        tone,
        audience,
        intent
      })
    })

    const data = await res.json()

    setOutput(data.generated_text)
    setLoading(false)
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
          className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

      </div>

      <div className="col-span-8 bg-gray-950 rounded-xl shadow p-6 flex flex-col">

        <h2 className="text-lg font-semibold mb-4">
          Generated Output
        </h2>

        <textarea
          className="flex-1 w-full border border-gray-700 bg-gray-900 rounded-lg p-4 resize-none"
          value={output}
          readOnly
          placeholder="AI generated text will appear here..."
        />

        <div className="flex justify-end mt-4">
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
            🔊 Read
          </button>
        </div>

      </div>

    </div>
  )
}