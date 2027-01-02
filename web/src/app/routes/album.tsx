import { useSearchParams } from 'react-router';
import { AlbumOverview } from '@/features/album';
import { getSessionMock } from '@/features/session';

export default function AlbumRoute() {
  const [searchParams] = useSearchParams();
  const mock = searchParams.get('mock');
  const sessionStatus = getSessionMock(mock);

  return (
    <AlbumOverview
      connected={sessionStatus !== 'not-connected'}
      empty={mock === 'empty'}
      readOnly={sessionStatus === 'disconnected'}
    />
  );
}
