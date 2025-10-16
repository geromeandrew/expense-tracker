import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface User {
  id: number;
  email: string;
  username: string;
  created_at: string;
}

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
  user_id: number;
}

export interface ExpenseCreate {
  title: string;
  amount: number;
  category: string;
  description?: string;
  date?: string;
}

export interface ExpenseSummary {
  total: number;
  count: number;
  daily_average: number;
  period: string;
  by_category: Array<{ category: string; total: number; count: number }>;
}

export interface ExpenseTrends {
  monthly: Array<{ year: number; month: number; total: number; count: number }>;
  daily: Array<{ date: string; total: number; count: number }>;
}

export interface ExpenseComparison {
  this_week: number;
  last_week: number;
  week_change: number;
  this_month: number;
  last_month: number;
  month_change: number;
}

export const authApi = {
  register: async (email: string, username: string, password: string) => {
    const response = await api.post<User>('/auth/register', {
      email,
      username,
      password,
    });
    return response.data;
  },

  login: async (username: string, password: string) => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await api.post<{ access_token: string; token_type: string }>(
      '/auth/login',
      formData
    );
    return response.data;
  },

  getMe: async () => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },
};

export const expenseApi = {
  getAll: async () => {
    const response = await api.get<Expense[]>('/expenses');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Expense>(`/expenses/${id}`);
    return response.data;
  },

  create: async (expense: ExpenseCreate) => {
    const response = await api.post<Expense>('/expenses', expense);
    return response.data;
  },

  update: async (id: number, expense: Partial<ExpenseCreate>) => {
    const response = await api.put<Expense>(`/expenses/${id}`, expense);
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/expenses/${id}`);
  },

  getSummary: async (period?: string) => {
    const params = period ? { period } : {};
    const response = await api.get<ExpenseSummary>('/expenses/stats/summary', { params });
    return response.data;
  },

  getTrends: async () => {
    const response = await api.get<ExpenseTrends>('/expenses/stats/trends');
    return response.data;
  },

  getComparison: async () => {
    const response = await api.get<ExpenseComparison>('/expenses/stats/comparison');
    return response.data;
  },
};

export default api;
