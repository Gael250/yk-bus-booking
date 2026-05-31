import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <div className='p-8'>
      <div className='bg-white rounded shadow p-6 mb-6'>
        <h1 className='text-2xl font-bold text-blue-600'>
          Welcome, {user?.Username} 👋
        </h1>
        <p className='text-gray-500 mt-1'>Role: {user?.UserRole}</p>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div onClick={() => navigate('/buses')}
          className='bg-blue-600 text-white p-6 rounded shadow cursor-pointer hover:bg-blue-700'>
          <h2 className='text-xl font-bold'>🚌 Buses</h2>
          <p className='text-sm mt-1'>Manage all buses</p>
        </div>
        <div onClick={() => navigate('/schedules')}
          className='bg-green-600 text-white p-6 rounded shadow cursor-pointer hover:bg-green-700'>
          <h2 className='text-xl font-bold'>🗓️ Schedules</h2>
          <p className='text-sm mt-1'>Manage all schedules</p>
        </div>
        <div onClick={() => navigate('/bookings')}
          className='bg-purple-600 text-white p-6 rounded shadow cursor-pointer hover:bg-purple-700'>
          <h2 className='text-xl font-bold'>🎫 Bookings</h2>
          <p className='text-sm mt-1'>View all bookings</p>
        </div>
        <div onClick={() => navigate('/reports')}
          className='bg-orange-600 text-white p-6 rounded shadow cursor-pointer hover:bg-orange-700'>
          <h2 className='text-xl font-bold'>📊 Reports</h2>
          <p className='text-sm mt-1'>View reports</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard