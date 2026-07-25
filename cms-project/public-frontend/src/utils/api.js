// api.js
// public frontend doesnt need auth token, just calls the public endpoints

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;
