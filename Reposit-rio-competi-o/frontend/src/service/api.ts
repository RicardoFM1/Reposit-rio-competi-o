/// <reference types="vite/client" />

import axios from "axios"
import { toast } from "react-toastify";

const Api = axios.create({
    baseURL: import.meta.env.REACT_API_URL || 'http://localhost:3000',
    headers: { 'Content-Type': 'application/json' }
})

Api.interceptors.request.use(config => {

    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})



Api.interceptors.response.use(response => {
    return response
}, (error) => {
    if (error.code === 'ERR_NETWORK') {
        toast.error("Sem conexão com a API")
    }

    return Promise.reject(error)
}
)

export default Api;

