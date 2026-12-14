import { useState } from 'react';
import {
  useArray,
  useBoolean,
  useCookie,
  useGlobalState,
  useLocalStorage,
  useObjectState,
  useStateRef,
} from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useBoolean
function BooleanDemo() {
  const open = useBoolean();

  return (
    <Card name="useBoolean" hint="Toggle a true/false value.">
      <button onClick={open.toggle}>Toggle</button>
      <button onClick={open.setTrue}>On</button>
      <button onClick={open.setFalse}>Off</button>
      <p>Value: {String(open.value)}</p>
    </Card>
  );
}
// #endregion

// #region useObjectState
function ObjectStateDemo() {
  const [user, updateUser, resetUser] = useObjectState({ name: '', age: 30 });

  return (
    <Card name="useObjectState" hint="Change one field without spreading the rest.">
      <input
        aria-label="name"
        placeholder="Name"
        value={user.name}
        onChange={(e) => updateUser({ name: e.target.value })}
      />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Birthday</button>
      <button onClick={resetUser}>Reset</button>
      <p>{JSON.stringify(user)}</p>
    </Card>
  );
}
// #endregion

// #region useArray
function ArrayDemo() {
  const list = useArray(['apples', 'bread']);
  const [text, setText] = useState('');

  return (
    <Card name="useArray" hint="Add, change and remove list items.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text) return;
          list.push(text);
          setText('');
        }}
      >
        <input
          aria-label="new item"
          placeholder="New item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button>Add</button>
      </form>
      <ul>
        {list.items.map((item, i) => (
          <li key={i}>
            {item}{' '}
            <button onClick={() => list.updateAt(i, item.toUpperCase())}>Shout</button>
            <button onClick={() => list.removeAt(i)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={list.clear}>Clear</button>
      <button onClick={list.reset}>Reset</button>
    </Card>
  );
}
// #endregion

// #region useStateRef
function StateRefDemo() {
  const [count, setCount, countRef] = useStateRef(0);
  const [log, setLog] = useState('Not clicked yet.');

  return (
    <Card name="useStateRef" hint="The ref has the new value before the next render.">
      <button
        onClick={() => {
          setCount(countRef.current + 1);
          // The ref is already new. `count` still holds the value from this render.
          setLog(`Ref is ${countRef.current}, this render still says ${count}.`);
        }}
      >
        Count: {count}
      </button>
      <p>{log}</p>
    </Card>
  );
}
// #endregion

// #region useGlobalState
function CartButton() {
  const [, setCart] = useGlobalState('cart', 0);
  return <button onClick={() => setCart((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [cart] = useGlobalState('cart', 0);
  return <p>Items in cart: {cart}</p>;
}

function GlobalStateDemo() {
  return (
    <Card name="useGlobalState" hint="Two separate components share one value, with no provider.">
      <CartButton />
      <CartBadge />
    </Card>
  );
}
// #endregion

// #region useLocalStorage
function LocalStorageDemo() {
  const [visits, setVisits, forgetVisits] = useLocalStorage('demo-visits', 0);

  return (
    <Card name="useLocalStorage" hint="Survives a reload. Open a second tab to see it stay in step.">
      <button onClick={() => setVisits((n) => n + 1)}>Saved count: {visits}</button>
      <button onClick={forgetVisits}>Forget</button>
    </Card>
  );
}
// #endregion

// #region useCookie
function CookieDemo() {
  const [language, setLanguage, removeLanguage] = useCookie('demo-language');

  return (
    <Card name="useCookie" hint="Stored in a cookie for one day.">
      <button onClick={() => setLanguage('en', { maxAge: 86400 })}>English</button>
      <button onClick={() => setLanguage('fr', { maxAge: 86400 })}>French</button>
      <button onClick={() => removeLanguage()}>Clear</button>
      <p>Language: {language ?? 'not set'}</p>
    </Card>
  );
}
// #endregion

export function StateDemos() {
  return (
    <>
      <BooleanDemo />
      <ObjectStateDemo />
      <ArrayDemo />
      <StateRefDemo />
      <GlobalStateDemo />
      <LocalStorageDemo />
      <CookieDemo />
    </>
  );
}
