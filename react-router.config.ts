import type {Config} from '@react-router/dev/config';

// Railway runs the React Router server build on Node, not the Oxygen worker.
// server.mjs serves dist/client and loads dist/server, so the build lands in dist/.
// Hydrogen 2026.10 is a library: it no longer ships a React Router preset.
export default {
  buildDirectory: 'dist',
} satisfies Config;
