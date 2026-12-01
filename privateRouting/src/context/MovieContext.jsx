import { createContext, useState} from "react";

export const CastDetails = createContext()

export const DetailsProvider = ({children})=>{
const [cast, setCast]= useState() 
const [moviePoster, setMoviePoster] = useState('');
const obj={
    setCast,
    cast,
    moviePoster,
    setMoviePoster
}
    return <CastDetails.Provider  value={obj}>{children}</CastDetails.Provider>
}