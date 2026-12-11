import axios from 'axios'

const Axiosconfig = axios.create({
    baseURL:"https://todo-node-znuo.onrender.com/api"
})
Axiosconfig.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token")

if(token){
    config.headers.Authorization=`Bearer ${token}`
}
return config;
},
  (error) => {
    return Promise.reject(error);
  }
)
  


export default Axiosconfig
