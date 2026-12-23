import { useCallback, useEffect, useState } from 'react';
import type { Deck } from '@core-duel/shared';
import { sampleDeck } from './data';

export type ChainMode = 'auto' | 'when-possible' | 'always';

export interface Settings {
  chainMode: ChainMode;
  animation: 'normal' | 'fast' | 'off';
  /** 카드를 놓을 자리를 자동으로 정함 (기본: 직접 고름) */
  autoPlace?: boolean;
  /** 덱 편집에서 덱을 늘 이 순서로 정렬 */
  deckSort?: 'kind' | 'level' | 'name';
  /** 효과음·배경음 크기 (0~1) */
  sfxVolume?: number;
  bgmVolume?: number;
}

export type FieldSkin = 'normal' | 'bs';

export interface AppState {
  decks: Deck[];
  /** 덱별 내 필드 꾸미기 (로그인하면 계정에도 저장: online/profileSync.ts) */
  deckFields?: Record<string, FieldSkin>;
  /** 로비에서 대전에 쓸 덱 */
  selectedDeckId: string | null;
  settings: Settings;
}

const KEY = 'core-duel.v1';

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `d${Date.now()}${Math.random().toString(36).slice(2)}`;

function initialState(): AppState {
  const sample: Deck = { id: newId(), name: '샘플 덱', ...sampleDeck(), updatedAt: Date.now() };
  return { decks: [sample], selectedDeckId: sample.id, settings: { chainMode: 'when-possible', animation: 'normal' } };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as AppState;
      if (Array.isArray(s.decks)) return { ...initialState(), ...s };
    }
  } catch {
    /* 저장소를 못 읽으면 새로 시작 */
  }
  return initialState();
}

export function useAppState() {
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 저장 공간이 없으면 이번 세션 동안만 유지 */
    }
  }, [state]);

  const updateDeck = useCallback((id: string, patch: Partial<Omit<Deck, 'id'>>) => {
    setState((s) => ({ ...s, decks: s.decks.map((d) => (d.id === id ? { ...d, ...patch, updatedAt: Date.now() } : d)) }));
  }, []);

  const createDeck = useCallback((name: string, content?: { main: number[]; extra: number[] }): string => {
    const deck: Deck = { id: newId(), name, main: content?.main ?? [], extra: content?.extra ?? [], updatedAt: Date.now() };
    setState((s) => ({ ...s, decks: [...s.decks, deck], selectedDeckId: s.selectedDeckId ?? deck.id }));
    return deck.id;
  }, []);

  const duplicateDeck = useCallback((id: string): string | null => {
    let created: string | null = null;
    setState((s) => {
      const src = s.decks.find((d) => d.id === id);
      if (!src) return s;
      const copy: Deck = { ...src, id: newId(), name: `${src.name} 사본`, main: [...src.main], extra: [...src.extra], updatedAt: Date.now() };
      created = copy.id;
      return { ...s, decks: [...s.decks, copy] };
    });
    return created;
  }, []);

  const deleteDeck = useCallback((id: string) => {
    setState((s) => {
      const decks = s.decks.filter((d) => d.id !== id);
      return { ...s, decks, selectedDeckId: s.selectedDeckId === id ? decks[0]?.id ?? null : s.selectedDeckId };
    });
  }, []);

  /** 계정과 맞춘 덱 목록으로 통째로 바꾸기 (고른 덱이 사라졌으면 첫 덱으로) */
  const replaceDecks = useCallback((decks: Deck[]) => {
    setState((s) => ({ ...s, decks, selectedDeckId: decks.some((d) => d.id === s.selectedDeckId) ? s.selectedDeckId : decks[0]?.id ?? null }));
  }, []);

  const selectDeck = useCallback((id: string) => setState((s) => ({ ...s, selectedDeckId: id })), []);
  const setDeckField = useCallback((id: string, field: FieldSkin) => setState((s) => ({ ...s, deckFields: { ...s.deckFields, [id]: field } })), []);
  const replaceDeckFields = useCallback((f: Record<string, FieldSkin>) => setState((s) => ({ ...s, deckFields: f })), []);
  const updateSettings = useCallback((patch: Partial<Settings>) => setState((s) => ({ ...s, settings: { ...s.settings, ...patch } })), []);

  return { state, updateDeck, createDeck, duplicateDeck, deleteDeck, selectDeck, updateSettings, replaceDecks, setDeckField, replaceDeckFields };
}

export type AppActions = Omit<ReturnType<typeof useAppState>, 'state'>;
