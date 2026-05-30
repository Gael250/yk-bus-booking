import { useState, useEffect } from 'react'
import axios from 'axios'

function Buses() {
  const [buses, setBuses] = useState([])
  const [formData, setFormData] = useState({ PlateNumber: '', TotalSeats: '', BusType: '' })
  const [editId, setEditId] = useState(null)

  useEffect(() => { fetchBuses() }, [])

  const fetchBuses = async () => {
    const response = await axios.get('http://localhost:5000/buses')
    setBuses(response.data)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (editId) {
      await axios.put(`http://localhost:5000/buses/${editId}`, formData)
      alert('Bus updated!')
      setEditId(null)
    } else {
      await axios.post('http://localhost:5000/buses', formData)
      alert('Bus added!')
    }
    setFormData({ PlateNumber: '', TotalSeats: '', BusType: '' })
    fetchBuses()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return
    await axios.delete(`http://localhost:5000/buses/${id}`)
    alert('Bus deleted!')
    fetchBuses()
  }

  const handleEdit = (bus) => {
    setEditId(bus.Bus_id)
    setFormData({ PlateNumber: bus.PlateNumber, TotalSeats: bus.TotalSeats, BusType: bus.BusType })
  }

  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold text-blue-600 mb-6'>🚌 Buses</h1>

      <form onSubmit={handleSubmit} className='bg-white p-6 rounded shadow mb-6 flex gap-4'>
        <input type='text' name='PlateNumber' placeholder='Plate Number'
          value={formData.PlateNumber} onChange={handleChange} className='border p-2 rounded w-full' />
        <input type='number' name='TotalSeats' placeholder='Total Seats'
          value={formData.TotalSeats} onChange={handleChange} className='border p-2 rounded w-full' />
        <input type='text' name='BusType' placeholder='Bus Type'
          value={formData.BusType} onChange={handleChange} className='border p-2 rounded w-full' />
        <button type='submit'
          className='bg-blue-600 text-white px-6 rounded hover:bg-blue-700'>
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <div className='bg-white rounded shadow'>
        <table className='w-full text-left'>
          <thead className='bg-blue-600 text-white'>
            <tr>
              <th className='p-3'>ID</th>
              <th className='p-3'>Plate Number</th>
              <th className='p-3'>Total Seats</th>
              <th className='p-3'>Bus Type</th>
              <th className='p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus) => (
              <tr key={bus.Bus_id} className='border-b hover:bg-gray-50'>
                <td className='p-3'>{bus.Bus_id}</td>
                <td className='p-3'>{bus.PlateNumber}</td>
                <td className='p-3'>{bus.TotalSeats}</td>
                <td className='p-3'>{bus.BusType}</td>
                <td className='p-3 flex gap-2'>
                  <button onClick={() => handleEdit(bus)}
                    className='bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500'>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(bus.Bus_id)}
                    className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600'>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Buses