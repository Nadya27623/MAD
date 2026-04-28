// src/pages/Home.jsx — REPLACE FILE LAMA ANDA
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../hooks/useAuth'
import "./Home.css";

const couriers = [
  { id: 'jne',      name: 'JNE',          text: 'JNE',      color: '#e31e24', bg: '#fff0f0' },
  { id: 'jnt',      name: 'J&T Express',  text: 'J&T',      color: '#e31e24', bg: '#fff0f0' },
  { id: 'sicepat',  name: 'SiCepat',      text: 'SiCepat',  color: '#e31e24', bg: '#fff0f0' },
  { id: 'ninja',    name: 'Ninja Xpress', text: 'NINJA',    color: '#c0392b', bg: '#fff0f0' },
  { id: 'anteraja', name: 'Anteraja',     text: 'Anteraja', color: '#e67e22', bg: '#fff8f0' },
  { id: 'wahana',   name: 'Wahana',       text: 'Wahana',   color: '#2980b9', bg: '#f0f6ff' },
]

const CourierBadge = ({ courier }) => (
  <div style={{
    background: courier.color, color: '#fff', borderRadius: 6,
    padding: '4px 10px', fontWeight: 700, fontSize: 12, letterSpacing: 0.3,
  }}>
    {courier.text}
  </div>
)

export default function Home() {
  const navigate = useNavigate()
  const { user, displayName } = useAuth()

  const [selectedCourier, setSelectedCourier] = useState(null)
  const [resi, setResi] = useState('')
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(false)

  // Ambil 3 riwayat terakhir untuk preview di Home
  useEffect(() => {
    if (!user) return
    supabase
      .from('tracking_history')
      .select('*')
      .eq('user_id', user.id)
      .order('tracked_at', { ascending: false })
      .limit(3)
      .then(({ data }) => setRecent(data || []))
  }, [user])

  // Kalau user pilih kurir dari grid → langsung loncat ke /tracking dgn kurir terpilih
  const handlePickCourier = (courier) => {
    setSelectedCourier(courier)
    navigate('/tracking', { state: { courier } })
  }

  const handleLacak = async () => {
    if (!selectedCourier || !resi.trim()) {
      return alert('Pilih kurir dan masukkan nomor resi terlebih dahulu')
    }
    if (!user) return alert('Anda harus login dulu')

    setLoading(true)
    // Simpan ke database
    const { data, error } = await supabase
      .from('tracking_history')
      .insert({
        user_id: user.id,
        courier_id: selectedCourier.id,
        courier_name: selectedCourier.name,
        resi: resi.trim(),
        status: 'pending',
      })
      .select()
      .single()
    setLoading(false)

    if (error) return alert('Gagal menyimpan: ' + error.message)

    // Pindah ke halaman tracking dgn data resi baru
    navigate('/tracking', { state: { tracking: data } })
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#f5f7fa',
      fontFamily: "'Poppins', sans-serif", paddingBottom: 80,
    }}>
      {/* HEADER BIRU */}
      <div style={{
        background: 'linear-gradient(135deg, #1976D2 0%, #1565C0 100%)',
        padding: '40px 20px 30px', color: '#fff',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 14, opacity: 0.9 }}>Halo,</div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>
            {displayName} 👋
          </div>
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
        }}>📍</div>
      </div>

      {/* PILIH KURIR */}
      <div style={{ background: '#fff', margin: '16px', borderRadius: 16, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, color: '#222' }}>
          Pilih Jasa Pengiriman
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {couriers.map(c => (
            <button
              key={c.id}
              onClick={() => handlePickCourier(c)}
              style={{
                background: selectedCourier?.id === c.id ? '#EBF3FF' : '#FAFAFA',
                border: selectedCourier?.id === c.id ? '2px solid #1976D2' : '2px solid #F0F0F0',
                borderRadius: 12, padding: '14px 6px', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                fontFamily: 'inherit', transition: 'all 0.2s',
              }}
            >
              <CourierBadge courier={c} />
              <span style={{ fontSize: 12, color: '#444' }}>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* INPUT RESI (kalau ada kurir terpilih) */}
      {selectedCourier && (
        <div style={{ background: '#fff', margin: '0 16px 16px', borderRadius: 16, padding: 16 }}>
          <div style={{ marginBottom: 10 }}>
            <CourierBadge courier={selectedCourier} />
          </div>
          <input
            value={resi}
            onChange={e => setResi(e.target.value)}
            placeholder="Masukkan Nomor Resi Paket Anda"
            style={{
              width: '100%', padding: '12px 14px',
              border: '1.5px solid #E0E0E0', borderRadius: 10,
              fontSize: 14, color: '#333', outline: 'none',
              boxSizing: 'border-box', fontFamily: 'inherit', marginBottom: 12,
            }}
          />
          <button
            onClick={handleLacak}
            disabled={loading}
            style={{
              width: '100%', padding: 14,
              background: 'linear-gradient(135deg, #1976D2, #1565C0)',
              color: '#fff', border: 'none', borderRadius: 12,
              fontSize: 15, fontWeight: 700, cursor: 'pointer',
              fontFamily: 'inherit', opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Menyimpan...' : 'Lacak Sekarang'}
          </button>
          <div style={{ fontSize: 12, color: '#999', textAlign: 'center', marginTop: 8 }}>
            Pastikan nomor resi sudah benar sesuai kurir yang dipilih.
          </div>
        </div>
      )}

      {/* RIWAYAT (preview 3 terakhir) */}
      <div style={{ background: '#fff', margin: '0 16px 16px', borderRadius: 16, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: '#222' }}>Riwayat Pelacakan</div>
          {recent.length > 0 && (
            <button onClick={() => navigate('/history')} style={{
              background: 'none', border: 'none', color: '#1976D2',
              fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
            }}>Lihat Semua →</button>
          )}
        </div>
        {recent.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>
            Riwayat Anda akan muncul di sini<br />setelah Anda melacak paket.
          </div>
        ) : (
          recent.map(r => {
            const c = couriers.find(x => x.id === r.courier_id) || { color: '#666', text: r.courier_name }
            return (
              <div key={r.id} onClick={() => navigate('/tracking', { state: { tracking: r } })}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 0', borderBottom: '1px solid #f0f0f0', cursor: 'pointer',
                }}>
                <CourierBadge courier={c} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#222' }}>{r.resi}</div>
                  <div style={{ fontSize: 11, color: '#999' }}>
                    {new Date(r.tracked_at).toLocaleString('id-ID')}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: '#1976D2', fontWeight: 600 }}>
                  {r.status}
                </div>
              </div>
            )
          })
        )}
      </div>

      <BottomNav active="home" />
    </div>
  )
}

// ============== BOTTOM NAV REUSABLE ==============
export function BottomNav({ active }) {
  const navigate = useNavigate()
  const tabs = [
    { id: 'home',    label: 'Home',    path: '/home',    icon: '🏠' },
    { id: 'history', label: 'History', path: '/history', icon: '🕒' },
    { id: 'profil',  label: 'Profil',  path: '/profil',  icon: '👤' },
  ]
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#fff', borderTop: '1px solid #eee',
      display: 'flex', justifyContent: 'space-around',
      padding: '10px 0', zIndex: 100,
    }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => navigate(t.path)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '4px 20px', fontFamily: 'inherit',
            color: active === t.id ? '#1565C0' : '#BDBDBD',
          }}>
          <span style={{ fontSize: 20 }}>{t.icon}</span>
          <span style={{ fontSize: 11, fontWeight: 600 }}>{t.label}</span>
        </button>
      ))}
    </div>
  )
}
