import { useState, useEffect } from 'react'
import axios from 'axios'

function Schedules() {
  const [schedules, setSchedules] = useState([])
  const [buses, setBuses] = useState([])
  const [editId, setEditId] = useState(null)
  const [formData, setFormData] = useState({
    Bus_id: '', RouteName: '', DeparturePoint: '', Destination: '',
    DepartureTime: '', EstimatedArrivalTime: '', TicketPrice: '', ScheduleStatus: ''
  })

  useEffect(() => { fetchSchedules(); fetchBuses() }, [])

  const fetchSchedules = async () => {
    const response = await axios.get('http://localhost:5000/schedules')
    setSchedules(response.data)
  }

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
      await axios.put(`http://localhost:5000/schedules/${editId}`, formData)
      alert('Schedule updated!')
      setEditId(null)
    } else {
      await axios.post('http://localhost:5000/schedules', formData)
      alert('Schedule added!')
    }
    setFormData({
      Bus_id: '', RouteName: '', DeparturePoint: '', Destination: '',
      DepartureTime: '', EstimatedArrivalTime: '', TicketPrice: '', ScheduleStatus: ''
    })
    fetchSchedules()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return
    await axios.delete(`http://localhost:5000/schedules/${id}`)
    alert('Schedule deleted!')
    fetchSchedules()
  }

  const handleEdit = (schedule) => {
    setEditId(schedule.Schedule_id)
    setFormData({
      Bus_id: schedule.Bus_id, RouteName: schedule.RouteName,
      DeparturePoint: schedule.DeparturePoint, Destination: schedule.Destination,
      DepartureTime: schedule.DepartureTime, EstimatedArrivalTime: schedule.EstimatedArrivalTime,
      TicketPrice: schedule.TicketPrice, ScheduleStatus: schedule.ScheduleStatus
    })
  }

  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold text-blue-600 mb-6'>🗓️ Schedules</h1>

      <form onSubmit={handleSubmit} className='bg-white p-6 rounded shadow mb-6 grid grid-cols-2 gap-4'>
        <select name='Bus_id' value={formData.Bus_id} onChange={handleChange} className='border p-2 rounded'>
          <option value=''>Select Bus</option>
          {buses.map((bus) => (
            <option key={bus.Bus_id} value={bus.Bus_id}>
              {bus.PlateNumber} - {bus.BusType}
            </option>
          ))}
        </select>
        <input type='text' name='RouteName' placeholder='Route Name'
          value={formData.RouteName} onChange={handleChange} className='border p-2 rounded' />
        <input type='text' name='DeparturePoint' placeholder='Departure Point'
          value={formData.DeparturePoint} onChange={handleChange} className='border p-2 rounded' />
        <input type='text' name='Destination' placeholder='Destination'
          value={formData.Destination} onChange={handleChange} className='border p-2 rounded' />
        <input type='datetime-local' name='DepartureTime'
          value={formData.DepartureTime} onChange={handleChange} className='border p-2 rounded' />
        <input type='time' name='EstimatedArrivalTime'
          value={formData.EstimatedArrivalTime} onChange={handleChange} className='border p-2 rounded' />
        <input type='number' name='TicketPrice' placeholder='Ticket Price'
          value={formData.TicketPrice} onChange={handleChange} className='border p-2 rounded' />
        <select name='ScheduleStatus' value={formData.ScheduleStatus}
          onChange={handleChange} className='border p-2 rounded'>
          <option value=''>Select Status</option>
          <option value='active'>Active</option>
          <option value='cancelled'>Cancelled</option>
          <option value='completed'>Completed</option>
        </select>
        <button type='submit'
          className='col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
          {editId ? 'Update Schedule' : 'Add Schedule'}
        </button>
      </form>

      <div className='bg-white rounded shadow overflow-x-auto'>
        <table className='w-full text-left'>
          <thead className='bg-blue-600 text-white'>
            <tr>
              <th className='p-3'>ID</th>
              <th className='p-3'>Bus</th>
              <th className='p-3'>Route</th>
              <th className='p-3'>From</th>
              <th className='p-3'>To</th>
              <th className='p-3'>Departure</th>
              <th className='p-3'>Arrival</th>
              <th className='p-3'>Price</th>
              <th className='p-3'>Status</th>
              <th className='p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {schedules.map((schedule) => (
              <tr key={schedule.Schedule_id} className='border-b hover:bg-gray-50'>
                <td className='p-3'>{schedule.Schedule_id}</td>
                <td className='p-3'>{schedule.PlateNumber}</td>
                <td className='p-3'>{schedule.RouteName}</td>
                <td className='p-3'>{schedule.DeparturePoint}</td>
                <td className='p-3'>{schedule.Destination}</td>
                <td className='p-3'>{schedule.DepartureTime}</td>
                <td className='p-3'>{schedule.EstimatedArrivalTime}</td>
                <td className='p-3'>{schedule.TicketPrice}</td>
                <td className='p-3'>
                  <span className={`px-2 py-1 rounded text-white text-sm
                    ${schedule.ScheduleStatus === 'active' ? 'bg-green-500' :
                      schedule.ScheduleStatus === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'}`}>
                    {schedule.ScheduleStatus}
                  </span>
                </td>
                <td className='p-3 flex gap-2'>
                  <button onClick={() => handleEdit(schedule)}
                    className='bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500'>Edit</button>
                  <button onClick={() => handleDelete(schedule.Schedule_id)}
                    className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600'>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Schedules