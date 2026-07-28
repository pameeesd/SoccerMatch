import axios from 'axios';
import { Session } from '../data/Session';

export const apiClient = axios.create({
  baseURL: 'https://soccermaster-api.onrender.com',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (Session.token && config.headers) {
      config.headers.Authorization = `Bearer ${Session.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
