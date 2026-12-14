import { BooleanDemo, ObjectStateDemo, ArrayDemo, StateRefDemo, GlobalStateDemo, LocalStorageDemo, CookieDemo } from './demos/state';
import { DebounceDemo, TimeoutDemo, IntervalDemo, EventCallbackDemo } from './demos/timing';
import { ElementDemo, EventListenerDemo, ClickOutsideDemo, KeyStrokeDemo, ScrollDemo, MediaQueryDemo } from './demos/browser';
import { AsyncDemo, AsyncReducerDemo, ReducerHookDemo } from './demos/async';
import { StrictContextDemo, SelectableContextDemo } from './demos/context';

export const slides = [
  { group: 'State', name: 'useBoolean', Demo: BooleanDemo },
  { group: 'State', name: 'useObjectState', Demo: ObjectStateDemo },
  { group: 'State', name: 'useArray', Demo: ArrayDemo },
  { group: 'State', name: 'useStateRef', Demo: StateRefDemo },
  { group: 'State', name: 'useGlobalState', Demo: GlobalStateDemo },
  { group: 'State', name: 'useLocalStorage', Demo: LocalStorageDemo },
  { group: 'State', name: 'useCookie', Demo: CookieDemo },
  { group: 'Timing and callbacks', name: 'useDebounce', Demo: DebounceDemo },
  { group: 'Timing and callbacks', name: 'useTimeout', Demo: TimeoutDemo },
  { group: 'Timing and callbacks', name: 'useInterval', Demo: IntervalDemo },
  { group: 'Timing and callbacks', name: 'useEventCallback', Demo: EventCallbackDemo },
  { group: 'Browser and DOM', name: 'useElement', Demo: ElementDemo },
  { group: 'Browser and DOM', name: 'useEventListener', Demo: EventListenerDemo },
  { group: 'Browser and DOM', name: 'useClickOutside', Demo: ClickOutsideDemo },
  { group: 'Browser and DOM', name: 'useKeyStroke', Demo: KeyStrokeDemo },
  { group: 'Browser and DOM', name: 'useScroll', Demo: ScrollDemo },
  { group: 'Browser and DOM', name: 'useMediaQuery', Demo: MediaQueryDemo },
  { group: 'Async and reducers', name: 'useAsync', Demo: AsyncDemo },
  { group: 'Async and reducers', name: 'useAsyncReducer', Demo: AsyncReducerDemo },
  { group: 'Async and reducers', name: 'createReducerHook', Demo: ReducerHookDemo },
  { group: 'Context', name: 'createStrictContext', Demo: StrictContextDemo },
  { group: 'Context', name: 'createSelectableContext', Demo: SelectableContextDemo },
];
