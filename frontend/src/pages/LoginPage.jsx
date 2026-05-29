import {
  useState,
} from 'react'

import {
  useNavigate,
} from 'react-router-dom'

import api from '../services/api'

import {
  useAuth,
} from '../context/AuthContext'

export default function LoginPage() {

  const navigate = useNavigate()

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')

  async function handleSubmit(e) {

    e.preventDefault()

    try {

      const response =
        await api.post('/auth/login', {

          email,
          password,

        })

      login(
        response.data.access_token,
      )

      navigate('/dashboard')

    } catch (err) {
  console.log(err.response?.data || err.message)
  setError('Credenciales inválidas')
}

  }

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          LabStock
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Iniciar sesión
        </p>

        {
          error && (

            <div className="bg-red-100 text-red-600 p-3 rounded-lg mt-4">

              {error}

            </div>

          )
        }

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold"
          >
            Entrar
          </button>

        </form>

      </div>

    </div>

  )

}