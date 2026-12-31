import { Navigate, useParams } from 'react-router';
import { AlbumDay, isAlbumDate } from '@/features/album';
import { PATHS } from '@/shared/constants';

export default function AlbumDayRoute() {
  const { date } = useParams();

  return date && isAlbumDate(date) ? (
    <AlbumDay date={date} />
  ) : (
    <Navigate to={PATHS.album} replace />
  );
}
