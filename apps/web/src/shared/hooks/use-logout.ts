import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { cookies } from '#/shared/lib/cookies';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return () => {
    cookies.remove();
    queryClient.clear();
    navigate({ to: '/' });
  };
};
