import { logger } from '../utils';

// 재연결 옵션
interface ReconnectOptions {
  maxAttempts: number;
  delay: number;
  onReconnect?: (attempt: number) => void;
}

const KNOWN_EVENTS = ['notificationList', 'notification', 'heartbeat', 'rerender', 'close', 'logout'] as const;

interface SSEPayload {
  event: string;
  data: unknown;
}

const parseEventData = (raw: string): unknown => {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
};

const buildPayload = (event: string, raw: string): SSEPayload => ({
  event,
  data: parseEventData(raw),
});

export const createEventSource = (url: string, onMessage: (data: unknown) => void): EventSource => {
  const eventSource = new EventSource(url, {
    withCredentials: true,
  });

  const handleMessage = (payload: SSEPayload) => {
    logger.sse('메시지 수신', payload);
    onMessage(payload);
  };

  eventSource.onmessage = event => {
    handleMessage(buildPayload('message', event.data));
  };

  KNOWN_EVENTS.forEach(eventName => {
    eventSource.addEventListener(eventName, e => {
      const messageEvent = e as MessageEvent<string>;
      handleMessage(buildPayload(eventName, messageEvent.data));
    });
  });

  eventSource.onopen = () => {
    logger.sse('SSE 연결 성공');
  };

  eventSource.onerror = error => {
    logger.error('SSE 연결 오류', error);
  };

  return eventSource;
};

// 재연결 로직 포함 (별도 함수)
export const createReconnectHandler = (url: string, onMessage: (data: unknown) => void, options: ReconnectOptions) => {
  let reconnectAttempts = 0;
  let eventSource: EventSource | null = null;

  const connect = () => {
    eventSource = createEventSource(url, onMessage);

    const originalOnError = eventSource.onerror;
    eventSource.onerror = error => {
      originalOnError?.call(eventSource as EventSource, error);

      if (reconnectAttempts < options.maxAttempts) {
        reconnectAttempts++;
        logger.sse(`재연결 시도 ${reconnectAttempts}/${options.maxAttempts}`);
        options.onReconnect?.(reconnectAttempts);

        setTimeout(() => {
          connect();
        }, options.delay);
      } else {
        logger.error('최대 재연결 시도 횟수 초과');
      }
    };
  };

  connect();
  return () => eventSource?.close();
};