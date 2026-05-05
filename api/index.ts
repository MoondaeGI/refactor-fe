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
import { AuthAPI } from "./auth";
import { CommonAPI } from "./common";

export const AInspectorAPI = {
  Auth: AuthAPI
};

export default AInspectorAPI;

