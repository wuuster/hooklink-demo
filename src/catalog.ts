import type { FC } from 'react';
import type * as hooklink from '@koiwu/react-hooklink';
import {
  AnnouncerDemo,
  FocusTrapDemo,
  FocusVisibleDemo,
  InertDemo,
  ReducedMotionDemo,
  RestoreFocusDemo,
  RovingTabIndexDemo,
  ScrollLockDemo,
} from './demos/accessibility';
import { AsyncDemo, AsyncReducerDemo, ReducerHookDemo } from './demos/async';
import { ClickOutsideDemo, ElementDemo, EventListenerDemo, KeyStrokeDemo, MediaQueryDemo, ScrollDemo } from './demos/browser';
import { SelectableContextDemo, StrictContextDemo } from './demos/context';
import { PersistedStateDemo, SessionStorageDemo, URLStateDemo } from './demos/saved';
import {
  ClipboardDemo,
  ElementSizeDemo,
  IdleDemo,
  IntersectionObserverDemo,
  OnlineStatusDemo,
  PageVisibilityDemo,
  WindowSizeDemo,
} from './demos/sensors';
import {
  ArrayDemo,
  BooleanDemo,
  CookieDemo,
  DerivedStateDemo,
  GlobalStateDemo,
  LocalStorageDemo,
  ObjectStateDemo,
  PreviousDemo,
  ResettableStateDemo,
  StateMachineDemo,
  StateRefDemo,
} from './demos/state';
import { DebounceDemo, EventCallbackDemo, IntervalDemo, ThrottleDemo, TimeoutDemo } from './demos/timing';

/** Every export of the library that gets a page. */
export type HookName = Exclude<keyof typeof hooklink, 'inspector'>;

export const groups = [
  'State',
  'Saved state',
  'Timing and callbacks',
  'Browser and DOM',
  'Accessibility',
  'Async and reducers',
  'Context',
] as const;

type Entry = { group: (typeof groups)[number]; Demo: FC };
const entry = (group: Entry['group'], Demo: FC): Entry => ({ group, Demo });

// Typed by HookName, so a new hook without a page fails the type check.
export const catalog: Record<HookName, Entry> = {
  useBoolean: entry('State', BooleanDemo),
  useObjectState: entry('State', ObjectStateDemo),
  useArray: entry('State', ArrayDemo),
  useStateRef: entry('State', StateRefDemo),
  useResettableState: entry('State', ResettableStateDemo),
  usePrevious: entry('State', PreviousDemo),
  useGlobalState: entry('State', GlobalStateDemo),
  useDerivedState: entry('State', DerivedStateDemo),
  useStateMachine: entry('State', StateMachineDemo),
  useLocalStorage: entry('Saved state', LocalStorageDemo),
  useSessionStorage: entry('Saved state', SessionStorageDemo),
  usePersistedState: entry('Saved state', PersistedStateDemo),
  useURLState: entry('Saved state', URLStateDemo),
  useCookie: entry('Saved state', CookieDemo),
  useDebounce: entry('Timing and callbacks', DebounceDemo),
  useThrottle: entry('Timing and callbacks', ThrottleDemo),
  useTimeout: entry('Timing and callbacks', TimeoutDemo),
  useInterval: entry('Timing and callbacks', IntervalDemo),
  useEventCallback: entry('Timing and callbacks', EventCallbackDemo),
  useElement: entry('Browser and DOM', ElementDemo),
  useElementSize: entry('Browser and DOM', ElementSizeDemo),
  useWindowSize: entry('Browser and DOM', WindowSizeDemo),
  useEventListener: entry('Browser and DOM', EventListenerDemo),
  useClickOutside: entry('Browser and DOM', ClickOutsideDemo),
  useKeyStroke: entry('Browser and DOM', KeyStrokeDemo),
  useScroll: entry('Browser and DOM', ScrollDemo),
  useIntersectionObserver: entry('Browser and DOM', IntersectionObserverDemo),
  useMediaQuery: entry('Browser and DOM', MediaQueryDemo),
  useClipboard: entry('Browser and DOM', ClipboardDemo),
  useIdle: entry('Browser and DOM', IdleDemo),
  useOnlineStatus: entry('Browser and DOM', OnlineStatusDemo),
  usePageVisibility: entry('Browser and DOM', PageVisibilityDemo),
  useReducedMotion: entry('Accessibility', ReducedMotionDemo),
  useScrollLock: entry('Accessibility', ScrollLockDemo),
  useRestoreFocus: entry('Accessibility', RestoreFocusDemo),
  useFocusTrap: entry('Accessibility', FocusTrapDemo),
  useInert: entry('Accessibility', InertDemo),
  useAnnouncer: entry('Accessibility', AnnouncerDemo),
  useRovingTabIndex: entry('Accessibility', RovingTabIndexDemo),
  useFocusVisible: entry('Accessibility', FocusVisibleDemo),
  useAsync: entry('Async and reducers', AsyncDemo),
  useAsyncReducer: entry('Async and reducers', AsyncReducerDemo),
  createReducerHook: entry('Async and reducers', ReducerHookDemo),
  createStrictContext: entry('Context', StrictContextDemo),
  createSelectableContext: entry('Context', SelectableContextDemo),
};

export const names = Object.keys(catalog) as HookName[];

export const isHookName = (value: string): value is HookName => Object.hasOwn(catalog, value);
