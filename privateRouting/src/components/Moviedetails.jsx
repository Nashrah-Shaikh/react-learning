// import {useParams} from 'react-router'
// import  { useContext } from 'react'
// import {CastDetails} from '../context/MovieContext'
// import "../App.css";

// const Moviedetails = () => {
//    const{id}= useParams()
//    const {cast} = useContext(CastDetails)
//    console.log("cast",cast)
   
//   return (
//     <div style={{display:"flex",justifyConten:"center", flexWrap:"wrap", gap:"50px", margin:"100px"}}>
//       {cast?.map((result)=>(
//         <div style={{border:"1px solid black",borderRadius:"15px",padding:"10px", width:"500px", }}>
//             <img src={result?.profile_path} style={{width:"100%", marginLeft:"auto", marginRight:"auto", height:"500px"}}/>
//         <h3>Character:{result?.character}</h3>
//         <h3>Movie id:{result?.movie_id}</h3>
//         <h3>Real Name:{result?.original_name}</h3>
//         <h3>Popularity:{result?.popularity}</h3>
//         </div>
//       ))}
//     </div>
//   )
// }

// export default Moviedetails

import {useParams} from 'react-router'
import { useContext } from 'react';
import { CastDetails } from '../context/MovieContext';
import "../App.css";

const Moviedetails = () => {

  const { id } = useParams();
  const { cast, moviePoster } = useContext(CastDetails);

  // Convert profile path into a complete image URL
  const getImageUrl = (path) => {
    if (!path) return null;

    if (path.startsWith('http')) {
      return path;
    }

    return `https://image.tmdb.org/t/p/w500${path}`;
  };

  return (
    <div className="cast-page">

      {/* NAVIGATION BAR */}
      {/* <nav className="cast-navbar">

        

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">TV Shows</a>
          <a href="/">Movies</a>
          <a href="/">Recently Added</a>
          <a href="/">My List</a>
        </div>

        <div className="nav-right">
          <span>⌕</span>
          <span>♙</span>
        </div>

      </nav> */}


      {/* FEATURED CAST SECTION */}
      <section className="cast-hero">

        <div className="hero-content">

          

          <h1>MEET THE CAST</h1>

          <p className="hero-description">
            Discover the talented actors behind your favorite movie.
            Explore their characters, profiles and popularity.
          </p>

          <div className="hero-buttons">
            <button onClick={() => document.getElementById('cast-list')?.scrollIntoView({ behavior: 'smooth' })}>
              ▶ EXPLORE CAST
            </button>

            <button className="secondary-btn">
              MY LIST
            </button>
          </div>

        </div>

         <div className="hero-image">

            {moviePoster && (
         <img
            src={moviePoster}
            alt="Movie Poster"
         />
         )}

        </div>
      </section>


      {/* CAST SECTION */}
      <main className="cast-section" id="cast-list">

        <div className="cast-heading">

          <div className="cast-tabs">
            <span className="active-tab">CAST MEMBERS</span>
            <span>ALL ACTORS</span>
            <span>MOVIE ID: {id}</span>
          </div>

          <h2>Meet the Cast</h2>

          <p>Discover the actors and the characters they portray.</p>

        </div>


        {/* CAST CARDS */}
        <div className="cast-grid">

          {cast?.map((result, index) => (

            <div className="cast-card" key={result.id || index}>

              <div className="cast-image-container">

                {result?.profile_path ? (
                  <img
                    src={getImageUrl(result.profile_path)}
                    alt={result.original_name}
                    className="cast-image"
                  />
                ) : (
                  <div className="no-image">
                    No Image Available
                  </div>
                )}

                <span className="hd-label">HD</span>

              </div>


              <div className="cast-info">

                <h3>{result?.original_name || 'Unknown Actor'}</h3>

                <p className="character-name">
                  Character: {result?.character || 'Not Available'}
                </p>

                <p>
                  Movie ID: {result?.movie_id || id}
                </p>

                <p>
                  Popularity: {result?.popularity ?? 'N/A'}
                </p>

                <div className="cast-rating">
                  ★ ★ ★ ★ ☆
                </div>

              </div>

            </div>

          ))}

        </div>

        {(!cast || cast.length === 0) && (
          <p className="empty-cast">
            No cast members available.
          </p>
        )}

      </main>

      <footer className="cast-footer">
        Discover more movies and explore your favorite actors.
      </footer>

    </div>
  );
};

export default Moviedetails;

