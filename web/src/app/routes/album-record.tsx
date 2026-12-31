import { useParams } from 'react-router';
import { AlbumRecordDetail } from '@/features/album';

export default function AlbumRecordRoute() {
  const { recordId } = useParams();

  return <AlbumRecordDetail recordId={recordId} />;
}
