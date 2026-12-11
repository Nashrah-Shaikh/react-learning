import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { AuthContext } from '../Context/Authcontext'
import  axios  from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate();
  const {login} = useContext(AuthContext)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const loginhandle =async(e)=>{
    e.preventDefault()
    const payload = {
      email: email,
      password: password
    }
    try {
      const {data} =await axios.post("https://todo-node-znuo.onrender.com/api/auth/login",payload)
      login(data.token)
      navigate("/dashboard")

      
    } catch (error) {
       
    }
  }
  return (
    <div>

      

      <div className="login-container">
  <form onSubmit={loginhandle} className="login-form">

    <h2>Login</h2>

    <div className="form-group">
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>

    <div className="form-group">
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>

    <button type="submit" className="login-btn">
      Login
    </button>

  </form>
</div>

    </div>

  )
}

export default Login
