import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        Username: '',
        Password: '',
        
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post('http://localhost:5000/users/login', formData)
            alert ('Login successfully!')
            navigate('/Dashboard')
        } catch (error) {
            alert ('Login failed!')
            console.log(error)
        }
    }

    return (
        <div className='flex justify-center items-center h-screen bg-gray-100'>
            <div className='bg-white p-8 rounded shadow w-96'>
                <h2 className='text-2xl font-bold text-center mb-6 text-blue-600'>
                    Login
                </h2>

                <form onSubmit={handleSubmit}>
                    <input 
                    type='text'
                    name='Username'
                    placeholder='Username'
                    onChange={handleChange}
                    className='w-full border p-2 rounded mb-4'/>

                    <input
                    type='password'
                    name='Password'
                    placeholder='Password'
                    onChange={handleChange}
                    className='w-full border p-2 rounded mb-4'/>

                    

                    <button type='submit'
                    className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login