import { useNavigate } from "react-router-dom"

function Fail() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 text-center">

        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center border border-red-400">
            <span className="text-5xl text-red-400">✕</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Login Failed
        </h1>

        <p className="text-gray-300 mb-8">
          Invalid username or password.
        </p>

        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-black font-semibold text-lg transition duration-300 hover:scale-105 shadow-lg shadow-red-500/30"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}

export default Fail