import { api, apiRequest } from '../../configs/api.config';
import { Auth, Admin, Common, Detect, Notification, Leak, Policy, TableSetting, Dashboard } from '../../types';
import { ApiCall, ApiCallBlob, ApiCallMultipart, createApiCall, createApiCallBlob, createApiCallMultipart } from '../../types/api.type';
/**
 * AInspector API 함수 모음
 *
 * 모든 API 함수는 useApiRequest를 통해서만 호출해야 합니다.
 * 직접 호출하거나 타입 캐스팅으로 우회하는 것은 금지됩니다.
 *
 * @example
 * ```ts
 * const { run, runBlob, runMultipart } = useApiRequest();
 *
 * // 표준 Response<T> 처리
 * const data = await run(AuthAPI.signIn(body));
 *
 * // Blob 응답 처리
 * const blob = await runBlob(DetectsAPI.excelDownload());
 *
 * // Multipart 업로드 처리
 * await runMultipart(DetectsAPI.excelUpload(file));
 * ```
 */

// 공통 헬퍼: 쿼리 파라미터 구성
const toParams = (params?: Record<string, any>) => ({ params });

// ===================== Auth =====================
export const AuthAPI = {
  // 로그인
  signIn: (body: Auth.LoginRequest): ApiCall<Auth.LoginResponse> => createApiCall(() => api.post<Auth.LoginResponse>('/api/auth/sign-in', body)),
  // 2FA 인증
  verify2FA: (body: Auth.TwoFactorVerifyRequest): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/verify-2fa', body)),
  // 로그아웃
  signOut: (): ApiCall<void> => createApiCall(() => api.get<void>('/api/auth/sign-out')),
  // 프로필 조회
  getProfile: (): ApiCall<Auth.UserProfileResponse> => createApiCall(() => api.get<Auth.UserProfileResponse>('/api/auth/profile')),
  // 토큰 갱신 (세션 연장)
  refresh: (): ApiCall<{ accessTokenExpiresInMinutes: number }> => createApiCall(() => api.get<{ accessTokenExpiresInMinutes: number }>('/api/auth/refresh')),
  // 회원가입
  signUp: (body: Auth.SignUpRequest): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/sign-up', body)),
  // 이메일 중복 확인
  emailCheck: (params: { email: string }): ApiCall<boolean> => createApiCall(() => api.get<boolean>('/api/auth/email-check', toParams(params))),
  // 비밀번호 확인
  passwordCheck: (body: Auth.PasswordCheckRequest): ApiCall<boolean> => createApiCall(() => api.post<boolean>('/api/auth/password-check', body)),
  // 이메일 변경
  emailChange: (body: Auth.EmailChangeRequest): ApiCall<boolean> => createApiCall(() => api.put<boolean>('/api/auth/email-change', body)),
  // 비밀번호 변경
  passwordChange: (body: Auth.PasswordChangeRequest): ApiCall<void> => createApiCall(() => api.put<void>('/api/auth/password-change', body)),
  // 프로필 업데이트
  updateProfile: (body: Auth.AuthUpdateRequest): ApiCall<void> => createApiCall(() => api.put<void>('/api/auth', body)),
  // 비밀번호 재설정 요청
  requestPasswordReset: (body: Auth.PasswordResetRequest): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/password-reset/request', body)),
  // 비밀번호 재설정 검증
  verifyResetCode: (body: Auth.PasswordResetVerify): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/password-reset/verify', body)),
  // 이메일 변경 인증코드 발송
  requestEmailVerification: (body: Auth.EmailVerificationRequest): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/email-verification/request', body)),
  // 이메일 변경 인증코드 검증
  verifyEmailVerification: (body: Auth.EmailVerificationVerify): ApiCall<void> => createApiCall(() => api.post<void>('/api/auth/email-verification/verify', body)),
};

