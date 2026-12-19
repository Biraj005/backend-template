export interface ApiResponseData<T> {
  success: boolean;
  message: string;
  data: T | null;
}

export class ApiResponse<T> {
  public readonly success = true;

  constructor(
    public readonly message: string,
    public readonly data: T | null = null,
  ) {}
}

export function successResponse<T>(
  message: string,
  data: T | null = null,
): ApiResponseData<T> {
  return {
    success: true,
    message,
    data,
  };
}
