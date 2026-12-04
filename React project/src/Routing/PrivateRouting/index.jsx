import React, { useContext } from 'react'

import { Navigate } from 'react-router'
import {Authcontext} from "../../Context/Context"

const PrivateRoute = ({children}) => {
  const {Users} = useContext(Authcontext)
    if(!Users) return <Navigate to="/" />
  return (
    <div>
      {children}
    </div>
  )
}

export default PrivateRoute
