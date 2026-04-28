// src/pages/History.jsx — FILE BARU
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../hooks/useAuth'
import { BottomNav } from './Home'

export default function History() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    supabase
      .from('tracking_history')
      .select('*')
      .eq('user_id', user.id)
      .order('tracked_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error) setItems(data || [])
        setLoading(false)
      })
  }, [user])

  const handleDelete = async (id) => {
    if (!confirm('Hapus riwayat ini?')) return
    await supabase.from('tracking_history').delete().eq('id', id)
    setItems(items.filter(i => i.id !== id))
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#f5f7fa',
      fontFamily: "'Poppins', sans-serif", paddingBottom: 80,
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1976D2, #1565C0)',
        padding: '40px 20px 24px', color: '#fff',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
      }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Riwayat Pelacakan</div>
        <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>
          Semua paket yang pernah Anda lacak
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Memuat...</div>
        ) : items.length === 0 ? (
          <div style={{
            background: '#fff', borderRadius: 16, padding: 40,
            textAlign: 'center', color: '#999',
          }}>
            Belum ada riwayat pelacakan.
          </div>
        ) : items.map(item => (
          <div key={item.id} style={{
            background: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
            display: 'flex', alignItems: 'center', gap: 12,
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}>
            <div onClick={() => navigate('/tracking', { state: { tracking: item } })}
              style={{ flex: 1, cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{
                  background: '#e31e24', color: '#fff', borderRadius: 4,
                  padding: '2px 8px', fontSize: 11, fontWeight: 700,
                }}>{item.courier_name}</span>
                <span style={{
                  fontSize: 11, color: '#1976D2', fontWeight: 600,
                  background: '#EBF3FF', padding: '2px 8px', borderRadius: 4,
                }}>{item.status}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#222' }}>{item.resi}</div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 2 }}>
                {new Date(item.tracked_at).toLocaleString('id-ID')}
              </div>
            </div>
            <button onClick={() => handleDelete(item.id)} style={{
              background: 'none', border: 'none', color: '#c0392b',
              cursor: 'pointer', fontSize: 18, padding: 8,
            }}>🗑️</button>
          </div>
        ))}
      </div>

      <BottomNav active="history" />
    </div>
  )
}
