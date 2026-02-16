import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MetroLab - Gestion du Matériel de Métrologie',
  description: 'Application de gestion et suivi du matériel de métrologie avec organisation par valises',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
