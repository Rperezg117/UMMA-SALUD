import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // ajusta según tu backend Laravel
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api