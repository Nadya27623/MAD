import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="h-screen bg-blue-600 flex flex-col justify-center items-center text-white">
      <h1 className="text-3xl font-bold mb-4">TrackGo</h1>
      <p className="mb-6">Lacak paket dengan mudah</p>

      <button
        onClick={() => navigate('/login')}
        className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold"
      >
        Mulai
      </button>
    </div>
  )
}