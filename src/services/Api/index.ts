import axios from 'axios';
import { getToken } from '../../handler/Token';
import ConfigSettings from '../../preference/ConfigSettings';
import type { LoginResponse } from './types';

const api = axios.create({
  baseURL: ConfigSettings.baseUrl,
  timeout: 10000,
});

api.interceptors.request.use(async config => {
  if (config.url !== '/auth/login') {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export class InvalidCredentialsError extends Error {}
export class LoginRequestError extends Error {}

export const loginUser = async (username: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>('/auth/login', { username, password });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log('Login request failed:', error.response?.status, error.code);
      if (error.response?.status === 400) {
        throw new InvalidCredentialsError();
      }
    } else {
      console.log('Login request failed');
    }
    throw new LoginRequestError();
  }
};
