import React, { useContext } from 'react'

import { Navigate } from 'react-router'
import {Authcontext} from "../../context/Context"
import Navbar from '../../components/Navbar'

const PrivateRoute = ({children}) => {
  const {Users} = useContext(Authcontext)
    if(!Users) return <Navigate to="/" />
  return (
    <div>
      <Navbar/>
      {children}
    </div>
  )
}

export default PrivateRoute
