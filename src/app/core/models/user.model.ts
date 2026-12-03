export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export type UserSortField = 'id' | 'name' | 'email' | 'createdAt';
export type SortDirection = 'ASC' | 'DESC';
