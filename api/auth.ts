import { api } from '../configs/api.config';
import { Auth } from '../types';
import { ApiCall, createApiCall } from '../../types/api.type';
import { toParams } from '../utils';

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
