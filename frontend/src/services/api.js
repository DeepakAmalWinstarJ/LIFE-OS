import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const dashboardApi = {
  getSummary: (dateStr) => api.get(`/dashboard${dateStr ? `?date=${dateStr}` : ''}`),
};

export const routineApi = {
  getTasks: (dateStr) => api.get(`/routines${dateStr ? `?date=${dateStr}` : ''}`),
  createTask: (task) => api.post('/routines', task),
  updateTask: (id, task) => api.put(`/routines/${id}`, task),
  toggleTask: (id) => api.patch(`/routines/${id}/toggle`),
  deleteTask: (id) => api.delete(`/routines/${id}`),
};

export const habitApi = {
  getAll: () => api.get('/habits'),
  getLogs: (startDate, endDate) => api.get(`/habits/logs?startDate=${startDate}&endDate=${endDate}`),
  toggleHabit: (habitId, dateStr) => api.post(`/habits/${habitId}/toggle${dateStr ? `?date=${dateStr}` : ''}`),
};

export const waterApi = {
  getWater: (dateStr) => api.get(`/water${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/water/history?startDate=${startDate}&endDate=${endDate}`),
  addWater: (amountMl, dateStr) => api.post(`/water/add?amountMl=${amountMl}${dateStr ? `&date=${dateStr}` : ''}`),
  resetWater: (dateStr) => api.post(`/water/reset${dateStr ? `?date=${dateStr}` : ''}`),
};

export const studyApi = {
  getSessions: (dateStr) => api.get(`/study${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/study/history?startDate=${startDate}&endDate=${endDate}`),
  logSession: (session) => api.post('/study', session),
  deleteSession: (id) => api.delete(`/study/${id}`),
};

export const editingApi = {
  getEditing: (dateStr) => api.get(`/editing${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/editing/history?startDate=${startDate}&endDate=${endDate}`),
  saveEditing: (data) => api.post('/editing', data),
};

export const gymApi = {
  getGym: (dateStr) => api.get(`/gym${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/gym/history?startDate=${startDate}&endDate=${endDate}`),
  saveGym: (data) => api.post('/gym', data),
  deleteGym: (id) => api.delete(`/gym/${id}`),
};

export const sleepApi = {
  getSleep: (dateStr) => api.get(`/sleep${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/sleep/history?startDate=${startDate}&endDate=${endDate}`),
  saveSleep: (data) => api.post('/sleep', data),
};

export const readingApi = {
  getReading: (dateStr) => api.get(`/reading${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/reading/history?startDate=${startDate}&endDate=${endDate}`),
  saveReading: (data) => api.post('/reading', data),
};

export const moodApi = {
  getMood: (dateStr) => api.get(`/mood${dateStr ? `?date=${dateStr}` : ''}`),
  getHistory: (startDate, endDate) => api.get(`/mood/history?startDate=${startDate}&endDate=${endDate}`),
  saveMood: (data) => api.post('/mood', data),
};

export const settingsApi = {
  getSettings: () => api.get('/settings'),
  updateSettings: (settings) => api.put('/settings', settings),
};

export default api;
