'use client'

import { useEffect, useState } from 'react'
import api from '../services/api'
import ProtectedRoute from '../components/ProtectedRoute'

type User = {
  id: number
  name: string
  email: string
}

export default function Usuarios() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users')
      setUsers(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  const openCreate = () => {
    setEditingUser(null)
    setForm({ name: '', email: '', password: '' })
    setError('')
    setShowModal(true)
  }

  const openEdit = (user: User) => {
    setEditingUser(user)
    setForm({ name: user.name, email: user.email, password: '' })
    setError('')
    setShowModal(true)
  }

  const handleSave = async () => {
    try {
      if (editingUser) {
        await api.put(`/users/${editingUser.id}`, { name: form.name })
      } else {
        await api.post('/auth/register', form)
      }
      setShowModal(false)
      fetchUsers()
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Error al guardar')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Segura que querés borrar este usuario?')) return
    try {
      await api.delete(`/users/${id}`)
      fetchUsers()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <ProtectedRoute>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#3d2a6e', margin: 0 }}>Usuarios 👥</h1>
            <p style={{ color: '#9b7fc7', margin: '4px 0 0' }}>{users.length} usuarios registrados</p>
          </div>
          <button onClick={openCreate} style={{
            padding: '10px 20px', borderRadius: '12px',
            background: '#6b4fa0', color: 'white',
            border: 'none', fontSize: '14px',
            fontWeight: '600', cursor: 'pointer'
          }}>
            + Nuevo usuario
          </button>
        </div>

        {loading ? (
          <p style={{ color: '#9b7fc7' }}>Cargando...</p>
        ) : (
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e0d6f5', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f0eafa' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', color: '#6b4fa0' }}>ID</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', color: '#6b4fa0' }}>Nombre</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', color: '#6b4fa0' }}>Email</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', color: '#6b4fa0' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} style={{ borderTop: '1px solid #f0eafa' }}>
                    <td style={{ padding: '12px 16px', color: '#9b7fc7' }}>{user.id}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '32px', height: '32px', borderRadius: '50%',
                          background: '#e2d5f8', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', fontSize: '13px', fontWeight: '600', color: '#6b4fa0'
                        }}>
                          {user.name[0].toUpperCase()}
                        </div>
                        {user.name}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#9b7fc7' }}>{user.email}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <button onClick={() => openEdit(user)} style={{
                        marginRight: '8px', padding: '6px 12px', borderRadius: '8px',
                        border: '1px solid #e0d6f5', background: 'white',
                        color: '#6b4fa0', cursor: 'pointer', fontSize: '13px'
                      }}>✏️ Editar</button>
                      <button onClick={() => handleDelete(user.id)} style={{
                        padding: '6px 12px', borderRadius: '8px',
                        border: '1px solid #fde0e0', background: '#fff5f5',
                        color: '#e05252', cursor: 'pointer', fontSize: '13px'
                      }}>🗑️ Borrar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && (
          <div style={{
            position: 'fixed', inset: 0, background: '#0000004a',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
          }}>
            <div style={{
              background: 'white', borderRadius: '20px',
              padding: '2rem', width: '380px', border: '1px solid #e0d6f5'
            }}>
              <h2 style={{ color: '#3d2a6e', marginTop: 0 }}>
                {editingUser ? '✏️ Editar usuario' : '➕ Nuevo usuario'}
              </h2>
              {error && (
                <p style={{ color: '#e05252', background: '#fff5f5', padding: '10px', borderRadius: '8px' }}>
                  {error}
                </p>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  placeholder="Nombre"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{ padding: '10px', borderRadius: '10px', border: '1px solid #e0d6f5', fontSize: '14px' }}
                />
                {!editingUser && (
                  <>
                    <input
                      placeholder="Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={{ padding: '10px', borderRadius: '10px', border: '1px solid #e0d6f5', fontSize: '14px' }}
                    />
                    <input
                      type="password"
                      placeholder="Contraseña"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      style={{ padding: '10px', borderRadius: '10px', border: '1px solid #e0d6f5', fontSize: '14px' }}
                    />
                  </>
                )}
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <button onClick={() => setShowModal(false)} style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    border: '1px solid #e0d6f5', background: 'white',
                    color: '#6b4fa0', cursor: 'pointer', fontSize: '14px'
                  }}>Cancelar</button>
                  <button onClick={handleSave} style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    background: '#6b4fa0', color: 'white',
                    border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600'
                  }}>Guardar</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}