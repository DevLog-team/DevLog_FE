import apiClient from '@/lib/api/client';
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth';

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await apiClient.post('/api/login', data);
  const accessToken = response.headers['authorization'];
  if (!accessToken) throw new Error('No access token in response');
  return { accessToken, user: response.data.body };
}

export async function register(data: RegisterRequest): Promise<void> {
  await apiClient.post('/api/signup', data);
}

export async function logout(): Promise<void> {
  await apiClient.post('/api/logout');
}