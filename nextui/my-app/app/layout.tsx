import "./globals.css"
import { ReactNode } from "react"
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  title: "NovaWrite — AI Content Studio",
  description: "Personalized AI text generation powered by Amazon Nova",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}