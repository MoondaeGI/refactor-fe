import MockAdapter from 'axios-mock-adapter';
import type { AxiosInstance } from 'axios';
import { authMockData } from './data/auth';

export function setupMocks(axiosInstance: AxiosInstance) {
  const mock = new MockAdapter(axiosInstance, { delayResponse: 300 });

  mock.onGet('/api/auth/profile').reply(200, authMockData.profile);

  mock.onAny().passThrough();
}
