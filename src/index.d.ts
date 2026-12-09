export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetLandInfoInput {
	/** 필지고유번호 (19자리) */
	pnu?: string;
	/** 지번 또는 도로명 주소 (pnu 가 없을 때 사용) */
	address?: string;
	/** 주소 유형 (기본 auto) (parcel, road, auto) */
	addrType?: string;
	/** 토지특성·공시지가 기준연도 (기본 전년도) */
	year?: string;
	/** 공시지가 이력 연수 (1~5, 기본 3) */
	priceYears?: number;
}
/** 토지 종합 분석 */
export function getLandInfo(input: GetLandInfoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AnalyzeParcelSiteInput {
	/** 지번 또는 도로명 주소 (예: 서울특별시 강남구 역삼동 808) */
	address?: string;
	/** PNU(19자리). 주면 좌표 조회 없이 바로 조회합니다. */
	pnu?: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
}
/** 주소·필지 입지 분석 */
export function analyzeParcelSite(input: AnalyzeParcelSiteInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getLandInfo(input: GetLandInfoInput, options?: ApickOptions): Promise<ApickResponse>;
	analyzeParcelSite(input: AnalyzeParcelSiteInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getLandInfo;
export default main;
