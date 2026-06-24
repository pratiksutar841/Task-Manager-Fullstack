import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTasks = async (status) => {
  const params = {};
  if (status && status !== 'all') {
    params.status = status;
  }
  const response = await apiClient.get('/tasks/', { params });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await apiClient.post('/tasks/', taskData);
  return response.data;
};

export const updateTaskStatus = async (id, statusValue) => {
  const response = await apiClient.patch(`/tasks/${id}/`, { status: statusValue });
  return response.data;
};

export default apiClient;
