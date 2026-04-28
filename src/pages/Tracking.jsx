// src/pages/Tracking.jsx — REPLACE / FILE BARU
// Halaman ini menampilkan detail pelacakan resi.
// Dipanggil dari Home (lewat tombol Lacak) atau dari History (klik item).
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../hooks/useAuth'

export default function Tracking() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  // Data dari state navigasi (Home → Tracking, atau History → Tracking)
  const initialTracking = location.state?.tracking || null
  const initialCourier = location.state?.courier || null

  const [tracking, setTracking] = useState(initialTracking)
  const [resi, setResi] = useState(initialTracking?.resi || '')
  const [courier] = useState(initialCourier || (initialTracking ? {
    id: initialTracking.courier_id,
    name: initialTracking.courier_name,
  } : null))
  const [loading, setLoading] = useState(false)
  const [steps, setSteps] = useState([])

  // Kalau ada tracking, simulasikan timeline status
  useEffect(() => {
    if (!tracking) return
    // Untuk demo: status timeline mock. Ganti dengan call API kurir asli kalau sudah ada.
    setSteps([
      { time: tracking.tracked_at, label: 'Paket diterima', desc: 'Paket telah masuk ke sistem kurir', done: true },
      { time: tracking.tracked_at, label: 'Sedang diproses', desc: 'Paket sedang disortir di gudang asal', done: true },
      { time: null, label: 'Dalam pengiriman', desc: 'Paket sedang menuju lokasi tujuan', done: false },
      { time: null, label: 'Terkirim', desc: 'Paket diterima oleh penerima', done: false },
    ])
  }, [tracking])

  const handleSubmit = async () => {
    if (!resi.trim() || !courier) return alert('Masukkan nomor resi')
    if (!user) return alert('Anda harus login')

    setLoading(true)
    const { data, error } = await supabase
      .from('tracking_history')
      .insert({
        user_id: user.id,
        courier_id: courier.id,
        courier_name: courier.name,
        resi: resi.trim(),
        status: 'on_delivery',
      })
      .select()
      .single()
    setLoading(false)

    if (error) return alert('Gagal: ' + error.message)
    setTracking(data)
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#f5f7fa',
      fontFamily: "'Poppins', sans-serif",
    }}>
      {/* HEADER */}
      <div style={{
        background: 'linear-gradient(135deg, #1976D2, #1565C0)',
        padding: '40px 20px 24px', color: '#fff',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => navigate(-1)} style={{
          background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff',
          width: 36, height: 36, borderRadius: 10, cursor: 'pointer', fontSize: 18,
        }}>←</button>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Lacak Paket</div>
          <div style={{ fontSize: 12, opacity: 0.9 }}>{courier?.name || 'Pilih kurir dulu'}</div>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* INPUT RESI (kalau belum ada tracking) */}
        {!tracking && (
          <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: '#666', marginBottom: 8 }}>Nomor Resi</div>
            <input
              value={resi} onChange={e => setResi(e.target.value)}
              placeholder="Masukkan nomor resi"
              style={{
                width: '100%', padding: '12px 14px',
                border: '1.5px solid #E0E0E0', borderRadius: 10,
                fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box',
                marginBottom: 12,
              }}
            />
            <button onClick={handleSubmit} disabled={loading} style={{
              width: '100%', padding: 13,
              background: 'linear-gradient(135deg, #1976D2, #1565C0)',
              color: '#fff', border: 'none', borderRadius: 12,
              fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              {loading ? 'Memproses...' : 'Lacak Sekarang'}
            </button>
          </div>
        )}

        {/* DETAIL TRACKING */}
        {tracking && (
          <>
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{
                  background: '#e31e24', color: '#fff', borderRadius: 6,
                  padding: '4px 10px', fontWeight: 700, fontSize: 12,
                }}>{tracking.courier_name}</span>
                <span style={{
                  fontSize: 11, color: '#1976D2', fontWeight: 700,
                  background: '#EBF3FF', padding: '4px 10px', borderRadius: 6,
                }}>{tracking.status}</span>
              </div>
              <div style={{ fontSize: 12, color: '#666' }}>Nomor Resi</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#222', letterSpacing: 0.5 }}>
                {tracking.resi}
              </div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 4 }}>
                Dilacak: {new Date(tracking.tracked_at).toLocaleString('id-ID')}
              </div>
            </div>

            {/* TIMELINE */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 20 }}>
              <div style={{ fontWeight: 700, marginBottom: 16, color: '#222' }}>Status Pengiriman</div>
              {steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: step.done ? '#1976D2' : '#E0E0E0',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: 12, fontWeight: 700,
                    }}>{step.done ? '✓' : i + 1}</div>
                    {i < steps.length - 1 && (
                      <div style={{
                        width: 2, flex: 1, minHeight: 30,
                        background: step.done ? '#1976D2' : '#E0E0E0', marginTop: 4,
                      }} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: step.done ? '#222' : '#999' }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 12, color: '#999', marginTop: 2 }}>{step.desc}</div>
                    {step.time && (
                      <div style={{ fontSize: 11, color: '#bbb', marginTop: 2 }}>
                        {new Date(step.time).toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => navigate('/history')} style={{
              width: '100%', padding: 13, marginTop: 16,
              background: '#fff', color: '#1976D2',
              border: '1.5px solid #1976D2', borderRadius: 12,
              fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              Lihat Riwayat Lengkap →
            </button>
          </>
        )}
      </div>
    </div>
  )
}
