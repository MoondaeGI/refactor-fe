import axios, { AxiosRequestConfig, AxiosInstance, AxiosResponse } from 'axios';
import { envConfig } from './env.config';
import { transformResponse, transformError } from '../utils/api';
import { ErrorResponse, Response } from '../types/data/common.type';
import { createEventSource } from './sse.config';
import { logger } from '../utils/logger';

// 하나의 클라이언트
const client = axios.create({
  baseURL: envConfig.API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response 인터셉터
client.interceptors.response.use(
  response => {
    // Blob은 response 그대로 반환 (AxiosResponse<Blob> 형태)
    if (response.config.responseType === 'blob') {
      return response;
    }

    // JSON: 표준 변환하여 response.data를 Response<T>로 설정
    const result = transformResponse(response.data);
    logger.api('응답 성공', { url: response.config.url, data: result });

    // ApiClient 인터페이스에 맞춰 Response<T>만 반환
    // 타입 캐스팅: AxiosResponse를 Response<T>로 변환
    return result as any;
  },
  error => {
    // 에러는 항상 표준 Response<string> 형태로 변환
    const transformedError: ErrorResponse = transformError(error);
    const { resultCode, data } = transformedError;

    logger.error('API 에러', { resultCode, message: data });

    // 여기서는 정책 수행하지 않음
    return Promise.reject(transformedError);
  }
);

// Axios 클라이언트를 래핑하여 Promise<Response<T>>를 반환하도록 타입 정의
export interface ApiClient {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Response<T>>;
  post<T = unknown>(url: string, data?: any, config?: AxiosRequestConfig): Promise<Response<T>>;
  put<T = unknown>(url: string, data?: any, config?: AxiosRequestConfig): Promise<Response<T>>;
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Response<T>>;
  patch<T = unknown>(url: string, data?: any, config?: AxiosRequestConfig): Promise<Response<T>>;
  // Blob 응답용 (AxiosResponse 그대로 반환)
  get(url: string, config: AxiosRequestConfig & { responseType: 'blob' }): Promise<AxiosResponse<Blob>>;
  post(url: string, data?: any, config?: AxiosRequestConfig & { responseType?: 'blob' }): Promise<AxiosResponse<Blob> | Response<unknown>>;
}

// 타입 캐스팅으로 api 클라이언트를 ApiClient로 래핑
export const api = client as unknown as ApiClient & AxiosInstance;

if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { setupMocks } = require('@/mocks');
  setupMocks(client);
}

// 특수 요청 헬퍼
export const apiRequest = {
  // Multipart 업로드
  uploadMultipart: (url: string, formData: FormData, config?: AxiosRequestConfig) => {
    logger.api('Multipart 업로드', { url });
    return api.post(url, formData, {
      ...config,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // 파일 다운로드
  downloadFile: async (url: string, filename: string) => {
    logger.api('파일 다운로드', { url, filename });
    const response = await (api as AxiosInstance).get<Blob>(url, { responseType: 'blob' });
    const blob = response.data;

    // 서버에서 제공하는 파일명 확인
    const contentDisposition = response.headers['content-disposition'];
    const serverFilename = contentDisposition?.split('filename=')[1]?.replace(/"/g, '');
    const finalFilename = serverFilename || filename;

    // 다운로드 실행
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = finalFilename;
    link.click();
    window.URL.revokeObjectURL(link.href);
  },

  // SSE 연결 (고정 URL: /sse/admin/subscribe)
  createSSE: (onMessage: (data: unknown) => void) => {
    const url = `${api.defaults.baseURL ?? ''}/api/sse/admin/subscribe`;
    logger.sse('SSE 연결 시작', url);
    return createEventSource(url, onMessage);
  },
};