import { useSyncExternalStore } from 'react';
import type { ServiceId } from '@/core/entities';

/**
 * Tiny UI store: lets a service card pre-select the service in the contact form
 * without coupling the two sections to each other.
 */
let current: ServiceId | undefined;
const listeners = new Set<() => void>();

export const serviceIntent = {
  set(id: ServiceId | undefined) {
    current = id;
    listeners.forEach((l) => l());
  },
  get: () => current,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export const useServiceIntent = () => useSyncExternalStore(serviceIntent.subscribe, serviceIntent.get, serviceIntent.get);
