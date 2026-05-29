import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function EquipmentPage() {

  const { token } = useAuth()

  const [equipment, setEquipment] = useState([])
  const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({
    name: '',
    description: '',
    serialNumber: '',
    quantity: 1,
    available: true,
    })
  async function fetchEquipment() {

    const response =
      await api.get('/equipment', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

    setEquipment(response.data)

  }

  async function handleSubmit(e) {

    e.preventDefault()

    await api.post(
      '/equipment',
      form,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    setForm({
    name: '',
    description: '',
    serialNumber: '',
    quantity: 1,
    available: true,
    })

    fetchEquipment()

  }
  
  async function deleteEquipment(id) {

  await api.delete(
    `/equipment/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  fetchEquipment()

}

async function updateEquipment(e) {

  e.preventDefault()

  try {

    await api.patch(
      `/equipment/${editingId}`,
      {
        name: form.name,
        description: form.description,
        serialNumber: form.serialNumber,
        quantity: Number(form.quantity),
        available: true,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    alert('Equipo actualizado correctamente')

    setEditingId(null)

    setForm({
      name: '',
      description: '',
      serialNumber: '',
      quantity: 1,
      available: true,
    })

    fetchEquipment()

  } catch (error) {

    console.error(error)

    alert(
      error.response?.data?.message ||
      'Error al actualizar'
    )

  }

}

  useEffect(() => {
    fetchEquipment()
  }, [])

  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold text-gray-800">
        Gestión de Equipos
      </h1>

      <form
        onSubmit={
          editingId
           ? updateEquipment
            : handleSubmit
       }
        className="bg-white p-6 rounded-2xl shadow-lg mt-8 grid grid-cols-2 gap-4"
      >

        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          placeholder="Serial"
          value={form.serialNumber}
          onChange={(e) =>
            setForm({
              ...form,
              serialNumber: e.target.value
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          placeholder="Descripción"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value
            })
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Cantidad"
          value={form.quantity}
          onChange={(e) =>
            setForm({
              ...form,
              quantity: Number(e.target.value)
            })
          }
          className="border p-3 rounded-lg"
        />

        <button
          className="col-span-2 bg-blue-600 text-white p-3 rounded-lg"
        >
         {editingId ? 'Actualizar Equipo' : 'Crear Equipo'}
        </button>

      </form>

      <div className="bg-white rounded-2xl shadow-lg mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-4 text-left">Nombre</th>
              <th className="p-4 text-left">Serial</th>
              <th className="p-4 text-left">Acciones</th>
            </tr>

          </thead>

          <tbody>

            {equipment.map((item) => (

              <tr
                key={item.id}
                className="border-t"
              >
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.serialNumber}</td>
                <td className="p-4">

                    <button
                        onClick={() => {
                          setEditingId(item.id)

                          setForm({
                            name: item.name,
                            description: item.description,
                            serialNumber: item.serialNumber,
                            quantity: item.quantity,
                            available: item.available
                          })
                        }}
                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2"
                      >
                        Editar
                      </button>
                    <button
                      onClick={() => deleteEquipment(item.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                   >
                    Eliminar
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