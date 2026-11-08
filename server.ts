import * as serverBuild from 'virtual:react-router/server-build';
import {createRequestHandler, RouterContextProvider} from 'react-router';

// OES is a store-free label site. Use React Router's framework handler directly;
// do not initialize a Shopify Storefront client or bind this project to a shop.
const handleRequest = createRequestHandler(serverBuild, process.env.NODE_ENV);

export default {
  async fetch(request: Request): Promise<Response> {
    return handleRequest(request, new RouterContextProvider());
  },
};
