import { useCallback } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { clearUser } from '../../store/slices/user/reducer';
import { clear2faEmail, clearUserStorage, clearTokenExpiry } from '../../utils/storage/auth';
import { isNonAuthPath } from '../../utils/auth/authPaths';
import type { Response } from '../../types/data/common.type';
import type { ApiCall, ApiCallBlob, ApiCallMultipart } from '../../types/api.type';
import { isApiCall as checkApiCall, isApiCallBlob as checkApiCallBlob, isApiCallMultipart as checkApiCallMultipart } from '../../types/api.type';

function isResponse(x: unknown): x is Response<unknown> {
  return !!x && typeof x === 'object' && 'resultCode' in (x as any);
}

/**
 * API 요청을 처리하는 훅
 *
 * 모든 API 호출은 이 훅을 통해 수행되어야 하며, 인증 정책이 자동으로 적용됩니다.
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
export function useApiRequest() {
  const router = useRouter();
  const dispatch = useDispatch();

  const applyAuthPolicy = useCallback(
    (resultCode: string) => {
      // UNAUTHORIZED resultCode일 때만 처리
      if (resultCode === 'UNAUTHORIZED') {
        // 비로그인 페이지에 있으면 리다이렉트하지 않음 (무한 루프 방지)
        if (isNonAuthPath(router.pathname)) {
          try {
            dispatch(clearUser());
          } catch (ignored) {}
          try {
            clearUserStorage();
            clear2faEmail();
            clearTokenExpiry();
          } catch (ignored) {}
          return;
        }

        try {
          dispatch(clearUser());
        } catch (ignored) {}
        try {
          clearUserStorage();
          clear2faEmail();
          clearTokenExpiry();
        } catch (ignored) {}
        router.replace('/auth/login');
      }
    },
    [dispatch, router]
  );

  /**
   * 표준 API 호출 처리 (Response<T> 반환)
   * 인증 정책이 자동으로 적용됩니다.
   */
  const run = useCallback(
    async <T>(call: ApiCall<T>): Promise<T> => {
      // 런타임 검증 (선택적)
      if (!checkApiCall<T>(call)) {
        console.warn('ApiCall 타입만 사용 가능합니다. useApiRequest.run()을 통해 호출하세요.');
      }

      try {
        const res = await call();

        // res가 AxiosResponse 객체인 경우 처리 (인터셉터가 제대로 작동하지 않은 경우)
        const responseData = (res as any).data !== undefined && (res as any).status !== undefined ? (res as any).data : res;

        console.log('[useApiRequest.run] 응답 받음:', {
          resultCode: responseData.resultCode,
          hasData: 'data' in responseData,
          isAxiosResponse: (res as any).status !== undefined,
        });

        if (responseData.resultCode === 'SUCCESS') {
          // data가 없는 경우 (void 응답) 처리
          if (!('data' in responseData)) {
            return undefined as T;
          }
          return responseData.data as T;
        }

        applyAuthPolicy(responseData.resultCode);
        throw responseData as Response<string>;
      } catch (err: any) {
        // AxiosResponse 객체인 경우 data 추출
        const errorData = (err as any).data !== undefined && (err as any).status !== undefined ? (err as any).data : err;

        if (isResponse(errorData)) {
          applyAuthPolicy(errorData.resultCode);
          throw errorData;
        }
        const fallback: Response<string> = { resultCode: 'ERROR', data: String(err?.message || '요청 실패') };
        throw fallback;
      }
    },
    [applyAuthPolicy]
  );

  /**
   * Blob 응답 처리 (AxiosResponse<Blob> 반환)
   * 파일 다운로드 등에 사용됩니다.
   * @returns { blob: Blob, headers: Record<string, string> } - blob 데이터와 응답 헤더
   */
  const runBlob = useCallback(
    async (call: ApiCallBlob): Promise<{ blob: Blob; headers: Record<string, string> }> => {
      // 런타임 검증 (선택적)
      if (!checkApiCallBlob(call)) {
        console.warn('ApiCallBlob 타입만 사용 가능합니다. useApiRequest.runBlob()을 통해 호출하세요.');
      }

      try {
        const res = await call();
        return { blob: res.data, headers: res.headers as Record<string, string> };
      } catch (err: any) {
        // Blob은 Response 형태가 아니므로 에러는 일반 에러로 처리
        // 단, 인터셉터에서 Response 형태로 변환되었을 수 있으므로 체크
        if (isResponse(err)) {
          applyAuthPolicy(err.resultCode);
          throw err;
        }
        throw err;
      }
    },
    [applyAuthPolicy]
  );

  /**
   * Multipart 업로드 처리 (Response<void> 반환)
   * 파일 업로드 등에 사용됩니다.
   */
  const runMultipart = useCallback(
    async (call: ApiCallMultipart): Promise<void> => {
      // 런타임 검증 (선택적)
      if (!checkApiCallMultipart(call)) {
        console.warn('ApiCallMultipart 타입만 사용 가능합니다. useApiRequest.runMultipart()을 통해 호출하세요.');
      }

      try {
        const res = await call();
        if (res.resultCode !== 'SUCCESS') {
          applyAuthPolicy(res.resultCode);
          throw res;
        }
      } catch (err: any) {
        if (isResponse(err)) {
          applyAuthPolicy(err.resultCode);
          throw err;
        }
        const fallback: Response<string> = { resultCode: 'ERROR', data: String(err?.message || '업로드 실패') };
        throw fallback;
      }
    },
    [applyAuthPolicy]
  );

  return { run, runBlob, runMultipart } as const;
}