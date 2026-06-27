import axios from 'axios'

const api = axios.create({
  baseURL: 'https://reqres.in',
  headers: {
    'x-api-key': 'free_user_3F7dGATLn3fzI05Et5E4VAgMF2x'
  }
})

export default api