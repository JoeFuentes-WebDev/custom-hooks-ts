# custom-hooks-ts

Production-grade React hooks in TypeScript. Built for real-world use — AbortController cleanup, SSR safety, proper generics throughout.

## Hooks

### `useFetch<T>(url)`
Generic data-fetching hook. Three-state: `data`, `loading`, `error`. Cancels in-flight requests via AbortController on URL change or unmount.

```tsx
const { data, loading, error } = useFetch<User[]>('/api/users');
```

### `useDebounce<T>(value, delay)`
Returns a debounced copy of any value. Clears the timer on every re-render — only fires after `delay` ms of silence.

```tsx
const debouncedQuery = useDebounce(searchInput, 300);
```

### `useLocalStorage<T>(key, initialValue)`
Drop-in `useState` replacement that persists to localStorage. SSR-safe window check. Supports functional updates.

```tsx
const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
```

### `usePrevious<T>(value)`
Captures the previous render's value using a ref. The ref updates after render, so you always get the value from one step back.

```tsx
const prevCount = usePrevious(count);
```

### `useIntersectionObserver(options)`
Tracks whether a DOM element is visible in the viewport. Supports `freezeOnceVisible` to stop observing after first intersection — useful for lazy-load triggers.

```tsx
const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });
<div ref={ref}>{isIntersecting ? 'Visible' : 'Hidden'}</div>
```

## Running tests

```bash
npm install
npm test
```

## Notes

These hooks reflect patterns used in production React/TypeScript applications across fintech and healthtech. Each hook is intentionally small — easy to copy, adapt, or extend for your own codebase.
