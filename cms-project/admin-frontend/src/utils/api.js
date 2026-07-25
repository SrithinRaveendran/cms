// api.js
// this is just a preconfigured axios so i dont have to write the base url every time

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// this runs before every request and adds the token automatically
// so i dont have to manually add it in every single api call
api.interceptors.request.use(function (config) {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
});

export default api;
