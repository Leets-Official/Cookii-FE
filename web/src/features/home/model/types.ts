export interface HomeSchedule {
  id: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
}

export interface HomeData {
  myName: string;
  partnerName: string;
  /** 만난 날. YYYY-MM-DD */
  startedOn: string;
  /** 가장 가까운 함께 일정 */
  nextSchedule?: HomeSchedule;
  hasPartnerBaked: boolean;
  hasNewNotification: boolean;
  /** 연인이 연결을 끊은 날. 연결 중이면 없습니다. YYYY-MM-DD */
  disconnectedOn?: string;
}
