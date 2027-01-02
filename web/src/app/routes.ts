import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('splash', 'routes/splash.tsx'),
  route('notifications', 'routes/notifications.tsx'),
  route('home/before-link', 'routes/home-before-link.tsx'),
  route('login', 'routes/login.tsx'),
  route('signup/profile', 'routes/signup-profile.tsx'),
  route('signup/couple-date', 'routes/signup-couple-date.tsx'),
  route('couple-connect', 'routes/couple-connect.tsx'),
  route('album', 'routes/album.tsx'),
  route('album/:date', 'routes/album-day.tsx'),
  route('record/:recordId', 'routes/album-record.tsx'),
] satisfies RouteConfig;
