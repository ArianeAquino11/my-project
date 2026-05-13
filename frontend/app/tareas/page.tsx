'use client'

import { useEffect, useState } from 'react'
import api from '../services/api'
import ProtectedRoute from '../components/ProtectedRoute'

type Task = {
  id: number
  title: string
  done: number
  priority: 'alta' | 'media' | 'baja'
}

const priorityColors: Record<string, { bg: string; color: string }> = {
  alta:  { bg: '#fff0f0', color: '#e05252' },
  media: { bg: '#fff8e6', color: '#d4900a' },
  baja:  { bg: '#f0faf0', color: '#3a9a3a' },
}

export default function Tareas() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('media')
  const [filter, setFilter] = useState<'todas' | 'pendientes' | 'completadas'>('todas')

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks')
      setTasks(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const handleCreate = async () => {
    if (!title.trim()) return
    try {
      await api.post('/tasks', { title, priority })
      setTitle('')
      setPriority('media')
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const handleToggle = async (id: number) => {
    try {
      await api.patch(`/tasks/${id}/toggle`)
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`)
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pendientes') return task.done === 0
    if (filter === 'completadas') return task.done === 1
    return true
  })

  const completadas = tasks.filter(t => t.done === 1).length
  const pendientes = tasks.filter(t => t.done === 0).length

  return (
    <ProtectedRoute>
      <div>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#3d2a6e', margin: 0 }}>Tareas ✅</h1>
          <p style={{ color: '#9b7fc7', margin: '4px 0 0' }}>
            {pendientes} pendientes · {completadas} completadas
          </p>
        </div>

        <div style={{
          background: 'white', borderRadius: '16px', padding: '1.25rem',
          border: '1px solid #e0d6f5', marginBottom: '1.5rem',
          display: 'flex', gap: '12px', alignItems: 'center'
        }}>
          <input
            placeholder="Nueva tarea..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: '10px',
              border: '1px solid #e0d6f5', fontSize: '14px', outline: 'none'
            }}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              padding: '10px 14px', borderRadius: '10px',
              border: '1px solid #e0d6f5', fontSize: '14px',
              color: '#6b4fa0', outline: 'none', cursor: 'pointer'
            }}
          >
            <option value="alta">🔴 Alta</option>
            <option value="media">🟡 Media</option>
            <option value="baja">🟢 Baja</option>
          </select>
          <button onClick={handleCreate} style={{
            padding: '10px 20px', borderRadius: '10px',
            background: '#6b4fa0', color: 'white',
            border: 'none', fontSize: '14px',
            fontWeight: '600', cursor: 'pointer'
          }}>
            + Agregar
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem' }}>
          {(['todas', 'pendientes', 'completadas'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '6px 16px', borderRadius: '20px', fontSize: '13px',
              cursor: 'pointer', border: '1px solid #e0d6f5',
              background: filter === f ? '#6b4fa0' : 'white',
              color: filter === f ? 'white' : '#6b4fa0',
              fontWeight: filter === f ? '600' : '400',
              textTransform: 'capitalize'
            }}>
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ color: '#9b7fc7' }}>Cargando...</p>
        ) : filteredTasks.length === 0 ? (
          <div style={{
            background: 'white', borderRadius: '16px', padding: '3rem',
            border: '1px solid #e0d6f5', textAlign: 'center', color: '#9b7fc7'
          }}>
            No hay tareas {filter !== 'todas' ? filter : ''}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredTasks.map((task) => {
              const p = priorityColors[task.priority] || priorityColors.media
              return (
                <div key={task.id} style={{
                  background: 'white', borderRadius: '14px',
                  padding: '1rem 1.25rem', border: '1px solid #e0d6f5',
                  display: 'flex', alignItems: 'center', gap: '12px',
                  opacity: task.done === 1 ? 0.6 : 1,
                }}>
                  <div onClick={() => handleToggle(task.id)} style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    border: task.done === 1 ? 'none' : '2px solid #c9b8e8',
                    background: task.done === 1 ? '#6b4fa0' : 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', flexShrink: 0, fontSize: '12px', color: 'white'
                  }}>
                    {task.done === 1 && '✓'}
                  </div>
                  <span style={{
                    flex: 1, fontSize: '14px', color: '#3d2a6e',
                    textDecoration: task.done === 1 ? 'line-through' : 'none'
                  }}>
                    {task.title}
                  </span>
                  <span style={{
                    fontSize: '12px', fontWeight: '600',
                    background: p.bg, color: p.color,
                    padding: '3px 10px', borderRadius: '20px'
                  }}>
                    {task.priority}
                  </span>
                  <button onClick={() => handleDelete(task.id)} style={{
                    background: 'none', border: 'none',
                    color: '#ccc', cursor: 'pointer', fontSize: '16px'
                  }}>
                    ✕
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}