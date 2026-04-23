import { useState } from 'react'

export default function Tracking() {
  const [resi, setResi] = useState('')
  const [result, setResult] = useState(null)

  const handleTrack = () => {
    if (!resi) return alert('Masukkan resi')

    setResult({
      sender: 'Andi',
      receiver: 'Budi',
      status: 'Sedang dikirim'
    })
  }

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      <div className="bg-white p-4 rounded-2xl shadow">
        <input
          className="border p-2 w-full rounded mb-3"
          placeholder="Nomor Resi"
          onChange={(e) => setResi(e.target.value)}
        />

        <button
          onClick={handleTrack}
          className="bg-blue-600 text-white w-full py-2 rounded-xl"
        >
          Lacak
        </button>
      </div>

      {result && (
        <div className="mt-4 bg-white p-4 rounded-2xl shadow">
          <p><b>Pengirim:</b> {result.sender}</p>
          <p><b>Penerima:</b> {result.receiver}</p>
          <p className="text-blue-600 font-semibold mt-2">
            {result.status}
          </p>
        </div>
      )}

    </div>
  )
}