import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Navbar({ user, setUser }) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await axios.post('http://localhost:5000/users/logout')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  return (
    <nav className='bg-blue-600 px-6 py-4 flex justify-between items-center'>
      <Link to='/' className='text-white text-xl font-bold'>
        🚌 Bus Booking
      </Link>
      <div className='flex gap-4'>
        {user ? (
          <>
            <Link to='/dashboard' className='text-white'>Dashboard</Link>
            <Link to='/buses' className='text-white'>Buses</Link>
            <Link to='/schedules' className='text-white'>Schedules</Link>
            <Link to='/bookings' className='text-white'>Bookings</Link>
            <Link to='/reports' className='text-white'>Reports</Link>
            <button onClick={handleLogout}
              className='bg-white text-blue-600 px-4 py-1 rounded hover:bg-blue-100'>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to='/login'
              className='text-white border border-white px-4 py-1 rounded hover:bg-white hover:text-blue-600'>
              Login
            </Link>
            <Link to='/register'
              className='bg-white text-blue-600 px-4 py-1 rounded hover:bg-blue-100'>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar