import type {Config} from '@react-router/dev/config';
import {hydrogenPreset} from '@shopify/hydrogen/react-router-preset';
import {vercelPreset} from '@vercel/react-router/vite';

// Keep Oxygen for local development; emit Vercel's server bundle manifest on Vercel.
export default {
  presets: [process.env.VERCEL ? vercelPreset() : hydrogenPreset()],
} satisfies Config;
