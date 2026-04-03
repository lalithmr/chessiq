import './globals.css'

export const metadata = {
  title: 'CHESSIQ — Master Chess Like a Grandmaster',
  description: 'Premium chess academy with structured lessons, pro training, and AI-powered coaching.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-obsidian text-white antialiased">{children}</body>
    </html>
  )
}
