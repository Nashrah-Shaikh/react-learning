import React from 'react'
import {Routes, Route, Navigate} from "react-router-dom"
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import PrivateRoute from './Routing/PrivateRoute'
import Castdetails from './components/Castdetails'
import Todolist from './components/Todolist'
import "./App.css";
import PublicRoute from './Routing/PublicRoute'


const App = () => {
  return (
    <div>
        <Routes>
          <Route element={<PublicRoute/>}>
            <Route path="/" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>

          </Route>
          
        <Route element={<PrivateRoute/>}>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/castdetails" element={<Castdetails/>}/>
            <Route path="/todolist" element={<Todolist/>}/>
            </Route>
            
            
          

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </div>
  )
}

export default App
