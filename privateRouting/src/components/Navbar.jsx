import React, { useContext, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import { Authcontext } from '../context/Context';

const Navbar = () => {
    const [search, setSearch] = useState('');
    let location = useLocation()
    const navigate = useNavigate();
    const { setAuthUsers } = useContext(Authcontext);
    const logout = () => {
    localStorage.removeItem("token");
    setAuthUsers(false);
    navigate('/');
  };

  console.log("location path",location.pathname)
  return (
    <div>
      <nav className="navbar">

          <div className="nav-links">
            <NavLink to="/dashboard">DASHBOARD</NavLink>
            <a href="#">MOVIES</a>
            <NavLink to="/todolist">Todolist</NavLink> 
            <a href="#">KIDS</a>
          </div>

          <div className="nav-right">

            {location.pathname.includes("/dashboard")?<input
              type="text"
              className="movie-search"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />:null}

            <button
              className="logoutbtn"
              onClick={logout}
            >
              Logout
            </button>

          </div>

        </nav>
    </div>
  )
}

export default Navbar
