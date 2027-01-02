import { Navigate, useLocation, useParams } from 'react-router';
import { AlbumDay, isAlbumDate } from '@/features/album';
import { getSessionMock } from '@/features/session';
import { PATHS } from '@/shared/constants';

export default function AlbumDayRoute() {
  const { date } = useParams();
  const { search } = useLocation();
  const mock = new URLSearchParams(search).get('mock');
  const readOnly = getSessionMock(mock) === 'disconnected';

  return date && isAlbumDate(date) ? (
    <AlbumDay key={`${date}:${readOnly}`} date={date} readOnly={readOnly} />
  ) : (
    <Navigate to={{ pathname: PATHS.album, search }} replace />
  );
}
