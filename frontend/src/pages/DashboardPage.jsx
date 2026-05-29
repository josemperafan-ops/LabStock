import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

export default function DashboardPage() {

  const { token } = useAuth()

  const [stats, setStats] = useState(null)

  useEffect(() => {

    async function fetchStats() {

      const response = await api.get(
        '/dashboard/stats',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setStats(response.data)

    }

    fetchStats()

  }, [])

  if (!stats) {
    return <div>Cargando...</div>
  }

  const cards = [
    {
      title: 'Equipos',
      value: stats.totalEquipment
    },
    {
      title: 'Disponibles',
      value: stats.availableEquipment
    },
    {
      title: 'Préstamos',
      value: stats.totalLoans
    },
    {
      title: 'Usuarios',
      value: stats.totalUsers
    }
  ]

  const chartData = [
    {
      name: 'Equipos',
      total: stats.totalEquipment
    },
    {
      name: 'Disponibles',
      total: stats.availableEquipment
    },
    {
      name: 'Préstamos',
      total: stats.totalLoans
    },
    {
      name: 'Usuarios',
      total: stats.totalUsers
    }
  ]

  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold text-gray-800">
        Dashboard LabStock
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

        {cards.map((card) => (

          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-gray-500">
              {card.title}
            </h2>

            <p className="text-3xl font-bold mt-2">
              {card.value}
            </p>
          </div>

        ))}

      </div>

      <div className="bg-white rounded-2xl shadow-lg mt-10 p-6">

        <h2 className="text-2xl font-bold mb-6">
          Estadísticas
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={chartData}>

            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </DashboardLayout>

  )

}