import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Raid Auto-Moderator — AI-Powered Raid Detection',
  description: 'Detects coordinated spam attacks and raids on Discord servers using behavioral patterns and auto-applies moderation actions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7c4f1b76-ef74-4460-bed9-9b64f6998877"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
