import * as hooklink from '@koiwu/react-hooklink';
import { buildSamples } from './buildSamples';
// `?raw` imports a file as plain text, so the samples are the code that is running.
import accessibilitySource from './demos/accessibility.tsx?raw';
import asyncSource from './demos/async.tsx?raw';
import browserSource from './demos/browser.tsx?raw';
import contextSource from './demos/context.tsx?raw';
import savedSource from './demos/saved.tsx?raw';
import sensorsSource from './demos/sensors.tsx?raw';
import stateSource from './demos/state.tsx?raw';
import timingSource from './demos/timing.tsx?raw';

export const samples = buildSamples(
  [stateSource, savedSource, timingSource, browserSource, sensorsSource, accessibilitySource, asyncSource, contextSource],
  Object.keys(hooklink),
);
