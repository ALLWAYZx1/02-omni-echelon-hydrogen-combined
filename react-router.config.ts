import type {Config} from '@react-router/dev/config';
import {vercelPreset} from '@vercel/react-router/vite';

// Vercel runs the SSR build as Functions via the preset; buildDirectory
// stays dist/ so the Render/Railway Node server (server.mjs) still works
// as rollback until the Vercel preview verifies.
export default {
  buildDirectory: 'dist',
  ssr: true,
  presets: [vercelPreset()],
} satisfies Config;
