import { useState, useEffect } from 'react'
import axios from 'axios'

function Bookings() {
  const [bookings, setBookings] = useState([])
  const [schedules, setSchedules] = useState([])
  const [formData, setFormData] = useState({
    Schedule_id: '', PassengerName: '', PassengerGender: '',
    PassengerPhone: '', SeatNumber: '', PaymentStatus: ''
  })

  useEffect(() => { fetchBookings(); fetchSchedules() }, [])

  const fetchBookings = async () => {
    const response = await axios.get('http://localhost:5000/bookings')
    setBookings(response.data)
  }

  const fetchSchedules = async () => {
    const response = await axios.get('http://localhost:5000/schedules')
    setSchedules(response.data)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const user = JSON.parse(localStorage.getItem('user'))

    console.log('user from localStorage:', user)
    console.log('formData:', formData)
    console.log('sending:', { ...formData, User_id: user.user_id })

    await axios.post('http://localhost:5000/bookings', {
      ...formData,
      User_id: user.user_id
    })
    alert('Booking created!')
    setFormData({
      Schedule_id: '', PassengerName: '', PassengerGender: '',
      PassengerPhone: '', SeatNumber: '', PaymentStatus: ''
    })
    fetchBookings()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return
    await axios.delete(`http://localhost:5000/bookings/${id}`)
    alert('Booking cancelled!')
    fetchBookings()
  }

  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold text-blue-600 mb-6'>🎫 Bookings</h1>

      <form onSubmit={handleSubmit}
        className='bg-white p-6 rounded shadow mb-6 grid grid-cols-2 gap-4'>
        <select name='Schedule_id' value={formData.Schedule_id}
          onChange={handleChange} className='border p-2 rounded'>
          <option value=''>Select Schedule</option>
          {schedules.map((schedule) => (
            <option key={schedule.Schedule_id} value={schedule.Schedule_id}>
              {schedule.RouteName} - {schedule.DeparturePoint} to {schedule.Destination}
            </option>
          ))}
        </select>
        <input type='text' name='PassengerName' placeholder='Passenger Name'
          value={formData.PassengerName} onChange={handleChange}
          className='border p-2 rounded' />
        <select name='PassengerGender' value={formData.PassengerGender}
          onChange={handleChange} className='border p-2 rounded'>
          <option value=''>Select Gender</option>
          <option value='Male'>Male</option>
          <option value='Female'>Female</option>
        </select>
        <input type='number' name='PassengerPhone' placeholder='Phone Number'
          value={formData.PassengerPhone} onChange={handleChange}
          className='border p-2 rounded' />
        <input type='number' name='SeatNumber' placeholder='Seat Number'
          value={formData.SeatNumber} onChange={handleChange}
          className='border p-2 rounded' />
        <input type='number' name='PaymentStatus' placeholder='Amount Paid'
          value={formData.PaymentStatus} onChange={handleChange}
          className='border p-2 rounded' />
        <button type='submit'
          className='col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
          Create Booking
        </button>
      </form>

      <div className='bg-white rounded shadow overflow-x-auto'>
        <table className='w-full text-left'>
          <thead className='bg-blue-600 text-white'>
            <tr>
              <th className='p-3'>ID</th>
              <th className='p-3'>Passenger</th>
              <th className='p-3'>Gender</th>
              <th className='p-3'>Phone</th>
              <th className='p-3'>Route</th>
              <th className='p-3'>Seat</th>
              <th className='p-3'>Amount</th>
              <th className='p-3'>Date</th>
              <th className='p-3'>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.Booking_id} className='border-b hover:bg-gray-50'>
                <td className='p-3'>{booking.Booking_id}</td>
                <td className='p-3'>{booking.PassengerName}</td>
                <td className='p-3'>{booking.PassengerGender}</td>
                <td className='p-3'>{booking.PassengerPhone}</td>
                <td className='p-3'>{booking.RouteName}</td>
                <td className='p-3'>{booking.SeatNumber}</td>
                <td className='p-3'>{booking.PaymentStatus}</td>
                <td className='p-3'>{booking.BookingDate}</td>
                <td className='p-3'>
                  <button onClick={() => handleDelete(booking.Booking_id)}
                    className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600'>
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan='9' className='p-4 text-center text-gray-400'>
                  No bookings yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Bookings