import { describe, expect, it, vi } from 'vitest';
import type { StateStorage } from 'zustand/middleware';
import { createSettingsStore } from '../settings/store';

function memoryStorage(initial: Record<string, string> = {}) {
  const items = new Map(Object.entries(initial));
  return {
    items,
    storage: {
      getItem: (name) => items.get(name) ?? null,
      setItem: (name, value) => void items.set(name, value),
      removeItem: (name) => void items.delete(name),
    } satisfies StateStorage,
  };
}

describe('createSettingsStore', () => {
  it('starts with the default settings', () => {
    const { storage } = memoryStorage();

    expect(createSettingsStore(() => storage).getState()).toMatchObject({
      username: '',
      theme: 'dark',
      hideCompleted: false, // demo: the todos feature
    });
  });

  it('saves the settings to the storage, without the setters', () => {
    const { items, storage } = memoryStorage();
    const store = createSettingsStore(() => storage);

    store.getState().setUsername('Ana');
    store.getState().setTheme('light');
    store.getState().setHideCompleted(true); // demo: the todos feature

    expect(JSON.parse(items.get('settings') ?? '{}')).toEqual({
      state: {
        username: 'Ana',
        theme: 'light',
        hideCompleted: true, // demo: the todos feature
      },
      version: 0,
    });
  });

  it('loads settings saved by an earlier store', () => {
    const { storage } = memoryStorage();
    createSettingsStore(() => storage)
      .getState()
      .setUsername('Ana');

    expect(createSettingsStore(() => storage).getState().username).toBe('Ana');
  });

  it('keeps the defaults when the saved settings are not valid', () => {
    const { storage } = memoryStorage({
      settings: JSON.stringify({
        state: { username: 42 },
        version: 0,
      }),
    });

    expect(createSettingsStore(() => storage).getState()).toMatchObject({
      username: '',
      theme: 'dark',
      hideCompleted: false, // demo: the todos feature
    });
  });

  it('keeps the valid saved settings when another one is not valid', () => {
    const { storage } = memoryStorage({
      settings: JSON.stringify({
        state: { username: 'Ana', theme: 'blue' },
        version: 0,
      }),
    });

    expect(createSettingsStore(() => storage).getState()).toMatchObject({
      username: 'Ana',
      theme: 'dark',
    });
  });

  it('keeps the dark theme when the saved settings have none', () => {
    const { storage } = memoryStorage({
      settings: JSON.stringify({ state: { username: 'Ana' }, version: 0 }),
    });

    expect(createSettingsStore(() => storage).getState()).toMatchObject({
      username: 'Ana',
      theme: 'dark',
    });
  });

  it('starts with the defaults and still changes settings when storage is blocked', () => {
    // Zustand warns on each change that it can't save.
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const store = createSettingsStore(() => {
      throw new Error('The operation is insecure.');
    });

    expect(store.getState()).toMatchObject({ username: '', theme: 'dark' });

    store.getState().setTheme('light');

    expect(store.getState().theme).toBe('light');
    vi.restoreAllMocks();
  });

  it('loads settings from async storage once it answers', async () => {
    const { storage } = memoryStorage({
      settings: JSON.stringify({ state: { username: 'Ana' }, version: 0 }),
    });
    const store = createSettingsStore(() => ({
      ...storage,
      getItem: (name) => Promise.resolve(storage.getItem(name)),
    }));

    await store.persist.rehydrate();

    expect(store.getState().username).toBe('Ana');
  });
});
