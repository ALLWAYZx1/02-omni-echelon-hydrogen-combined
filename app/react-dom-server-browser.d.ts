// React 18 ships this Web Streams entry, but its types live in server.d.ts.
declare module 'react-dom/server.browser' {
  export {renderToReadableStream} from 'react-dom/server';
}
