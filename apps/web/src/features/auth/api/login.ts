import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type LoginOperation = paths['/auth/login']['post'];

export type LoginBody = LoginOperation['requestBody']['content']['application/json'];
export type LoginResponse = LoginOperation['responses'][200]['content']['application/json'];

export const login = async (body: LoginBody) => {
  const { data } = await api.post<LoginResponse>('/auth/login', body);

  return data;
};
