
import axios from "axios";

const Api = axios.create({
  baseURL: "https://todo-node-znuo.onrender.com/api"
});

Api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default Api;
