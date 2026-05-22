import axios from 'axios';
import React from 'react'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export async function getRecommendation(payload) {
  const { data } = await api.post('/recommendations', payload);
  return data;
}

export async function sendChatMessage(message, context = {}) {
  const { data } = await api.post('/chat', { message, context });
  return data;
}

export async function getDashboard() {
  const { data } = await api.get('/dashboard');
  return data;
}

export async function createLead(payload) {
  const { data } = await api.post('/leads', payload);
  return data;
}
