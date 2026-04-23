import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import loginImg from '../assets/login.png'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = async () => {
  const { error } = await supabase.auth.signUp({
    email,
    password
  })

  if (error) {
    alert(error.message)
  } else {
    alert('Register berhasil, silakan login')
  }
}

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) return alert('Login gagal')

    navigate('/home')
  }


  return (
    <div className="min-h-screen bg-blue-600 flex flex-col justify-center items-center px-4">

      {/* CARD */}
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-lg p-6">

        {/* IMAGE */}
        <div className="flex justify-center mb-4">
          <img src={loginImg} alt="login" className="w-40" />
        </div>

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center mb-2">
          Selamat Datang
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Login untuk melanjutkan
        </p>

        {/* INPUT EMAIL */}
        <input
          type="email"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
          className="w-full p-3 mb-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* INPUT PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
          className="w-full p-3 mb-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700"
        >
          Login
        </button>

        {/* REGISTER */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Belum punya akun?{' '}
          <span
            className="text-blue-600 font-semibold cursor-pointer"
            onClick={handleRegister}
          >
            Daftar
          </span>
        </p>

      </div>

    </div>
  )
}