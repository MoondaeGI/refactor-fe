import { api } from '../configs/api.config';
import { Common } from '../types';
import { ApiCall, createApiCall } from '../../types/api.type';
import { toParams } from '../utils';

export const CommonAPI = {
  getDepartmentList: (): ApiCall<string[]> => createApiCall(() => api.get<string[]>('/api/common/department')),

  searchDepartment: (params?: { departmentName?: string }): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/common/department/search', toParams(params))),

  createDepartment: (body: { name: string }): ApiCall<null> => createApiCall(() => api.post<null>('/api/common/department', body)),

  deleteDepartment: (name: string): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/common/department/${encodeURIComponent(name)}`)),

  getJobList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/common/job')),
  searchJob: (params?: { jobName?: string }): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/common/job/search', toParams(params))),

  createJob: (body: { name: string }): ApiCall<null> => createApiCall(() => api.post<null>('/api/common/job', body)),

  deleteJob: (name: string): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/common/job/${encodeURIComponent(name)}`)),

  getLicenseExpiry: (): ApiCall<{ expiredDate: string; daysRemaining: number | null }> =>
    createApiCall(() => api.get<{ expiredDate: string; daysRemaining: number | null }>('/api/common/license-expiry')),
};