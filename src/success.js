import { useNavigate } from "react-router-dom"

function Success() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 text-center">


        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center border border-green-400">
            <span className="text-5xl text-green-400">✓</span>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-white mb-4">
          Login Successful
        </h1>

        <p className="text-gray-300 mb-8">
          Welcome back. Your portal is ready.
        </p>

        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-black font-semibold text-lg transition duration-300 hover:scale-105 shadow-lg shadow-green-500/30"
        >
          Back to Login
        </button>
      </div>
    </div>
  )
}

export default Success