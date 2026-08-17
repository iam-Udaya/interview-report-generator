import { useState } from "react";
import { useNavigate,Link } from "react-router";
import { useAuth } from "../hooks/useAuth";


const Register = () => {

   const navigate = useNavigate()
   const {loading,handleRegister} = useAuth()

   const [username, setUsername] = useState("")
   const [email, setEmail] = useState("")
   const [password, setPassword] = useState("")

   const formSubmit = async (e) => {
     e.preventDefault()
     await handleRegister({username,email,password})
     navigate('/')
    //  setEmail("")
    //  setUsername("")
    //  setPassword("")
   }

     if(loading) {
    return(<main><h1>Loading.....</h1></main>)
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8">

      {/* Background */}
      <div className="absolute -top-44 -left-44 h-[400px] w-[400px] rounded-full bg-violet-600/30 blur-[150px]" />
      <div className="absolute -bottom-44 -right-44 h-[420px] w-[420px] rounded-full bg-cyan-500/25 blur-[160px]" />
      <div className="absolute top-1/2 left-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-[24px] border border-white/15 bg-white/10 px-8 py-8 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.45)]">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-1 text-sm text-gray-300">
            Join us and get started
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-5" onSubmit={formSubmit}>

          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={function(e) {
                setUsername(e.target.value)
              }}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={function(e) {
                setEmail(e.target.value)
              }}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={function(e) {
                setPassword(e.target.value)
              }}
              placeholder="Create a password"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-linear-to-r from-[#df125a] via-[#c30450] to-pink-600 py-3 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_30px_rgba(230,0,92,0.45)] active:scale-95"
          >
            Create Account
          </button>

        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-300">
          Already have an account?
        <Link to={"/login"} className="ml-2 font-semibold text-cyan-400 hover:text-cyan-300 transition"
>Login</Link>
        </p>

      </div>

    </div>
  );
};

export default Register;