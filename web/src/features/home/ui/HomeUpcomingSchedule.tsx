import { Link } from 'react-router';
import { formatScheduleDate, getDDayLabel } from '../lib/homeDate';
import type { HomeSchedule } from '../model/types';
import { HomeScheduleCard } from './HomeScheduleCard';

interface HomeUpcomingScheduleProps {
  schedule?: HomeSchedule;
  today: string;
  detailPath: (scheduleId: string) => string;
  newPath: string;
}

const LINK_CLASS_NAME =
  'block w-full rounded-[12px/7px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50';

export function HomeUpcomingSchedule({
  schedule,
  today,
  detailPath,
  newPath,
}: HomeUpcomingScheduleProps) {
  if (!schedule) {
    return (
      <Link to={newPath} className={LINK_CLASS_NAME}>
        <p className="h-12 truncate rounded-[12px/7px] border bg-card px-[15px] pt-[2.5px] font-noto text-sm leading-5 font-bold text-subtle-foreground">
          함께할 일정을 등록해 보세요
        </p>
      </Link>
    );
  }

  return (
    <Link to={detailPath(schedule.id)} className={LINK_CLASS_NAME}>
      <HomeScheduleCard
        date={formatScheduleDate(schedule.date)}
        title={schedule.title}
        dDay={getDDayLabel(schedule.date, today)}
      />
    </Link>
  );
}
