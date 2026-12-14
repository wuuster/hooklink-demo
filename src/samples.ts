import * as hooklink from '@koiwu/react-hooklink';
import { buildSamples } from './buildSamples';
// `?raw` imports a file as plain text, so the samples are the code that is running.
import asyncSource from './demos/async.tsx?raw';
import browserSource from './demos/browser.tsx?raw';
import contextSource from './demos/context.tsx?raw';
import stateSource from './demos/state.tsx?raw';
import timingSource from './demos/timing.tsx?raw';

export const samples = buildSamples(
  [stateSource, timingSource, browserSource, asyncSource, contextSource],
  Object.keys(hooklink),
);
