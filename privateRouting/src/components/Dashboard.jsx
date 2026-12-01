import React, { useContext, useEffect, useState } from 'react'
import { Authcontext } from '../context/Context';
import { useNavigate } from 'react-router';
import {CastDetails} from '../context/MovieContext'

import axios from 'axios'

const Dashboard = () => {
  const [show, setShow] = useState([])
  const {setCast} = useContext(CastDetails)
  const movielist = async()=>{
    try {
      const {data} = await axios.get("https://jsonfakery.com/movies/simple-paginate")
      console.log(data.data)
      setShow(data.data)

    } catch (error) {
      console.log("err", error)
      
    }

  }
  const {setAuthUsers} = useContext(Authcontext);
  const navigate = useNavigate()
  const logout = () => {
    localStorage.removeItem("token")
    setAuthUsers(false)
    navigate('/');
    // window.location.reload()
  }

  const castData = (result) => {
     console.log("castdetails",result)
     navigate(`/moviedetails/${result?.id}`)
     setCast(result?.casts)
     

  }
  useEffect (()=>{
    movielist()
  },[])
  return (
    <div className="dashboardcomponent">
      <div className="dashboardheader">

        <h1>Dashboard</h1>

        <button className="logoutbtn" onClick={logout}>
            Logout
        </button>

    </div>
    <div className="searchpanel">

        <input
            type="text"
            placeholder="Search your favourite movies..."
        />

        <button className="searchbtn">
            Search
        </button>

    </div>
      
      
      <div className="dashboardcontainer">
        {show?.map((result)=>(
          <div  className="moviecard"
         
          key={result?.id}>
            <img src={result?.poster_path} />
            <h3 style={{color:"red"}}>Movie Name:{result?.original_title}</h3>
            {/* <h4>release_date:{result?.release_date}</h4>
            <h3>language:{result?.original_language}</h3> */}
            <p>overview:{result?.overview}</p>
            <button onClick={() => castData(result)} >CastDetails</button>
            
          </div>
        ))}
      </div>
      </div>
    
    
  )
}

export default Dashboard
