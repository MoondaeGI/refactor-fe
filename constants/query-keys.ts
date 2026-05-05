export const QUERY_KEYS = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  dashboard: {
    stats: ['dashboard', 'stats'] as const,
  },
  leaks: {
    list: (filters?: unknown) => ['leaks', 'list', filters] as const,
    detail: (id: string) => ['leaks', 'detail', id] as const,
  },
  detects: {
    list: (filters?: unknown) => ['detects', 'list', filters] as const,
    detail: (id: string) => ['detects', 'detail', id] as const,
  },
  violations: {
    list: (filters?: unknown) => ['violations', 'list', filters] as const,
    detail: (id: string) => ['violations', 'detail', id] as const,
  },
  policy: {
    list: (filters?: unknown) => ['policy', 'list', filters] as const,
    detail: (id: string) => ['policy', 'detail', id] as const,
  },
  admins: {
    list: (filters?: unknown) => ['admins', 'list', filters] as const,
    detail: (id: string) => ['admins', 'detail', id] as const,
  },
  settings: {
    detail: ['settings', 'detail'] as const,
    jobList: ['settings', 'jobList'] as const,
    departmentList: ['settings', 'departmentList'] as const,
    ipRangeList: ['settings', 'ipRangeList'] as const,
  },
  queueMonitor: {
    status: ['queueMonitor', 'status'] as const,
  },
} as const;
