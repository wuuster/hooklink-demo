# useCookie

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useCookie/)

A small value the server also needs to read, such as a language choice.

Since 0.1.0

Reads, sets and removes a cookie. Returns `[value, set, remove]`. Options for `set` are `maxAge` (seconds), `path`, `domain`, `sameSite` and `secure`. To remove a cookie, pass the same `path` and `domain` you set it with.

Changes made through the hook update every component using it. `HttpOnly` cookies are invisible to JavaScript, so this is not for auth tokens.

Where cookies are blocked, the value stays `undefined`. Setting or removing throws if the name, path, domain or `sameSite` contains `;` or a control character, or the name contains `=`. Setting also throws on a `maxAge` that cannot be written as whole seconds, such as `NaN` or `Infinity`; a fraction is rounded down.

## API

```ts
function useCookie(name: string, serverValue?: string): readonly [
    string | undefined,
    (value: string, options?: CookieOptions) => void,
    (options?: CookieOptions) => void
];
```

```ts
interface CookieOptions {
    /** Lifetime in seconds, rounded down. Without it the cookie ends with the browser session. */
    maxAge?: number;
    /** Defaults to `/`. */
    path?: string;
    domain?: string;
    /** Defaults to `Lax`. `None` also turns `secure` on. */
    sameSite?: 'Strict' | 'Lax' | 'None';
    /** Send over HTTPS only. */
    secure?: boolean;
}
```

## Example

```tsx
import { useCookie } from '@koiwu/react-hooklink';

function LanguageControls({ language, choose, clear }: {
  language?: string;
  choose: (language: string) => void;
  clear: () => void;
}) {
  return (
    <>
      <button onClick={() => choose('en')}>English</button>
      <button onClick={() => choose('fr')}>French</button>
      <button onClick={clear}>Clear</button>
      <p aria-live="polite">Language: {language ?? 'not set'}</p>
    </>
  );
}

export default function CookieDemo() {
  const [language, setLanguage, removeLanguage] = useCookie('hooklink-tour-language');

  return (
    <>
      <LanguageControls
        language={language}
        choose={value => setLanguage(value, { maxAge: 86400 })}
        clear={() => removeLanguage()}
      />
    </>
  );
}
```

- `HttpOnly` cookies are invisible to JavaScript, so this is not for sign-in tokens.
- To remove a cookie, pass the same `path` and `domain` it was set with.
- It refuses a name, path or domain that would add attributes of its own.

- [useLocalStorage](https://wuuster.github.io/hooklink-demo/useLocalStorage/)
- [useURLState](https://wuuster.github.io/hooklink-demo/useURLState/)
