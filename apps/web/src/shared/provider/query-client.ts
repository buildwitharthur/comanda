import { QueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { ApiErrorResponse } from '#/shared/lib/handle-api-error';

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: AxiosError<ApiErrorResponse>;
  }
}
