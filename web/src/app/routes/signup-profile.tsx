import { Navigate, useNavigate } from 'react-router';
import { ProfileForm, useSignupStore } from '@/features/signup';
import { PATHS } from '@/shared/constants';

export default function SignupProfileRoute() {
  const navigate = useNavigate();
  const isCompleted = useSignupStore((state) => state.isCompleted);

  // 가입을 마친 뒤 뒤로 가기로 돌아와도 입력 화면을 다시 열지 않습니다.
  if (isCompleted) return <Navigate to={PATHS.homeBeforeLink} replace />;

  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <ProfileForm onNext={() => void navigate(PATHS.signupCoupleDate)} />
    </main>
  );
}
