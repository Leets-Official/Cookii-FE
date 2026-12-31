import { useParams, useSearchParams } from 'react-router';
import { AlbumRecordDetail } from '@/features/album';
import { getSessionMock } from '@/features/session';

export default function AlbumRecordRoute() {
  const { recordId } = useParams();
  const [searchParams] = useSearchParams();
  const readOnly = getSessionMock(searchParams.get('mock')) === 'disconnected';

  return <AlbumRecordDetail recordId={recordId} readOnly={readOnly} />;
}
