import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

const STATUS_OPTIONS = ['Pending', 'Diproses', 'Dikirim', 'Terkirim', 'Gagal']

const STATUS_COLOR = {
  Pending:   { bg: '#FFF3CD', color: '#856404' },
  Diproses:  { bg: '#CCE5FF', color: '#004085' },
  Dikirim:   { bg: '#D4EDDA', color: '#155724' },
  Terkirim:  { bg: '#D1ECF1', color: '#0C5460' },
  Gagal:     { bg: '#F8D7DA', color: '#721C24' },
}

export default function Admin() {
  const [data, setData] = useState([])
  const [tracking, setTracking] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)
  const [editId, setEditId] = useState(null)
  const [editStatus, setEditStatus] = useState('')

  const getData = async () => {
    const { data } = await supabase.from('deliveries').select('*').order('id', { ascending: false })
    setData(data || [])
  }

  useEffect(() => { getData() }, [])

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const add = async () => {
    if (!tracking.trim() || !status) return showToast('Isi nomor resi dan status!', 'error')
    setLoading(true)
    await supabase.from('deliveries').insert([{ tracking_number: tracking.trim(), status }])
    setTracking('')
    setStatus('')
    await getData()
    setLoading(false)
    showToast('Data resi berhasil ditambahkan!')
  }

  const remove = async (id) => {
    await supabase.from('deliveries').delete().eq('id', id)
    await getData()
    showToast('Data dihapus.', 'error')
  }

  const saveEdit = async (id) => {
    await supabase.from('deliveries').update({ status: editStatus }).eq('id', id)
    setEditId(null)
    await getData()
    showToast('Status berhasil diperbarui!')
  }

  const filtered = data.filter(d =>
    d.tracking_number?.toLowerCase().includes(search.toLowerCase()) ||
    d.status?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>📦</span>
          <span style={styles.logoText}>MultiTrack</span>
        </div>
        <nav style={styles.nav}>
          {[
            { icon: '🏠', label: 'Dashboard' },
            { icon: '📋', label: 'Data Resi', active: true },
            { icon: '🚚', label: 'Pengiriman' },
            { icon: '👥', label: 'Pengguna' },
            { icon: '⚙️', label: 'Pengaturan' },
          ].map(item => (
            <div key={item.label} style={{ ...styles.navItem, ...(item.active ? styles.navItemActive : {}) }}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={styles.sidebarFooter}>
          <div style={styles.adminAvatar}>A</div>
          <div>
            <div style={styles.adminName}>Administrator</div>
            <div style={styles.adminRole}>Super Admin</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>Manajemen Resi</h1>
            <p style={styles.pageSubtitle}>Kelola data pengiriman dan status resi</p>
          </div>
          <div style={styles.headerRight}>
            <span style={styles.badge}>{data.length} Total Resi</span>
          </div>
        </header>

        {/* Stats */}
        <div style={styles.statsRow}>
          {[
            { label: 'Total Resi', value: data.length, icon: '📦', color: '#1565C0' },
            { label: 'Dikirim', value: data.filter(d => d.status === 'Dikirim').length, icon: '🚚', color: '#2E7D32' },
            { label: 'Terkirim', value: data.filter(d => d.status === 'Terkirim').length, icon: '✅', color: '#00838F' },
            { label: 'Gagal', value: data.filter(d => d.status === 'Gagal').length, icon: '❌', color: '#C62828' },
          ].map(s => (
            <div key={s.label} style={styles.statCard}>
              <div style={{ ...styles.statIcon, background: s.color + '18' }}>{s.icon}</div>
              <div>
                <div style={{ ...styles.statValue, color: s.color }}>{s.value}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form tambah */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>➕ Tambah Data Resi</h2>
          <div style={styles.formRow}>
            <input
              style={styles.input}
              value={tracking}
              onChange={e => setTracking(e.target.value)}
              placeholder="Nomor Resi (contoh: JNE123456789)"
              onKeyDown={e => e.key === 'Enter' && add()}
            />
            <select
              style={styles.select}
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="">-- Pilih Status --</option>
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
              style={{ ...styles.btnPrimary, opacity: loading ? 0.7 : 1 }}
              onClick={add}
              disabled={loading}
            >
              {loading ? 'Menyimpan...' : '+ Tambah'}
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={styles.card}>
          <div style={styles.tableHeader}>
            <h2 style={styles.cardTitle}>📋 Daftar Resi</h2>
            <input
              style={{ ...styles.input, maxWidth: 240, margin: 0 }}
              placeholder="🔍 Cari resi atau status..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {['#', 'Nomor Resi', 'Status', 'Aksi'].map(h => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={styles.empty}>
                      <div>📭</div>
                      <div>Belum ada data resi</div>
                    </td>
                  </tr>
                ) : filtered.map((d, i) => (
                  <tr key={d.id} style={styles.tr}>
                    <td style={styles.td}>{i + 1}</td>
                    <td style={{ ...styles.td, fontWeight: 600, fontFamily: 'monospace', letterSpacing: 1 }}>
                      {d.tracking_number}
                    </td>
                    <td style={styles.td}>
                      {editId === d.id ? (
                        <select
                          style={{ ...styles.select, margin: 0, padding: '4px 8px', fontSize: 13 }}
                          value={editStatus}
                          onChange={e => setEditStatus(e.target.value)}
                        >
                          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      ) : (
                        <span style={{
                          ...styles.statusBadge,
                          background: STATUS_COLOR[d.status]?.bg || '#eee',
                          color: STATUS_COLOR[d.status]?.color || '#333',
                        }}>
                          {d.status}
                        </span>
                      )}
                    </td>
                    <td style={styles.td}>
                      {editId === d.id ? (
                        <div style={styles.actionRow}>
                          <button style={styles.btnSave} onClick={() => saveEdit(d.id)}>💾 Simpan</button>
                          <button style={styles.btnCancel} onClick={() => setEditId(null)}>Batal</button>
                        </div>
                      ) : (
                        <div style={styles.actionRow}>
                          <button style={styles.btnEdit} onClick={() => { setEditId(d.id); setEditStatus(d.status) }}>✏️ Edit</button>
                          <button style={styles.btnDelete} onClick={() => remove(d.id)}>🗑️ Hapus</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div style={{
          ...styles.toast,
          background: toast.type === 'error' ? '#C62828' : '#1565C0',
        }}>
          {toast.type === 'error' ? '❌' : '✅'} {toast.msg}
        </div>
      )}
    </div>
  )
}

const styles = {
  root: {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    background: '#F0F4FF',
    color: '#1A1A2E',
  },
  sidebar: {
    width: 230,
    background: 'linear-gradient(160deg, #0D47A1 0%, #1565C0 60%, #1976D2 100%)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 0',
    boxShadow: '4px 0 20px rgba(13,71,161,0.18)',
    position: 'sticky',
    top: 0,
    height: '100vh',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '0 24px 28px',
    borderBottom: '1px solid rgba(255,255,255,0.15)',
  },
  logoIcon: { fontSize: 26 },
  logoText: {
    color: '#fff',
    fontWeight: 800,
    fontSize: 20,
    letterSpacing: 0.5,
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '16px 12px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '11px 14px',
    borderRadius: 10,
    color: 'rgba(255,255,255,0.75)',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    transition: 'all .15s',
  },
  navItemActive: {
    background: 'rgba(255,255,255,0.18)',
    color: '#fff',
    fontWeight: 700,
  },
  sidebarFooter: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '16px 20px',
    borderTop: '1px solid rgba(255,255,255,0.15)',
    marginTop: 'auto',
  },
  adminAvatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: '#FFA726',
    color: '#fff',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
  },
  adminName: { color: '#fff', fontWeight: 700, fontSize: 13 },
  adminRole: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    padding: '28px 32px',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  pageTitle: {
    margin: 0,
    fontSize: 26,
    fontWeight: 800,
    color: '#0D47A1',
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    margin: '4px 0 0',
    color: '#5C6BC0',
    fontSize: 14,
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: 12 },
  badge: {
    background: '#E3F2FD',
    color: '#1565C0',
    borderRadius: 20,
    padding: '6px 16px',
    fontWeight: 700,
    fontSize: 13,
    border: '1.5px solid #BBDEFB',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
  },
  statCard: {
    background: '#fff',
    borderRadius: 14,
    padding: '18px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    boxShadow: '0 2px 12px rgba(13,71,161,0.07)',
    border: '1.5px solid #E3EAFD',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
  },
  statValue: { fontSize: 26, fontWeight: 800, lineHeight: 1 },
  statLabel: { color: '#78909C', fontSize: 12, marginTop: 2, fontWeight: 500 },
  card: {
    background: '#fff',
    borderRadius: 16,
    padding: '22px 24px',
    boxShadow: '0 2px 16px rgba(13,71,161,0.07)',
    border: '1.5px solid #E3EAFD',
  },
  cardTitle: {
    margin: '0 0 16px',
    fontSize: 16,
    fontWeight: 700,
    color: '#0D47A1',
  },
  formRow: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    minWidth: 200,
    padding: '11px 14px',
    borderRadius: 10,
    border: '1.5px solid #BBDEFB',
    fontSize: 14,
    outline: 'none',
    background: '#F8FBFF',
    color: '#1A1A2E',
    transition: 'border .2s',
  },
  select: {
    padding: '11px 14px',
    borderRadius: 10,
    border: '1.5px solid #BBDEFB',
    fontSize: 14,
    outline: 'none',
    background: '#F8FBFF',
    color: '#1A1A2E',
    cursor: 'pointer',
    minWidth: 160,
  },
  btnPrimary: {
    padding: '11px 24px',
    background: 'linear-gradient(135deg, #1565C0, #1976D2)',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 14,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(21,101,192,0.3)',
    whiteSpace: 'nowrap',
  },
  tableHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 12,
  },
  tableWrap: {
    overflowX: 'auto',
    borderRadius: 10,
    border: '1.5px solid #E3EAFD',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 14,
  },
  th: {
    background: '#EEF4FF',
    color: '#0D47A1',
    fontWeight: 700,
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: 13,
    borderBottom: '1.5px solid #BBDEFB',
  },
  tr: {
    borderBottom: '1px solid #F0F4FF',
    transition: 'background .15s',
  },
  td: {
    padding: '13px 16px',
    verticalAlign: 'middle',
    color: '#263238',
  },
  statusBadge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 700,
  },
  actionRow: { display: 'flex', gap: 8 },
  btnEdit: {
    padding: '6px 14px',
    background: '#E3F2FD',
    color: '#1565C0',
    border: '1.5px solid #BBDEFB',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 12,
  },
  btnDelete: {
    padding: '6px 14px',
    background: '#FFEBEE',
    color: '#C62828',
    border: '1.5px solid #FFCDD2',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 12,
  },
  btnSave: {
    padding: '6px 14px',
    background: '#E8F5E9',
    color: '#2E7D32',
    border: '1.5px solid #C8E6C9',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 12,
  },
  btnCancel: {
    padding: '6px 14px',
    background: '#F5F5F5',
    color: '#616161',
    border: '1.5px solid #E0E0E0',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    padding: '40px 0',
    color: '#90A4AE',
    fontSize: 15,
  },
  toast: {
    position: 'fixed',
    bottom: 28,
    right: 28,
    color: '#fff',
    padding: '14px 24px',
    borderRadius: 12,
    fontWeight: 700,
    fontSize: 14,
    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    zIndex: 9999,
    animation: 'fadeIn .3s ease',
  },
}