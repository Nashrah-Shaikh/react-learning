import {useContext, useState} from 'react'
import { useNavigate } from 'react-router'
import {Authcontext} from "../context/Context"
import axios from "axios"
import "../App.css";



const Login = () => {
  const navigate = useNavigate()
  const {setAuthUsers, setAdminUser} = useContext(Authcontext);
  const [email, setEmail]= useState("")
  const [password, setPassword]= useState("")
  
  
  const login = async(e)=>{
    e.preventDefault()
    const payload={
     email:email,
     password:password
    }

    try {
      const logininfo = await axios.post("https://todo-node-znuo.onrender.com/api/auth/login",payload)
      console.log("login info", logininfo.data.token)
      localStorage.setItem("token",logininfo.data.token)
      
    } catch (error) {
      console.log("errr", error)
      
    }
    
    setAuthUsers(true)
  //  setAdminUser(true)
    navigate('/dashboard');
    // window.location.reload()
  }
  const admin = ()=>{
   


    setAuthUsers(true)
    setAdminUser(true)
    navigate('/admin');


  }
  const signup = ()=>{
    setAuthUsers(false)
    setAdminUser(false)
    navigate('/signup');
  }
  return (
    <div className="logincomponent ">
      <div className="logincontainer" >
        <h2>Hello!</h2>
        <p className="subtitle">Sign Up to Get Started</p>
        
      
      
      <form >
        <div className="box2">
        <div className="input-box">
        {/* <label htmlFor="email">Enter Email:</label> */}
        <span><img src="mail.svg"/></span>
        <input id="email" type="email" placeholder=' Email Address' value={email} onChange={(e)=> setEmail(e.target.value)}/>
        </div>
        <div className="input-box">
          {/* <label htmlFor="password">Enter Password:</label> */}
          <span><img src="lock.svg"></img></span>
          <input id="password" type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
        </div>
        
        
        </div>
        
        
        
      </form>
      <button onClick={login}>Login</button>
      {/* <button onClick ={admin}>Admin</button> */}
      <button onClick ={signup}>Sign Up</button>

      <p className="forgot-password ">Forgot Password</p>
      </div>
      
      
      
      
      
    </div>
  )
}

export default Login
