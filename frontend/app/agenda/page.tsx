import ProtectedRoute from '../components/ProtectedRoute'

export default function Agenda() {
  return (
    <ProtectedRoute>
      <div>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#3d2a6e', margin: 0 }}>
          Agenda 📅
        </h1>
        <p style={{ color: '#9b7fc7', margin: '4px 0 0' }}>
          Próximamente
        </p>
      </div>
    </ProtectedRoute>
  )
}