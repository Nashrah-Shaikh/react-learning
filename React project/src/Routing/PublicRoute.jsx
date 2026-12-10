import React from 'react'
import { useContext } from 'react';
import { AuthContext } from '../Context/Authcontext';
import { Navigate, Outlet } from 'react-router-dom';

const PublicRoute = () => {

  const { isAuthenticated } = useContext(AuthContext);

  return !isAuthenticated
    ? <Outlet />
    : <Navigate to="/dashboard" replace />;

};

export default PublicRoute;

