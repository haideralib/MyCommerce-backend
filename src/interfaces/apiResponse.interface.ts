
export interface ApiResponse<T> {
  success: boolean;
  statusCode:number;
  message: string;
  data?: T;
}


export interface ApiError {
  success: boolean;
  statusCode:number;
  message: string;
  errors?: unknown;
}