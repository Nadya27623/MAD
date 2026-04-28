import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState(null) // null | 'login' | 'register'
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) {
      alert(error.message)
    } else {
      alert('Register berhasil, silakan login')
      setMode('login')
    }
  }

  const handleLogin = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return alert('Login gagal: ' + error.message)
    navigate('/home')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #1565C0 0%, #1976D2 45%, #42A5F5 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      padding: '32px 16px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Background decorative circles */}
      <div style={{
        position: 'absolute', top: -70, right: -70,
        width: 240, height: 240, borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -60, left: -60,
        width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(255,255,255,0.07)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '35%', left: -40,
        width: 130, height: 130, borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
        pointerEvents: 'none',
      }} />

      {/* LOGO / APP NAME */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        marginBottom: 28, zIndex: 1,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#1565C0">
            <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5 1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm13 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
          </svg>
        </div>
        <span style={{ color: 'white', fontSize: 24, fontWeight: 800, letterSpacing: 0.5 }}>
          MultiTrack
        </span>
      </div>

      {/* ILLUSTRATION AREA */}
      <div style={{
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: 380,
      }}>
        {/* Welcome text */}
        <h1 style={{
          fontSize: 26,
          fontWeight: 800,
          color: 'white',
          textAlign: 'center',
          margin: '8px 0 8px',
          lineHeight: 1.25,
          letterSpacing: 0.2,
        }}>
          Selamat Datang<br />di MultiTrack
        </h1>
        <p style={{
          fontSize: 14,
          color: 'rgba(255,255,255,0.75)',
          fontWeight: 500,
          textAlign: 'center',
          margin: '0 0 32px',
        }}>
          Satu Platform, Semua Pelacakan
        </p>

        {/* BUTTONS / FORM */}
        {mode === null ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', alignItems: 'center' }}>
            <button
              onClick={() => setMode('login')}
              style={{
                width: '100%',
                maxWidth: 340,
                padding: '15px',
                background: 'white',
                color: '#1565C0',
                border: 'none',
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: 0.3,
                boxShadow: '0 6px 24px rgba(0,0,0,0.15)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.2)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.15)'
              }}
            >
              Login
            </button>

            <button
              onClick={() => setMode('register')}
              style={{
                width: '100%',
                maxWidth: 340,
                padding: '14px',
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.5)',
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: 0.3,
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            >
              Sign In / Daftar
            </button>

            <p style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 12, margin: '8px 0 0',
              textAlign: 'center',
            }}>
              Lacak semua paketmu di satu tempat 📦
            </p>
          </div>
        ) : (
          /* LOGIN / REGISTER FORM */
          <div style={{ width: '100%', maxWidth: 340 }}>
            {/* Form card */}
            <div style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              borderRadius: 24,
              padding: '24px 20px',
              border: '1px solid rgba(255,255,255,0.25)',
            }}>
              <h3 style={{
                fontSize: 17, fontWeight: 700, color: 'white',
                margin: '0 0 18px', textAlign: 'center',
              }}>
                {mode === 'login' ? 'Masuk ke Akun' : 'Buat Akun Baru'}
              </h3>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
                onBlur={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ ...inputStyle, marginBottom: 16 }}
                onFocus={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
                onBlur={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
              />

              <button
                onClick={mode === 'login' ? handleLogin : handleRegister}
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: loading ? 'rgba(255,255,255,0.5)' : 'white',
                  color: '#1565C0',
                  border: 'none',
                  borderRadius: 50,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit',
                  letterSpacing: 0.3,
                  marginBottom: 12,
                  boxShadow: loading ? 'none' : '0 4px 16px rgba(0,0,0,0.15)',
                  transition: 'all 0.2s ease',
                }}
              >
                {loading ? 'Memproses...' : mode === 'login' ? 'Login' : 'Daftar'}
              </button>

              <button
                onClick={() => { setMode(null); setEmail(''); setPassword('') }}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: 'transparent',
                  color: 'rgba(255,255,255,0.7)',
                  border: 'none',
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                ← Kembali
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom tagline */}
      <p style={{
        color: 'rgba(255,255,255,0.4)',
        fontSize: 12, marginTop: 32, zIndex: 1,
        textAlign: 'center',
      }}>
        © 2025 MultiTrack · All rights reserved
      </p>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.6); }
        button:focus, input:focus { outline: none; }
      `}</style>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  border: '1.5px solid rgba(255,255,255,0.3)',
  borderRadius: 14,
  fontSize: 14,
  color: 'white',
  fontFamily: "'Poppins', sans-serif",
  background: 'rgba(255,255,255,0.15)',
  transition: 'background 0.2s',
  display: 'block',
  marginBottom: 12,
}