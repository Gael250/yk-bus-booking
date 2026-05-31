import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Buses from './pages/Buses.jsx'
import Schedules from './pages/Schedules.jsx'
import Bookings from './pages/Bookings.jsx'
import Reports from './pages/Reports.jsx'

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')))
  // reads localStorage on first load
  // if user exists → logged in
  // if null → logged out

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<Login setUser={setUser} />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard setUser={setUser} />} />
        <Route path='/buses' element={<Buses />} />
        <Route path='/schedules' element={<Schedules />} />
        <Route path='/bookings' element={<Bookings />} />
        <Route path='/reports' element={<Reports />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App