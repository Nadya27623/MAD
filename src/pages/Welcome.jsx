import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #1565C0 0%, #1976D2 55%, #42A5F5 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      position: 'relative',
      overflow: 'hidden',
      maxWidth: 430,
      margin: '0 auto',
      boxShadow: '0 0 40px rgba(0,0,0,0.15)',
    }}>

      {/* Background decorative circles */}
      <div style={{
        position: 'absolute', top: -80, right: -80,
        width: 260, height: 260, borderRadius: '50%',
        background: 'rgba(255,255,255,0.07)',
      }} />
      <div style={{
        position: 'absolute', bottom: -100, left: -100,
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
      }} />
      <div style={{
        position: 'absolute', top: '40%', left: -50,
        width: 140, height: 140, borderRadius: '50%',
        background: 'rgba(255,255,255,0.04)',
      }} />
      <div style={{
        position: 'absolute', top: '15%', right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
      }} />

      {/* Floating package decorations */}
      <div style={{
        position: 'absolute', top: '12%', left: '8%',
        animation: 'floatA 3.5s ease-in-out infinite',
      }}>
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
          <rect x="4" y="16" width="40" height="28" rx="4" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
          <path d="M4 24h40" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
          <path d="M24 16v28" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
          <rect x="12" y="8" width="24" height="10" rx="3" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
        </svg>
      </div>
      <div style={{
        position: 'absolute', top: '10%', right: '10%',
        animation: 'floatB 4s ease-in-out infinite',
      }}>
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
          <circle cx="14" cy="10" r="6" fill="rgba(255,87,34,0.7)" stroke="white" strokeWidth="1.5"/>
          <path d="M14 16 L14 36" stroke="rgba(255,87,34,0.5)" strokeWidth="2" strokeDasharray="3,3"/>
        </svg>
      </div>
      <div style={{
        position: 'absolute', bottom: '22%', right: '6%',
        animation: 'floatA 4.5s ease-in-out infinite 1s',
      }}>
        <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
          <rect x="4" y="16" width="40" height="28" rx="4" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
          <path d="M4 24h40M24 16v28" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
          <rect x="12" y="8" width="24" height="10" rx="3" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
        </svg>
      </div>

      {/* MAIN CONTENT */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 1,
        width: '100%',
        padding: '0 32px',
      }}>

        {/* LOGO */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 36,
          animation: 'fadeDown 0.6s ease',
        }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#1565C0">
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5 1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm13 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
            </svg>
          </div>
          <span style={{
            color: 'white',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 0.5,
          }}>
            MultiTrack
          </span>
        </div>

        {/* ILLUSTRATION */}
        <div style={{
          width: 220, height: 220,
          background: 'rgba(255,255,255,0.13)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 36,
          boxShadow: '0 0 0 20px rgba(255,255,255,0.05), 0 0 0 40px rgba(255,255,255,0.03)',
          animation: 'fadeUp 0.7s ease 0.1s both',
        }}>
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
            <ellipse cx="100" cy="118" rx="18" ry="8" fill="rgba(255,255,255,0.1)"/>
            <ellipse cx="50" cy="118" rx="14" ry="6" fill="rgba(255,255,255,0.1)"/>
            <circle cx="50" cy="115" r="16" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="2.5"/>
            <circle cx="50" cy="115" r="7" fill="rgba(21,101,192,0.5)" stroke="white" strokeWidth="2"/>
            <circle cx="105" cy="115" r="16" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="2.5"/>
            <circle cx="105" cy="115" r="7" fill="rgba(21,101,192,0.5)" stroke="white" strokeWidth="2"/>
            <path d="M60 100 Q70 88 88 86 L108 88 L112 100 Z" fill="rgba(255,255,255,0.25)" stroke="white" strokeWidth="1.5"/>
            <path d="M60 100 L50 104" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M112 100 L105 104" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <rect x="76" y="82" width="30" height="8" rx="4" fill="white" opacity="0.4"/>
            <path d="M108 88 L116 82" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M113 80 L118 84" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <ellipse cx="84" cy="80" rx="13" ry="15" fill="white" opacity="0.9"/>
            <circle cx="84" cy="56" r="13" fill="white" opacity="0.9"/>
            <path d="M72 52 Q74 40 84 38 Q94 40 96 52 Q96 48 84 46 Q72 48 72 52Z" fill="#1565C0" opacity="0.85"/>
            <rect x="72" y="52" width="24" height="5" rx="2.5" fill="#1976D2" opacity="0.85"/>
            <rect x="75" y="54" width="18" height="6" rx="3" fill="rgba(255,255,255,0.3)"/>
            <path d="M96 75 L112 82" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.85"/>
            <rect x="62" y="72" width="22" height="18" rx="4" fill="white" opacity="0.3" stroke="white" strokeWidth="1.5"/>
            <path d="M62 81 h22M73 72 v18" stroke="white" strokeWidth="1" opacity="0.5"/>
            <path d="M130 28 Q130 18 140 18 Q150 18 150 28 Q150 36 140 44 Q130 36 130 28Z" fill="rgba(255,87,34,0.8)" stroke="white" strokeWidth="1.5"/>
            <circle cx="140" cy="28" r="5" fill="white" opacity="0.9"/>
            <path d="M22 98 L40 98" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
            <path d="M18 106 L36 106" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
            <path d="M24 114 L38 114" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.25"/>
          </svg>
        </div>

        {/* TEXT */}
        <div style={{
          textAlign: 'center',
          marginBottom: 44,
          animation: 'fadeUp 0.7s ease 0.2s both',
        }}>
          <h1 style={{
            color: 'white',
            fontSize: 26,
            fontWeight: 800,
            margin: '0 0 10px',
            lineHeight: 1.25,
            letterSpacing: 0.3,
          }}>
            Selamat Datang<br />di MultiTrack
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 14,
            margin: 0,
            fontWeight: 500,
          }}>
            Satu Platform, Semua Pelacakan
          </p>
        </div>

        {/* BUTTON - Arrow */}
        <div style={{ animation: 'fadeUp 0.7s ease 0.3s both' }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              width: 60, height: 60,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              border: '1.5px solid rgba(255,255,255,0.5)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.28)'
              e.currentTarget.style.transform = 'scale(1.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
              e.currentTarget.style.transform = 'scale(1)'
            }}
            onMouseDown={e => e.currentTarget.style.transform = 'scale(0.94)'}
            onMouseUp={e => e.currentTarget.style.transform = 'scale(1.08)'}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Footer */}
        <p style={{
          color: 'rgba(255,255,255,0.45)',
          fontSize: 12,
          marginTop: 36,
          textAlign: 'center',
        }}>
          © 2025 MultiTrack · All rights reserved
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        button:focus { outline: none; }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}