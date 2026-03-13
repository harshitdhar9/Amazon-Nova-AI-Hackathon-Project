import "./globals.css"
import { ReactNode } from "react"

export const metadata = {
  title: "AI Writer powered by Nova Lite",
  description: "AI Text Generation"
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950 text-white min-h-screen">

        <header className="w-full border-b border-gray-800 bg-gray-950">
          <div className="w-full px-6 py-4 flex justify-between items-center">

            <h1 className="text-xl font-semibold">
              AI Writer powered by Nova Lite
            </h1>

            <p className="text-sm text-gray-400">
              Personalized AI Text Generation
            </p>

          </div>
        </header>

        <main className="w-full px-6 py-6 min-h-[calc(100vh-72px)]">
          {children}
        </main>

      </body>
    </html>
  )
}