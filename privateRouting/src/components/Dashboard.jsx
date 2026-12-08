// import React, { useContext, useEffect, useState } from 'react'
// import { Authcontext } from '../context/Context';
// import { useNavigate } from 'react-router';
// import {CastDetails} from '../context/MovieContext'

// import axios from 'axios'

// const Dashboard = () => {
//   const [show, setShow] = useState([])
//   const {setCast} = useContext(CastDetails)
//   const movielist = async()=>{
//     try {
//       const {data} = await axios.get("https://jsonfakery.com/movies/simple-paginate")
//       console.log(data.data)
//       setShow(data.data)

//     } catch (error) {
//       console.log("err", error)
      
//     }

//   }
//   const {setAuthUsers} = useContext(Authcontext);
//   const navigate = useNavigate()
//   const logout = () => {
//     localStorage.removeItem("token")
//     setAuthUsers(false)
//     navigate('/');
//     // window.location.reload()
//   }

//   const castData = (result) => {
//      console.log("castdetails",result)
//      navigate(`/moviedetails/${result?.id}`)
//      setCast(result?.casts)
     

//   }
//   useEffect (()=>{
//     movielist()
//   },[])
//   return (
//     <div className="dashboardcomponent">
//       <div className="dashboardheader">

//         <h1>Dashboard</h1>

//         <button className="logoutbtn" onClick={logout}>
//             Logout
//         </button>

//     </div>
//     <div className="searchpanel">

//         <input
//             type="text"
//             placeholder="Search your favourite movies..."
//         />

//         <button className="searchbtn">
//             Search
//         </button>

//     </div>
      
      
//       <div className="dashboardcontainer">
//         {show?.map((result)=>(
//           <div  className="moviecard"
         
//           key={result?.id}>
//             <img src={result?.poster_path} />
//             <h3 style={{color:"red"}}>Movie Name:{result?.original_title}</h3>
//             {/* <h4>release_date:{result?.release_date}</h4>
//             <h3>language:{result?.original_language}</h3> */}
//             <p>overview:{result?.overview}</p>
//             <button onClick={() => castData(result)} >CastDetails</button>
            
//           </div>
//         ))}
//       </div>
//       </div>
    
    
//   )
// }

// export default Dashboard


import React, { useContext, useEffect, useState } from 'react';
import { Authcontext } from '../context/Context';
import { NavLink, useNavigate } from 'react-router';
import { CastDetails } from '../context/MovieContext';
import axios from 'axios';

const Dashboard = () => {

  const [show, setShow] = useState([]);
  const [search, setSearch] = useState('');

  const { setCast, setMoviePoster } = useContext(CastDetails);
  const { setAuthUsers } = useContext(Authcontext);

  const navigate = useNavigate();

  // Fetch movies from API
  const movielist = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(
      "https://todo-node-znuo.onrender.com/api/movies",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setShow(data.data);

  } catch (error) {
    console.log("err", error.response?.data || error.message);
  }
};

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setAuthUsers(false);
    navigate('/');
  };

  // Navigate to movie cast details
  const castData = (result) => {
    setCast(result?.casts);
    setMoviePoster(result?.poster_path);
    navigate(`/moviedetails/${result?.id}`);
  };

  // Fetch movies when component loads
  useEffect(() => {
    movielist();
  }, []);

  // Featured movie
  const featuredMovie = show[0];

  // Filter movies according to search
  const filteredMovies = show.filter((movie) =>
    movie.original_title
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // Show all movies when searching.
  // Otherwise, exclude the featured movie from the list.
  const moviesToShow = search
    ? filteredMovies
    : show.slice(1);

  const heroImage =
    featuredMovie?.backdrop_path ||
    featuredMovie?.poster_path;

  return (

    <div
  className="dashboardcomponent"
  style={{
    '--movie-backdrop': heroImage
      ? `url("${heroImage}")`
      : 'none'
  }}
>

      <div className="dashboard-container">

        {/* NAVIGATION BAR */}

        {/* <nav className="navbar">

          <div className="nav-links">
            <a href="#">DASHBOARD</a>
            <a href="#">MOVIES</a>
            <a ><NavLink to="/todolist">Todolist</NavLink> </a>
            <a href="#">KIDS</a>
          </div>

          <div className="nav-right">

            <input
              type="text"
              className="movie-search"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="logoutbtn"
              onClick={logout}
            >
              Logout
            </button>

          </div>

        </nav> */}


        {/* FEATURED MOVIE SECTION */}

        {featuredMovie && (

          <section className="featured-movie">

            <div className="movie-info">

              <h1>
                {featuredMovie.original_title}
              </h1>

              <p className="movie-details">
                {featuredMovie.release_date}
                <span>
                  {featuredMovie.original_language?.toUpperCase()}
                </span>
              </p>

              <p className="featured-overview">
                {featuredMovie.overview}
              </p>

              <div className="movie-buttons">

                <button
                  className="play-btn"
                  onClick={() => castData(featuredMovie)}
                >
                  VIEW DETAILS
                </button>

                <button
                  className="add-btn"
                  onClick={() => castData(featuredMovie)}
                >
                  +
                </button>

              </div>

            </div>

          </section>

        )}


        {/* MOVIE POSTER SECTION */}

        <section className="movie-list-section">

          <h3>
            {search ? "SEARCH RESULTS" : "MY LIST"}
          </h3>

          <div className="movie-list">

            {moviesToShow.map((result) => (

              <div
                className="movie-card"
                key={result.id}
                onClick={() => castData(result)}
              >

                <img
                  src={result.poster_path}
                  alt={result.original_title}
                />

              </div>

            ))}

            {moviesToShow.length === 0 && (
              <p className="no-movies">
                No movies found.
              </p>
            )}

          </div>

        </section>

      </div>

    </div>
  );
};

export default Dashboard;

