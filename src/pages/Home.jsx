import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="bg-gray-100 min-h-screen p-4">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-4 rounded-2xl shadow">
        <h2 className="text-lg font-semibold">Lacak Paket</h2>

        <input
          className="w-full mt-3 p-2 rounded text-black"
          placeholder="Masukkan nomor resi"
          onFocus={() => navigate('/tracking')}
        />
      </div>

      {/* MENU EKSPEDISI */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {['JNE','J&T','SiCepat','Ninja','AnterAja','Wahana'].map(item => (
          <div key={item} className="bg-white p-3 rounded-xl shadow text-center">
            {item}
          </div>
        ))}
      </div>

      {/* HISTORY */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">Riwayat</h3>

        <div className="bg-white p-3 rounded-xl shadow">
          <p className="font-semibold">TRK001</p>
          <p className="text-sm text-gray-500">Sedang dikirim</p>
        </div>
      </div>

    </div>
  )
}