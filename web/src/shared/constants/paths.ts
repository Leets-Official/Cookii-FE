export const PATHS = {
  login: '/login',
  home: '/',
  homeBeforeLink: '/home/before-link',
  notifications: '/notifications',
  questions: '/questions',
  schedule: '/schedule',
  scheduleNew: '/schedule/new',
  scheduleDetail: (scheduleId: string) => `/schedule/${scheduleId}`,
  record: '/record',
  album: '/album',
  my: '/my',
  coupleLink: '/my/couple-link',
} as const;
