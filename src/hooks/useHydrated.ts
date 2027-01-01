import { useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};

/** False on the server and for the first client render, so that render can match the static HTML. */
export const useHydrated = () => useSyncExternalStore(noSubscribe, () => true, () => false);
