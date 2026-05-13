'use client'

import { usePathname } from 'next/navigation'
import Sidebar from './components/Sidebar'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const sinSidebar = ['/', '/login', '/register']
  const mostrarSidebar = !sinSidebar.includes(pathname)

  return (
    <html lang="es">
      <body style={{ display: 'flex', margin: 0, fontFamily: 'sans-serif', background: '#faf8ff' }}>
        {mostrarSidebar && <Sidebar />}
        <main style={{ flex: 1, padding: mostrarSidebar ? '2rem' : '0' }}>
          {children}
        </main>
      </body>
    </html>
  )
}