export type UserRole = 'ADMIN' | 'USER';

export interface Pagination {
  page: number;
  size: number;
  totalCount: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PagedApiResponse<T> extends ApiResponse<T[]> {
  pagination: Pagination;
}
