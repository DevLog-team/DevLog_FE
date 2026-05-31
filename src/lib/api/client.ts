import axios from 'axios';
import { useAuthStore } from '@/store/auth';

const apiClient = axios.create({
  baseURL: typeof window === 'undefined' ? process.env.NEXT_PUBLIC_API_BASE_URL : '',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = document.cookie
      .split('; ')
      .find((row) => row.startsWith('access_token='))
      ?.split('=')[1];
    if (token) {
      config.headers.Authorization = `${token}`;
    }
  }
  return config;
});

// 동시에 여러 요청이 401을 받았을 때 reissue를 한 번만 호출하기 위한 변수
let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];

const processQueue = (token: string) => {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue = [];
};

const forceLogout = () => {
  document.cookie = 'access_token=; max-age=0; path=/';
  useAuthStore.getState().clearUser();
  window.location.href = '/login';
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // reissue 요청 자체가 401이면 리프레시 토큰도 만료 → 로그아웃
    if (originalRequest.url === '/api/reissue') {
      forceLogout();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // 이미 reissue 중이면 대기 후 새 토큰으로 재시도
      return new Promise((resolve) => {
        refreshQueue.push((token) => {
          originalRequest.headers.Authorization = token;
          resolve(apiClient(originalRequest));
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const response = await apiClient.post('/api/reissue');
      const newToken = response.headers['authorization'];
      document.cookie = `access_token=${newToken}; path=/`;
      processQueue(newToken);
      originalRequest.headers.Authorization = newToken;
      return apiClient(originalRequest);
    } catch {
      refreshQueue = [];
      forceLogout();
      return Promise.reject(error);
    } finally {
      isRefreshing = false;
    }
  },
);

export default apiClient;
