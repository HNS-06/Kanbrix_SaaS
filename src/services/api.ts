import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_URL, withCredentials: true });

// Attach JWT from localStorage on every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Auto-logout on 401
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    },
);

export default api;

// ------ Auth ------
export const login = (email: string, password: string) => api.post('/auth/login', { email, password });
export const signup = (name: string, email: string, password: string) => api.post('/auth/signup', { name, email, password });
export const getMe = () => api.get('/auth/me');

// ------ Projects ------
export const getProjects = () => api.get('/projects');
export const createProject = (data: any) => api.post('/projects', data);
export const updateProject = (id: string, d: any) => api.patch(`/projects/${id}`, d);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);

// ------ Tasks ------
export const getTasks = (projectId?: string) => api.get('/tasks', { params: { projectId } });
export const createTask = (data: any) => api.post('/tasks', data);
export const updateTask = (id: string, d: any) => api.patch(`/tasks/${id}`, d);
export const deleteTask = (id: string) => api.delete(`/tasks/${id}`);
export const getTaskStats = () => api.get('/tasks/stats/summary');

// ------ Analytics ------
export const getDashboard = () => api.get('/analytics/dashboard');
