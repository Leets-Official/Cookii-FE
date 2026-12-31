import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('splash', 'routes/splash.tsx'),
  route('notifications', 'routes/notifications.tsx'),
  route('album', 'routes/album.tsx'),
  route('album/:date', 'routes/album-day.tsx'),
] satisfies RouteConfig;
