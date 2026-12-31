import { useSearchParams } from 'react-router';
import { AlbumOverview } from '@/features/album';
import { getSessionMock } from '@/features/session';

export default function AlbumRoute() {
  const [searchParams] = useSearchParams();
  const mock = searchParams.get('mock');

  return (
    <AlbumOverview connected={getSessionMock(mock) !== 'not-connected'} empty={mock === 'empty'} />
  );
}
