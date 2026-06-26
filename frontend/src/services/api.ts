import axios from 'axios';

const API_URL = 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to attach Authorization header automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('leadpilot_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercept responses to handle 401 unauth token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('leadpilot_token');
      localStorage.removeItem('leadpilot_user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// API Endpoints
export const authApi = {
  login: async (formData: FormData) => {
    const response = await api.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  },
  signup: async (data: any) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  updateMe: async (data: any) => {
    const response = await api.put('/auth/me', data);
    return response.data;
  },
  getAllUsers: async () => {
    const response = await api.get('/auth/users');
    return response.data;
  },
<<<<<<< HEAD
  createUser: async (data: { name: string; email: string; role: string; password?: string }) => {
    const response = await api.post('/auth/users', data);
    return response.data;
  },
=======
>>>>>>> origin/main
};

export const leadsApi = {
  getAll: async () => {
    const response = await api.get('/leads/');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/leads/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/leads/', data);
    return response.data;
  },
  update: async (id: number, data: any) => {
    const response = await api.put(`/leads/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },
};

export const conversationsApi = {
  getTimeline: async (leadId: number) => {
    const response = await api.get(`/conversations/${leadId}`);
    return response.data;
  },
  getActivities: async (leadId: number) => {
    const response = await api.get(`/conversations/${leadId}/activities`);
    return response.data;
  },
  getAllActivities: async () => {
    const response = await api.get('/conversations/activities/all');
    return response.data;
  },
  sendMessage: async (leadId: number, message: string) => {
    const response = await api.post('/conversations/', { lead_id: leadId, message, sender: 'Executive' });
    return response.data;
  },
};

export const aiApi = {
  generateFollowup: async (leadId: number) => {
    const response = await api.post(`/ai/generate-followup/${leadId}`);
    return response.data;
  },
  summarize: async (leadId: number) => {
    const response = await api.post(`/ai/summarize/${leadId}`);
    return response.data;
  },
  reScore: async (leadId: number) => {
    const response = await api.post(`/ai/re-score/${leadId}`);
    return response.data;
  },
};

export const sheetsApi = {
  sync: async () => {
    const response = await api.post('/sheets/sync');
    return response.data;
  },
};

export const whatsappApi = {
  sendTemplate: async (leadId: number, templateName: string) => {
    const response = await api.post(`/whatsapp/send-template?lead_id=${leadId}&template_name=${templateName}`);
    return response.data;
  },
  simulateIncoming: async (phone: string, message: string) => {
    const response = await api.post(`/whatsapp/simulate-incoming?phone=${encodeURIComponent(phone)}&message=${encodeURIComponent(message)}`);
    return response.data;
  },
<<<<<<< HEAD
  getTemplates: async () => {
    const response = await api.get('/whatsapp/templates');
    return response.data;
  },
  getStatus: async () => {
    const response = await api.get('/whatsapp/status');
    return response.data;
  },
=======
>>>>>>> origin/main
};

export const notificationsApi = {
  getAll: async () => {
    const response = await api.get('/notifications/');
    return response.data;
  },
  markRead: async (id: number) => {
    const response = await api.put(`/notifications/${id}`, { status: 'Read' });
    return response.data;
  },
  markAllRead: async () => {
    const response = await api.put('/notifications/mark-all-read');
    return response.data;
  },
};
