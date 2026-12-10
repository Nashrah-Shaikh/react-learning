import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../Context/Authcontext'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoute = () => {
    const {isAuthenticated} = useContext(AuthContext);
    
    console.log("authenticate",isAuthenticated)

    return isAuthenticated?<Outlet />:<Navigate to ="/"/>;

};

export default PrivateRoute
