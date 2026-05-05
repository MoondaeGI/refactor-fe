// 개발 환경 로거
const isDev = process.env.NODE_ENV === 'development';

export const logger = {
  api: (message: string, data?: unknown) => {
    if (isDev) {
      console.log(`[API] ${message}`, data);
    }
  },
  
  sse: (message: string, data?: unknown) => {
    if (isDev) {
      console.log(`[SSE] ${message}`, data);
    }
  },
  
  error: (message: string, error?: unknown) => {
    console.error(`[ERROR] ${message}`, error);
  },
  
  info: (message: string, data?: unknown) => {
    if (isDev) {
      console.info(`[INFO] ${message}`, data);
    }
  },
};