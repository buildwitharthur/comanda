import type { AxiosError } from 'axios';
import { toast } from 'sonner';

export type ApiErrorResponse = {
  code?: string;
  message?: string;
};

const DEFAULT_ERROR_MESSAGE = 'Ocorreu um erro inesperado';

export const handleApiError = (error: AxiosError<ApiErrorResponse>) => {
  const message = error.response?.data?.message || DEFAULT_ERROR_MESSAGE;

  console.error(error);
  toast.error(message);
};
