import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const API_URL = process.env.REACT_APP_API_URL || "https://login-backend-fva3.onrender.com"

function App() {
  const navigate = useNavigate()

  const [user, setuser] = useState("")
  const [pass, setpass] = useState("")
  const [error, setError] = useState("")

  function handleuser(evt) {
    setuser(evt.target.value)
  }

  function handlepass(evt) {
    setpass(evt.target.value)
  }

  function check() {
    setError("")

    if (!user || !pass) {
      setError("Please enter both username and password.")
      return
    }

    var logindetails = axios.post(`${API_URL}/login`, {
      username: user,
      password: pass,
    })

    logindetails
      .then(function (data) {
        if (data.data) {
          navigate("/success")
        } else {
          setError("Invalid username or password." )
          navigate("/fail")

        }
      })
      .catch(function () {
        setError("Login server is not reachable. Please try again later.")
      })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">


        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            Welcome Back
          </h1>

          <p className="text-gray-300 mt-3">
            Login to continue your journey
          </p>
        </div>


        <div className="mb-5">
          <label className="block text-gray-200 mb-2 text-sm">
            Username
          </label>

          <input
            onChange={handleuser}
            name="username"
            type="text"
            placeholder="Enter username"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-gray-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition duration-300"
          />
        </div>

        <div className="mb-7">
          <label className="block text-gray-200 mb-2 text-sm">
            Password
          </label>

          <input
            onChange={handlepass}
            name="password"
            type="password"
            placeholder="Enter password"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-gray-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 transition duration-300"
          />
        </div>

        <button
          onClick={check}
          className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-lg transition duration-300 hover:scale-105 shadow-lg shadow-cyan-500/30"
        >
          Login
        </button>

        {error && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-center text-sm text-red-200 shadow-lg shadow-red-500/10">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

export default App
