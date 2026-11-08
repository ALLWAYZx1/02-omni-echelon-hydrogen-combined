import {route, type RouteConfig} from '@react-router/dev/routes';
import {hydrogenRoutes} from '@shopify/hydrogen';

export default hydrogenRoutes([
  route('/', 'routes/_index.tsx'),
]) satisfies RouteConfig;
