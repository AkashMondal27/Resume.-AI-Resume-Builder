import { Lock, Mail, User2Icon,Eye, EyeOff  } from 'lucide-react'
import React from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../app/features/authSlice'
import toast from 'react-hot-toast'
import api from '../configs/api'
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [showPassword, setShowPassword] = React.useState(false)

  const dispatch=useDispatch()
  const navigate = useNavigate();

  const query = new URLSearchParams(window.location.search)
  const urlState = query.get("state")

  const [state, setState] = React.useState(urlState || "login")

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    password: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const{data}=await api.post(`/api/users/${state}`, formData)
      dispatch(login(data))
      localStorage.setItem("token",data.token)
      toast.success(data.message)
      navigate("/app");

    }  catch (error) {
  toast.error(error?.response?.data?.message || error.message)
}

  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-50 '>

      <form onSubmit={handleSubmit}
        className="w-[calc(100%-2rem)] sm:w-[380px] md:w-[420px] text-center border border-gray-300/60 rounded-2xl px-8 bg-white">

        <h1 className="mt-10 text-4xl font-semibold tracking-tight bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
          {state === "login" ? "Login" : "Sign up"}
        </h1>
        <p className="text-gray-500 text-sm mt-2">Please {state} to continue</p>

       {state !== "login" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <User2Icon size={16} color='#6B7280' />

            <input type="text" name="name" placeholder="Name"
              className="h-full min-w-0 flex-1 py-0 mb-0 border-none outline-none ring-0"
              value={formData.name} onChange={handleChange}
              required />
          </div>
        )}

        <div className="flex items-center justify-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">

          <Mail size={13} color='#6B7280' />
          <input type="email" name="email"
            placeholder="Email id"
            className="h-full min-w-0 flex-1 py-0 mb-0 border-none outline-none ring-0"
            value={formData.email}
            onChange={handleChange} required />
        </div>

        {/* Password */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Lock size={13} color='#6B7280' />
          <input type={showPassword ? "text" : "password"} name="password"
            placeholder="Password"
            className="h-full min-w-0 flex-1 py-0 mb-0 border-none outline-none ring-0"
            value={formData.password}
            onChange={handleChange} required />

          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="text-gray-500 hover:text-orange-500 shrink-0 mr-4"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <div className="mt-4 text-left text-orange-500">
          <button className="text-sm" type="reset">Forget password?</button>
        </div>
        <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-orange-500 hover:opacity-90 transition-opacity">
          {state === "login" ? "Login" : "Sign up"}
        </button>
        <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-500 text-sm mt-3 mb-11">{state === "login" ? "Don't have an account?" : "Already have an account?"} <a href="#" className="text-orange-500 hover:underline">click here</a></p>
      </form>
    </div>
  )


}

export default Login
