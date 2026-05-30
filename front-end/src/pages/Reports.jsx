import { useState, useEffect } from 'react'
import axios from 'axios'

function Reports() {
  const [totalBookings, setTotalBookings] = useState(null)
  const [totalRevenue, setTotalRevenue] = useState(null)
  const [dailyBookings, setDailyBookings] = useState([])
  const [passengersByRoute, setPassengersByRoute] = useState([])

  useEffect(() => {
    fetchTotalBookings()
    fetchTotalRevenue()
    fetchDailyBookings()
    fetchPassengersByRoute()
  }, [])

  const fetchTotalBookings = async () => {
    const response = await axios.get('http://localhost:5000/reports/total-bookings')
    setTotalBookings(response.data.TotalBookings)
  }

  const fetchTotalRevenue = async () => {
    const response = await axios.get('http://localhost:5000/reports/total-revenue')
    setTotalRevenue(response.data.TotalRevenue)
  }

  const fetchDailyBookings = async () => {
    const response = await axios.get('http://localhost:5000/reports/daily-bookings')
    setDailyBookings(response.data)
  }

  const fetchPassengersByRoute = async () => {
    const response = await axios.get('http://localhost:5000/reports/passengers-by-route')
    setPassengersByRoute(response.data)
  }

  const groupedByRoute = passengersByRoute.reduce((groups, passenger) => {
    const route = passenger.RouteName
    if (!groups[route]) groups[route] = []
    groups[route].push(passenger)
    return groups
  }, {})

  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold text-blue-600 mb-6'>📊 Reports</h1>

      {/* Summary Cards */}
      <div className='grid grid-cols-2 gap-6 mb-8'>
        <div className='bg-blue-600 text-white p-6 rounded shadow'>
          <p className='text-sm mb-1'>Total Bookings</p>
          <h2 className='text-4xl font-bold'>{totalBookings ?? '...'}</h2>
        </div>
        <div className='bg-green-600 text-white p-6 rounded shadow'>
          <p className='text-sm mb-1'>Total Revenue</p>
          <h2 className='text-4xl font-bold'>{totalRevenue ?? '...'} RWF</h2>
        </div>
      </div>

      {/* Daily Bookings Table */}
      <div className='bg-white rounded shadow overflow-x-auto mb-8'>
        <h2 className='text-lg font-bold p-4 border-b text-blue-600'>Daily Bookings</h2>
        <table className='w-full text-left'>
          <thead className='bg-blue-600 text-white'>
            <tr>
              <th className='p-3'>Date</th>
              <th className='p-3'>Total Bookings</th>
              <th className='p-3'>Daily Revenue (RWF)</th>
            </tr>
          </thead>
          <tbody>
            {dailyBookings.map((day, index) => (
              <tr key={index} className='border-b hover:bg-gray-50'>
                <td className='p-3'>{day.BookingDate}</td>
                <td className='p-3'>{day.TotalBookings}</td>
                <td className='p-3'>{day.DailyRevenue} RWF</td>
              </tr>
            ))}
            {dailyBookings.length === 0 && (
              <tr>
                <td colSpan='3' className='p-4 text-center text-gray-400'>
                  No bookings yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Passengers by Route */}
      <div className='mt-8'>
        <h2 className='text-lg font-bold mb-4 text-blue-600'>
          Passengers by Route
        </h2>

        {Object.entries(groupedByRoute).map(([routeName, passengers]) => (
          <div key={routeName} className='bg-white rounded shadow mb-6'>
            <div className='bg-blue-600 text-white p-4 rounded-t flex justify-between'>
              <h3 className='font-bold'>{routeName}</h3>
              <span className='text-sm bg-white text-blue-600 px-3 py-1 rounded-full'>
                {passengers.length} passengers
              </span>
            </div>
            <table className='w-full text-left'>
              <thead className='bg-gray-100'>
                <tr>
                  <th className='p-3'>Name</th>
                  <th className='p-3'>Gender</th>
                  <th className='p-3'>Phone</th>
                  <th className='p-3'>Seat</th>
                  <th className='p-3'>Date</th>
                </tr>
              </thead>
              <tbody>
                {passengers.map((passenger, index) => (
                  <tr key={index} className='border-b hover:bg-gray-50'>
                    <td className='p-3'>{passenger.PassengerName}</td>
                    <td className='p-3'>{passenger.PassengerGender}</td>
                    <td className='p-3'>{passenger.PassengerPhone}</td>
                    <td className='p-3'>{passenger.SeatNumber}</td>
                    <td className='p-3'>{passenger.BookingDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {Object.keys(groupedByRoute).length === 0 && (
          <div className='bg-white rounded shadow p-6 text-center text-gray-400'>
            No passengers found
          </div>
        )}
      </div>

    </div>
  )
}

export default Reports