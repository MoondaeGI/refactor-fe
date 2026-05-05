import type { ApiResponse } from '@/types/common';

type UserProfile = {
  id: number;
  email: string;
  name: string;
  role: 'ADMIN' | 'USER';
};

export const authMockData = {
  profile: {
    data: {
      id: 1,
      email: 'admin@ainspector.io',
      name: '홍길동',
      role: 'ADMIN',
    },
    message: 'success',
    success: true,
  } satisfies ApiResponse<UserProfile>,
};
