import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function LoansPage() {

  const { token } = useAuth()

  const [loans, setLoans] = useState([])
  const [equipmentId, setEquipmentId] = useState('')
  const [quantity, setQuantity] = useState(1)

  async function fetchLoans() {

    const response = await api.get(
      '/loans',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    setLoans(response.data)

  }

  async function createLoan(e) {

    e.preventDefault()

    await api.post(
      '/loans',
      {
        equipmentId: Number(equipmentId),
        quantity: Number(quantity)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    setEquipmentId('')
    setQuantity(1)

    fetchLoans()

  }

  async function updateLoanStatus(id, action) {

    await api.patch(
      `/loans/${id}/${action}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    fetchLoans()

  }

  useEffect(() => {
    fetchLoans()
  }, [])

  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-8">
        Gestión de Préstamos
      </h1>

      <form
        onSubmit={createLoan}
        className="bg-white p-6 rounded-2xl shadow-lg mb-8"
      >

        <input
          type="number"
          placeholder="ID del equipo"
          value={equipmentId}
          onChange={(e) =>
            setEquipmentId(e.target.value)
          }
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="number"
          placeholder="Cantidad"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Solicitar Préstamo
        </button>

      </form>

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <table className="w-full">

          <thead>
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Usuario</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>

            {loans.map((loan) => (

              <tr key={loan.id} className="border-t">

                <td className="p-4">{loan.id}</td>
                <td className="p-4">{loan.userId}</td>
                <td className="p-4">{loan.status}</td>

                <td className="p-4">
                  {new Date(
                    loan.createdAt
                  ).toLocaleDateString()}
                </td>

                <td className="p-4 flex gap-2">

                  <button
                    onClick={() =>
                      updateLoanStatus(
                        loan.id,
                        'approve'
                      )
                    }
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Aprobar
                  </button>

                  <button
                    onClick={() =>
                      updateLoanStatus(
                        loan.id,
                        'reject'
                      )
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Rechazar
                  </button>

                  <button
                    onClick={() =>
                      updateLoanStatus(
                        loan.id,
                        'return'
                      )
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Devolver
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  )

}