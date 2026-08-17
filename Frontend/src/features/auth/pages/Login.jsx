import { useState } from "react";
import { useNavigate,Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Login = () => {

  const {loading,handleLogin} = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")



  const submitForm = async (e) => {
    e.preventDefault()
    await handleLogin({email,password})
    navigate('/')
    // setEmail("")
    // setPassword("")  
  }

  if(loading) {
    return(<main><h1>Loading.....</h1></main>)
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6">

      {/* Background */}
      <div className="absolute -top-44 -left-44 h-[420px] w-[420px] rounded-full bg-violet-600/30 blur-[160px]" />

      <div className="absolute -bottom-44 -right-44 h-[460px] w-[460px] rounded-full bg-cyan-500/25 blur-[170px]" />

      <div className="absolute top-1/2 left-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[130px]" />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-[28px] border border-white/15 bg-white/10 px-10 py-12 backdrop-blur-3xl shadow-[0_20px_70px_rgba(0,0,0,0.45)]">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-300">
            Login to continue
          </p>
        </div>

        {/* Form */}
        <form className="mt-10 space-y-6" onSubmit={submitForm}>

          {/* Email */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={function(e) {
                setEmail(e.target.value)
              }}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-white placeholder:text-gray-400 outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/15 focus:ring-4 focus:ring-cyan-400/20"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={password}
              onChange={function(e) {
  
                setPassword(e.target.value)
              }}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-white placeholder:text-gray-400 outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/15 focus:ring-4 focus:ring-cyan-400/20"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-[#df125a] via-[#c30450] to-pink-600 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_35px_rgba(230,0,92,0.45)] active:scale-95"
          >
            Login
          </button>

        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-300">
          Don't have an account?
          <Link to={"/register"} className="ml-2 font-semibold text-cyan-400 hover:text-cyan-300" >Register</Link>
        </p>

      </div>

    </div>
  );
};

export default Login;