// ===================== Admins =====================
export const AdminsAPI = {
  // 관리자 목록 조회
  getAdminList: (params?: Common.PaginationRequest): ApiCall<Common.PaginatedResponse<Admin.AdminDto[]>> =>
    createApiCall(() => api.get<Common.PaginatedResponse<Admin.AdminDto[]>>('/api/admins', toParams(params))),
  // 관리자 검색
  searchAdmin: (body: Record<string, any>, params?: Common.PaginationRequest): ApiCall<Common.PaginatedResponse<Admin.AdminDto[]>> =>
    createApiCall(() => api.post<Common.PaginatedResponse<Admin.AdminDto[]>>('/api/admins/search', body, toParams(params))),
  // 관리자 IP 범위 목록 조회
  getAdminIpRangeList: (): ApiCall<Admin.AdminIpRangeDto[]> => createApiCall(() => api.get<Admin.AdminIpRangeDto[]>('/api/admins/ip-ranges')),
  // 관리자 상세 조회
  getAdmin: (id: number): ApiCall<Admin.AdminDto> => createApiCall(() => api.get<Admin.AdminDto>(`/api/admins/${id}`)),
  // 관리자 업데이트
  updateAdmin: (id: number, body: Admin.AdminUpdateRequest): ApiCall<void> => createApiCall(() => api.put<void>(`/api/admins/${id}`, body)),
  // 관리자 생성
  createAdmin: (body: Admin.AdminCreateRequest): ApiCall<void> => createApiCall(() => api.post<void>('/api/admins/create', body)),
  // 관리자 삭제
  deleteAdmin: (id: number): ApiCall<void> => createApiCall(() => api.delete<void>(`/api/admins/${id}`)),
};

