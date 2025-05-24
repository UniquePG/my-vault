// src/lib/axios.ts
'use client'
import axios from 'axios';
import { getToken } from './utils';

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  console.log("token", token);
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Can add global error handling here
    return Promise.reject(error.response?.data || 'Something went wrong');
  }
);

export default axiosClient;
