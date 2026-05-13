import Link from 'next/link'

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f5f0ff',
    }}>

      <h1 style={{ fontSize: '40px', fontWeight: '700', color: '#3d2a6e', margin: 0 }}>
        Bienvenida 👋
      </h1>
      <p style={{ color: '#9b7fc7', marginTop: '12px', fontSize: '16px' }}>
        Tu espacio de trabajo personal
      </p>

      <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
        <Link href="/login" style={{
          padding: '12px 32px',
          borderRadius: '12px',
          background: '#6b4fa0',
          color: 'white',
          fontWeight: '600',
          fontSize: '15px',
          textDecoration: 'none'
        }}>
          Iniciar sesión
        </Link>
        <Link href="/register" style={{
          padding: '12px 32px',
          borderRadius: '12px',
          border: '2px solid #6b4fa0',
          color: '#6b4fa0',
          fontWeight: '600',
          fontSize: '15px',
          textDecoration: 'none'
        }}>
          Registrarse
        </Link>
      </div>

    </div>
  )
}