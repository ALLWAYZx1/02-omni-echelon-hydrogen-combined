import type {Config} from '@react-router/dev/config';
import {hydrogenPreset} from '@shopify/hydrogen/react-router-preset';

// Railway runs the React Router server build on Node, not the Oxygen worker.
export default {
  presets: [hydrogenPreset()],
} satisfies Config;