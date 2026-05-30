import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// Navigate → redirects user to another page automatically

import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Buses from './pages/Buses.jsx'
import Schedules from './pages/Schedules.jsx'
import Bookings from './pages/Bookings.jsx'
import Reports from './pages/Reports.jsx'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path='/' element={<Navigate to='/login' />} />
        {/* when user visits / redirect them to /login automatically */}

        <Route path='/login'     element={<Login />} />
        <Route path='/register'  element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/buses'     element={<Buses />} />
        <Route path='/schedules' element={<Schedules />} />
        <Route path='/bookings'  element={<Bookings />} />
        <Route path='/reports'   element={<Reports />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App