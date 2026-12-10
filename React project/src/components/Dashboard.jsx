import React from 'react'
import { useState, useContext, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/Authcontext'


const Dashboard = () => {
  const {token, logout}= useContext(AuthContext)
  const navigate = useNavigate()
  const [movie, setMovie]= useState([])

  const moviedata = async ()=>{
    try {
      const {data} = await axios.get("https://todo-node-znuo.onrender.com/api/movies",
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      )
      setMovie(data.data)
      console.log(data)
    } catch (error) {
      console.log("geterror", error)
    }

  }
  const logouthandle = ()=>{
    logout();
    navigate("/", {replace:true});
  }
  useEffect(()=>{
    moviedata()
  },[])
  return (
    <div>

      <h1>Movie Dashboard</h1>

      <button onClick={logouthandle} className="login-btn">
        Logout
      </button>

      {movie?.map((result) => (

        <div key={result?.id}>
          <h2>{result?.original_title}</h2>
        </div>

      ))}

    </div>

  )
}

export default Dashboard
