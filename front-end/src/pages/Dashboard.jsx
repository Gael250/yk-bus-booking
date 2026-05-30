import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Dashboard() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user'))


  const handleLogout = async () => {
    await axios.post('http://localhost:5000/users/logout', {},
      { withCredentials: true })

    localStorage.removeItem('user')

    navigate('/login')
  }

  return (
    <div className='p-8'>

      <div className='bg-white rounded shadow p-6 mb-6'>
        <h1 className='text-2xl font-bold text-blue-600'>
          Welcome, {user?.Username} 👋
        </h1>
        
        <p className='text-gray-500 mt-1'>
          Role: {user?.UserRole}
        </p>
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

      <button onClick={handleLogout}
        className='mt-6 bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600'>
        Logout
      </button>

    </div>
  )
}

export default Dashboard