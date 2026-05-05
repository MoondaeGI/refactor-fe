import { useQuery } from '@tanstack/react-query';
import { api } from '@/configs/api.config';

type UserProfile = {
  id: number;
  email: string;
  name: string;
  role: string;
};

export default function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: async () => {
      const res = await api.get<UserProfile>('/api/auth/profile');
      return res.data;
    },
  });

  if (isLoading) return <div>로딩 중...</div>;
  if (isError) return <div>오류 발생</div>;

  return (
    <div>
      <h1>AInspector</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
