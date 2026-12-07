import {useContext, useState} from 'react'
import { useNavigate } from 'react-router'
import {Authcontext} from "../context/Context"
import { ToastContainer, toast } from "react-toastify";
import axios from "axios"

const Signup = () => {
  const navigate = useNavigate()
  const {setAuthUsers, setAdminUser} = useContext(Authcontext);
  const [email, setEmail]= useState("")
  const [password, setPassword]= useState("")
  const [name, setName]= useState("")
  const signup =async (e)=>{
    e.preventDefault()
    const payload={
      name:name,
      email:email,
      password:password

    }
    try {
      const info = await axios.post("https://todo-node-znuo.onrender.com/api/auth/signup",payload)
      console.log ("signup",info)
      // alert("Please verify your email before logging in. A new verification email has been sent.")
      // toast("Please verify your email before logging in. A new verification email has been sent.")
    } catch (error) {
      console.log("sign up error", error)
      toast("Please verify your email before logging in. A new verification email has been sent.")
      
    }
    setAuthUsers(false)
    setAdminUser(false)
    navigate('/');
  }

  return (
    <div className="signupcomponent">
      <div className="signupcontainer">
        <h2>Sign up!</h2>
      <form onSubmit={signup}>
        <div className="input-box">
          {/* <label htmlFor="name">Name:</label> */}
          <input id="name" type="text" placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)}/>
        </div>
        <div className="input-box">
          {/* <label htmlFor="emai">Email:</label> */}
          <span><img src="mail.svg"/></span>
          <input id="email" type="email" placeholder='Enter Your Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className="input-box">
          {/* <label htmlFor="passwod">Password:</label> */}
          <span><img src="lock.svg"></img></span>
          <input id="password" type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div>
          <button>Sign up</button>
        </div>
      </form>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Signup
