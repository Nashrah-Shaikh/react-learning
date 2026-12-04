import React from 'react'
import {Routes, Route} from 'react-router'
import PublicRoute from './Routing/PublicRouting'
import PrivateRoute from './Routing/PrivateRouting'
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Todolist from "./components/Todolist";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<PublicRoute><Login/></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup/></PublicRoute>}/>
        <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>}/>
        <Route path="/todolist" element={<PrivateRoute><Todolist/></PrivateRoute>}/>
      </Routes>
      
    </div>
  )
}

export default App
