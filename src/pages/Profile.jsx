// src/pages/Profil.jsx — FILE BARU
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../hooks/useAuth'
import { BottomNav } from './Home'

export default function Profil() {
  const { user, profile, displayName, signOut } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (profile?.full_name) setFullName(profile.full_name)
    else if (displayName) setFullName(displayName)
  }, [profile, displayName])

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: fullName.trim(),
        email: user.email,
        updated_at: new Date().toISOString(),
      })
    setSaving(false)
    if (error) return alert('Gagal menyimpan: ' + error.message)
    alert('Profil berhasil diperbarui')
    // reload supaya useAuth refetch profile
    window.location.reload()
  }

  const handleLogout = async () => {
    if (!confirm('Yakin ingin keluar?')) return
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#f5f7fa',
      fontFamily: "'Poppins', sans-serif", paddingBottom: 80,
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1976D2, #1565C0)',
        padding: '50px 20px 70px', color: '#fff', textAlign: 'center',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
      }}>
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: 'rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 38, margin: '0 auto 12px',
          border: '3px solid rgba(255,255,255,0.4)',
        }}>👤</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{displayName}</div>
        <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>{user?.email}</div>
      </div>

      <div style={{ padding: 16, marginTop: -40 }}>
        <div style={{
          background: '#fff', borderRadius: 16, padding: 20,
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontWeight: 700, marginBottom: 14, color: '#222' }}>Edit Profil</div>

          <label style={{ fontSize: 12, color: '#666', fontWeight: 600 }}>Nama Lengkap</label>
          <input
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Masukkan nama lengkap"
            style={{
              width: '100%', padding: '12px 14px', marginTop: 6, marginBottom: 14,
              border: '1.5px solid #E0E0E0', borderRadius: 10,
              fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box',
            }}
          />

          <label style={{ fontSize: 12, color: '#666', fontWeight: 600 }}>Email</label>
          <input
            value={user?.email || ''} disabled
            style={{
              width: '100%', padding: '12px 14px', marginTop: 6, marginBottom: 18,
              border: '1.5px solid #E0E0E0', borderRadius: 10,
              fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box',
              background: '#f5f5f5', color: '#999',
            }}
          />

          <button onClick={handleSave} disabled={saving} style={{
            width: '100%', padding: 13,
            background: 'linear-gradient(135deg, #1976D2, #1565C0)',
            color: '#fff', border: 'none', borderRadius: 12,
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
            fontFamily: 'inherit', marginBottom: 10,
          }}>
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>

          <button onClick={handleLogout} style={{
            width: '100%', padding: 13, background: '#fff',
            color: '#c0392b', border: '1.5px solid #c0392b',
            borderRadius: 12, fontSize: 14, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>
            Keluar (Logout)
          </button>
        </div>
      </div>

      <BottomNav active="profil" />
    </div>
  )
}
