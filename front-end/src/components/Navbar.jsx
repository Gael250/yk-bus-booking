import {Link} from 'react-router-dom'



function Navbar() {
  return (
    <nav className='bg-blue-600 px-6 py-4 flex justify-between items-center'>
      <Link to="/" className='text-white text-xl font-bold'>
      Bus Booking
      </Link>
      <div className='flex gap-4'>
        <Link to="/login"
        className='text-white border border-white px-4 py-2 rounded hover:bg-white hover:text-blue-600'>
          Login
        </Link>

        <Link to='/register'
        className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100'>
          Register
        </Link>
      </div>
    </nav>   
  )
}

export default Navbar
