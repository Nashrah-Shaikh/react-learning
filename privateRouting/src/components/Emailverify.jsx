import axios from 'axios'
import React, { useEffect } from 'react'
import { useParams } from 'react-router'

const Emailverify = () => {
    const {token} = useParams()
    const getverify =async()=>{
        
        try {
            const email = await axios.get(`https://todo-node-znuo.onrender.com/api/auth/verify-email/${token}`)
            
        } catch (error) {
            console.log("errorverify", error)
            
        }
    }
    useEffect(()=>{
         getverify()
    },[])
  return (
    <div>
      email verify
    </div>
  )
}

export default Emailverify