// ===================== Detects =====================
export const DetectsAPI = {
  // 탐지 PC 목록 조회
  getDetectPcList: (params?: Common.PaginationRequest): ApiCall<Common.PaginatedResponse<Detect.DetectPc[]>> =>
    createApiCall(() => api.get<Common.PaginatedResponse<Detect.DetectPc[]>>('/api/detects', toParams(params))),
  // 탐지 PC 검색
  searchDetectPcList: (body?: Record<string, any>, params?: Common.PaginationRequest): ApiCall<Common.PaginatedResponse<Detect.DetectPc[]>> =>
    createApiCall(() => api.post<Common.PaginatedResponse<Detect.DetectPc[]>>('/api/detects/search', body ?? {}, toParams(params))),
  // 탐지 PC 상세 조회
  getDetectPc: (id: number | string): ApiCall<Detect.DetectPc> => createApiCall(() => api.get<Detect.DetectPc>(`/api/detects/${id}`)),
  // 탐지 PC 업데이트
  updateDetectPc: (id: number | string, body: Detect.DetectUpdateRequest): ApiCall<void> => createApiCall(() => api.put<void>(`/api/detects/${id}`, body)),
  // 탐지 PC 설정 업데이트
  updateDetectPcSetting: (id: string, body: Detect.DetectUpdateSettingRequest): ApiCall<void> => createApiCall(() => api.put<void>(`/api/detects/setting/${id}`, body)),
  // 탐지 PC 엑셀 업로드 (기존 excel-upload)
  excelUpload: (file: File): ApiCallMultipart => {
    const form = new FormData();
    form.append('file', file);
    return createApiCallMultipart(() => apiRequest.uploadMultipart('/api/detects/excel-upload', form));
  },
  // 탐지 PC 엑셀 업로드 (pc_guid 기준 수정)
  excelUpdate: (file: File): ApiCall<Detect.ExcelImportResult> =>
    createApiCall(() => {
      const form = new FormData();
      form.append('file', file);
      return api.post<Detect.ExcelImportResult>('/api/detects/excel-update', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }),
  // 탐지 PC 엑셀 다운로드
  excelDownload: (body?: Record<string, any>): ApiCallBlob => createApiCallBlob(() => (api as any).post('/api/detects/excel-download', body ?? {}, { responseType: 'blob' })),
  // 탐지 PC 명령 전송
  sendCommand: (id: number | string, command: 'restart' | 'update' | 'disable'): ApiCall<boolean> => createApiCall(() => api.get<boolean>(`/api/detects/${id}/command`, toParams({ command }))),
  // 탐지 PC 사용 가능 여부 체크
  isUsedCheck: (): ApiCall<boolean> => createApiCall(() => api.get<boolean>('/api/detects/isused/check')),
};

// ===================== Leaks =====================
export const LeaksAPI = {
  // prettier-ignore
  getLeakList: (params?: {type?: 'all' | 'application' | 'network' | 'media' | 'mail' | 'printing' | 'user'; category?: number[]; page?: number; rowsPerPage?: number; sort?: string;
  }): ApiCall<{ rows: any[]; meta: any }> => createApiCall(() => api.get<{ rows: any[]; meta: any }>('/api/leaks', toParams(params))),

  getSearchLeakList: (
    body: Record<string, any>,
    params?: { type?: 'all' | 'application' | 'network' | 'media' | 'mail' | 'printing' | 'user'; category?: number[]; page?: number; rowsPerPage?: number; sort?: string }
  ): ApiCall<{ rows: any[]; meta: any }> => createApiCall(() => api.post<{ rows: any[]; meta: any }>('/api/leaks/search', body, toParams(params))),

  getLeakDetail: (type: 'all' | 'application' | 'network' | 'media' | 'mail' | 'printing', id: number | string): ApiCall<any> => createApiCall(() => api.get<any>(`/api/leaks/${type}/${id}`)),

  downloadImage: (id: number | string): ApiCallBlob => createApiCallBlob(() => (api as any).get(`/api/leaks/download-image/${id}`, { responseType: 'blob' })),
  downloadFile: (id: number | string): ApiCallBlob => createApiCallBlob(() => (api as any).get(`/api/leaks/download-file/${id}`, { responseType: 'blob' })),
  downloadPdf: (id: number | string): ApiCallBlob => createApiCallBlob(() => (api as any).get(`/api/leaks/download-pdf/${id}`, { responseType: 'blob' })),

  exportLeakData: (body?: Record<string, any>): ApiCallBlob => createApiCallBlob(() => (api as any).post('/api/leaks/export', body ?? {}, { responseType: 'blob' })),

  getAllCategory: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/leaks/categories')),
};

// ===================== Policy =====================
export const PolicyAPI = {
  getPolicyList: (body?: Record<string, any>, params?: Common.PaginationRequest): ApiCall<Common.PaginatedResponse<Policy.PolicyDto[]>> =>
    createApiCall(() => api.post<Common.PaginatedResponse<Policy.PolicyDto[]>>('/api/policy', body ?? {}, toParams(params))),

  createPolicy: (body: Record<string, any>): ApiCall<null> => createApiCall(() => api.post<null>('/api/policy/create', body)),

  deletePolicy: (id: number | string): ApiCall<boolean> => createApiCall(() => api.delete<boolean>(`/api/policy/${id}`)),

  getPolicy: (id: number | string): ApiCall<any> => createApiCall(() => api.get<any>(`/api/policy/${id}`)),

  getPatternList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/policy/patterns')),

  getPatternSearch: (body: { name: string }): ApiCall<any[]> => createApiCall(() => api.post<any[]>('/api/policy/patterns/search', body)),

  createPattern: (body: { name: string; regex: string }): ApiCall<null> => createApiCall(() => api.post<null>('/api/policy/patterns', body)),

  deletePattern: (id: number | string): ApiCall<boolean> => createApiCall(() => api.delete<boolean>(`/api/policy/patterns/${id}`)),
};

// ===================== Violation =====================
export const ViolationAPI = {
  getViolationList: (body: Record<string, any>, params?: { page?: number; rowsPerPage?: number; sort?: string }): ApiCall<{ rows: any[]; meta: any }> =>
    createApiCall(() => api.post<{ rows: any[]; meta: any }>('/api/violation', body, toParams(params))),

  getViolation: (id: number | string): ApiCall<any> => createApiCall(() => api.get<any>(`/api/violation/${id}`)),
};

// ===================== Dashboard =====================
export const DashboardAPI = {
  getSummary: (body?: Dashboard.DashboardSummaryRequest): ApiCall<Dashboard.DashboardSummaryResponse> =>
    createApiCall(() => api.post<Dashboard.DashboardSummaryResponse>('/api/dashboard/summary', body ?? {})),
};

// ===================== Notification =====================
export const NotificationAPI = {
  // 알림 목록 조회
  getList: (): ApiCall<Notification.NotificationListData> => createApiCall(() => api.get<Notification.NotificationListData>('/api/notification')),
  // 알림 전체 읽음 처리
  readAll: (): ApiCall<boolean> => createApiCall(() => api.post<boolean>('/api/notification/read-all')),
  // 알림 읽음 처리
  read: (id: string): ApiCall<boolean> => createApiCall(() => api.post<boolean>(`/api/notification/${id}/read`)),
};

// ===================== Table Setting =====================
export const TableSettingAPI = {
  getTableColumns: (tableName: string): ApiCall<TableSetting.TableColumn[]> => createApiCall(() => api.get<TableSetting.TableColumn[]>(`/api/table-setting/${encodeURIComponent(tableName)}`)),

  showColumn: (tableName: string, body: { tableSettingId: number }): ApiCall<null> => createApiCall(() => api.post<null>(`/api/table-setting/${encodeURIComponent(tableName)}/columns`, body)),

  updateColumnOrder: (tableName: string, body: { mapperId: number; toOrder: number }): ApiCall<null> =>
    createApiCall(() => api.put<null>(`/api/table-setting/${encodeURIComponent(tableName)}/columns/order`, body)),

  hideColumn: (tableName: string, mapperId: number): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/table-setting/${encodeURIComponent(tableName)}/columns/${mapperId}`)),
};

// ===================== Setting =====================
export const SettingAPI = {
  getEtcSettings: (): ApiCall<any> => createApiCall(() => api.get<any>('/api/setting/etc')),

  updateEtcSettings: (body: { loginTimeout: number; fileSavePeriod: number; name: string; pwChangeFrequency?: number; use2FA?: boolean }): ApiCall<null> =>
    createApiCall(() => api.put<null>('/api/setting/etc', body)),

  getSettings: (): ApiCall<any> => createApiCall(() => api.get<any>('/api/setting/server')),

  updateSettings: (body: Record<string, any>): ApiCall<null> => createApiCall(() => api.put<null>('/api/setting/server', body)),

  getIpRangeList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/setting/ip-range')),

  createIpRange: (body: { startIp: string; endIp: string; description?: string }): ApiCall<null> => createApiCall(() => api.post<null>('/api/setting/ip-range', body)),

  updateIpRange: (id: number, body: { startIp: string; endIp: string; description?: string }): ApiCall<null> => createApiCall(() => api.put<null>(`/api/setting/ip-range/${id}`, body)),

  deleteIpRange: (id: number): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/setting/ip-range/${id}`)),

  getExceptionIpList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/setting/exception-ip')),

  createExceptionIp: (body: { startIp: string; endIp: string; description?: string }): ApiCall<null> => createApiCall(() => api.post<null>('/api/setting/exception-ip', body)),

  updateExceptionIp: (id: number, body: { startIp: string; endIp: string; description?: string }): ApiCall<null> => createApiCall(() => api.put<null>(`/api/setting/exception-ip/${id}`, body)),

  deleteExceptionIp: (id: number): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/setting/exception-ip/${id}`)),

  getExceptionProcessList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/setting/exception-process')),

  createExceptionProcess: (body: { processName: string; filePath?: string | null; extension?: string | null }): ApiCall<null> =>
    createApiCall(() => api.post<null>('/api/setting/exception-process', body)),

  updateExceptionProcess: (id: number, body: { processName: string; filePath?: string | null; extension?: string | null }): ApiCall<null> =>
    createApiCall(() => api.put<null>(`/api/setting/exception-process/${id}`, body)),

  deleteExceptionProcess: (processId: number, id: number): ApiCall<null> => createApiCall(() => api.delete<null>(`/api/setting/exception-process/${processId}/${id}`)),

  getCompany: (params?: { companyId?: number }): ApiCall<any> => createApiCall(() => api.get<any>('/api/setting/company', params ? toParams(params) : undefined)),

  updateCompany: (body: { name: string; pwChangeFrequency?: number; use2FA?: boolean; slackWorkspaceId?: string | null }): ApiCall<null> =>
    createApiCall(() => api.put<null>('/api/setting/company', body)),

  // Agent 버전 목록 조회
  getAgentVersionList: (): ApiCall<any[]> => createApiCall(() => api.get<any[]>('/api/setting/agent-version/list')),

  // Agent 버전 업로드
  uploadAgentVersion: (file: File): ApiCallMultipart => {
    const form = new FormData();
    form.append('file', file);
    return createApiCallMultipart(() => apiRequest.uploadMultipart('/api/setting/agent-version', form));
  },

  // Company의 Agent 버전 변경
  updateCompanyAgentVersion: (body: { agent_version: string }): ApiCall<null> => createApiCall(() => api.put<null>('/api/setting/agent-version', body)),
};

// ===================== Common =====================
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

// ===================== Export =====================
export const AInspectorAPI = {
  Auth: AuthAPI,
  Admins: AdminsAPI,
  Detects: DetectsAPI,
  Leaks: LeaksAPI,
  Policy: PolicyAPI,
  Violation: ViolationAPI,
  Notification: NotificationAPI,
  TableSetting: TableSettingAPI,
  Dashboard: DashboardAPI,
  Setting: SettingAPI,
  Common: CommonAPI,
};

export default AInspectorAPI;