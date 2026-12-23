import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { PublicUser } from '@core-duel/engine/online';

export interface StoredDeck {
  id: string;
  name: string;
  main: number[];
  extra: number[];
  updatedAt: number;
}

/** 계정에 붙는 꾸미기·업적 (덱과 따로 저장) */
export interface StoredProfile {
  achievements: { transcendWins: Record<string, number>; bsField?: number };
  deckFields: Record<string, 'normal' | 'bs'>;
}

export class Db {
  private db: DatabaseSync;
  /** 쓰기가 있을 때마다 불린다 (외부 보관용) */
  onWrite: (() => void) | null = null;
  private wrote() {
    this.onWrite?.();
  }
  /** WAL 내용을 본 파일에 합친다 (파일 통째로 복사하기 전에) */
  checkpoint() {
    this.db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
  }

  constructor(file: string) {
    if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
    this.db = new DatabaseSync(file);
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE COLLATE NOCASE,
        pass TEXT NOT NULL,
        rating INTEGER NOT NULL DEFAULT 1500,
        wins INTEGER NOT NULL DEFAULT 0,
        losses INTEGER NOT NULL DEFAULT 0,
        created INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        created INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS decks (
        user_id INTEGER NOT NULL,
        id TEXT NOT NULL,
        name TEXT NOT NULL,
        main TEXT NOT NULL,
        extra TEXT NOT NULL,
        updated INTEGER NOT NULL,
        PRIMARY KEY (user_id, id)
      );
      CREATE TABLE IF NOT EXISTS profiles (
        user_id INTEGER PRIMARY KEY,
        data TEXT NOT NULL,
        updated INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS matches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ranked INTEGER NOT NULL,
        p0 INTEGER NOT NULL,
        p1 INTEGER NOT NULL,
        winner INTEGER,
        reason TEXT NOT NULL,
        log TEXT NOT NULL,
        replay TEXT NOT NULL,
        created INTEGER NOT NULL
      );
    `);
  }

  // ───── 계정 ─────
  private hash(password: string): string {
    const salt = randomBytes(16);
    const h = scryptSync(password, salt, 32);
    return `scrypt$${salt.toString('base64')}$${h.toString('base64')}`;
  }
  private verify(password: string, stored: string): boolean {
    const [, salt, h] = stored.split('$');
    if (!salt || !h) return false;
    const got = scryptSync(password, Buffer.from(salt, 'base64'), 32);
    const want = Buffer.from(h, 'base64');
    return got.length === want.length && timingSafeEqual(got, want);
  }

  createUser(name: string, password: string): PublicUser {
    const info = this.db.prepare('INSERT INTO users (name, pass, created) VALUES (?, ?, ?)').run(name, this.hash(password), Date.now());
    this.wrote();
    return this.getUser(Number(info.lastInsertRowid))!;
  }
  login(name: string, password: string): PublicUser | null {
    const row = this.db.prepare('SELECT id, pass FROM users WHERE name = ?').get(name) as { id: number; pass: string } | undefined;
    if (!row || !this.verify(password, row.pass)) return null;
    return this.getUser(row.id);
  }
  nameTaken(name: string): boolean {
    return !!this.db.prepare('SELECT 1 FROM users WHERE name = ?').get(name);
  }
  getUser(id: number): PublicUser | null {
    const r = this.db.prepare('SELECT id, name, rating, wins, losses FROM users WHERE id = ?').get(id) as PublicUser | undefined;
    return r ? { ...r } : null;
  }
  newSession(userId: number): string {
    const token = randomBytes(24).toString('base64url');
    this.db.prepare('INSERT INTO sessions (token, user_id, created) VALUES (?, ?, ?)').run(token, userId, Date.now());
    this.wrote();
    return token;
  }
  userByToken(token: string | null | undefined): PublicUser | null {
    if (!token) return null;
    const r = this.db.prepare('SELECT user_id FROM sessions WHERE token = ?').get(token) as { user_id: number } | undefined;
    return r ? this.getUser(r.user_id) : null;
  }
  deleteSession(token: string): void {
    this.db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    this.wrote();
  }

  // ───── 덱 ─────
  getDecks(userId: number): StoredDeck[] {
    const rows = this.db.prepare('SELECT id, name, main, extra, updated FROM decks WHERE user_id = ? ORDER BY updated').all(userId) as {
      id: string;
      name: string;
      main: string;
      extra: string;
      updated: number;
    }[];
    return rows.map((r) => ({ id: r.id, name: r.name, main: JSON.parse(r.main), extra: JSON.parse(r.extra), updatedAt: r.updated }));
  }
  getDeck(userId: number, deckId: string): StoredDeck | null {
    return this.getDecks(userId).find((d) => d.id === deckId) ?? null;
  }
  replaceDecks(userId: number, decks: StoredDeck[]): void {
    this.db.exec('BEGIN');
    try {
      this.db.prepare('DELETE FROM decks WHERE user_id = ?').run(userId);
      const ins = this.db.prepare('INSERT INTO decks (user_id, id, name, main, extra, updated) VALUES (?, ?, ?, ?, ?, ?)');
      for (const d of decks) ins.run(userId, d.id, d.name, JSON.stringify(d.main), JSON.stringify(d.extra), d.updatedAt);
      this.db.exec('COMMIT');
      this.wrote();
    } catch (e) {
      this.db.exec('ROLLBACK');
      throw e;
    }
  }

  // ───── 업적·필드 ─────
  getProfile(userId: number): StoredProfile {
    const row = this.db.prepare('SELECT data FROM profiles WHERE user_id = ?').get(userId) as { data: string } | undefined;
    if (row) {
      try {
        const p = JSON.parse(row.data) as StoredProfile;
        return { achievements: { transcendWins: p.achievements?.transcendWins ?? {}, bsField: p.achievements?.bsField }, deckFields: p.deckFields ?? {} };
      } catch {
        /* 깨진 값은 처음부터 */
      }
    }
    return { achievements: { transcendWins: {} }, deckFields: {} };
  }
  setProfile(userId: number, p: StoredProfile): void {
    this.db
      .prepare('INSERT INTO profiles (user_id, data, updated) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated = excluded.updated')
      .run(userId, JSON.stringify(p), Date.now());
    this.wrote();
  }

  // ───── 전적 ─────
  applyResult(winnerId: number | null, loserId: number | null, ratings?: { winner: number; loser: number }): void {
    if (winnerId !== null) this.db.prepare('UPDATE users SET wins = wins + 1' + (ratings ? ', rating = ?' : '') + ' WHERE id = ?').run(...((ratings ? [ratings.winner, winnerId] : [winnerId]) as [number, number]));
    this.wrote();
    if (loserId !== null) this.db.prepare('UPDATE users SET losses = losses + 1' + (ratings ? ', rating = ?' : '') + ' WHERE id = ?').run(...((ratings ? [ratings.loser, loserId] : [loserId]) as [number, number]));
  }
  saveMatch(m: { ranked: boolean; p0: number; p1: number; winner: number | null; reason: string; log: unknown; replay: unknown }): number {
    const info = this.db
      .prepare('INSERT INTO matches (ranked, p0, p1, winner, reason, log, replay, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(m.ranked ? 1 : 0, m.p0, m.p1, m.winner, m.reason, JSON.stringify(m.log), JSON.stringify(m.replay), Date.now());
    this.wrote();
    return Number(info.lastInsertRowid);
  }
  /** 내가 참가한 대전의 리플레이 (시드, 선공, 덱, 응답) */
  matchReplay(matchId: number, userId: number) {
    const r = this.db
      .prepare(
        `SELECT m.replay, m.p0, m.p1, m.winner, m.created, m.reason, u0.name AS n0, u1.name AS n1
         FROM matches m JOIN users u0 ON u0.id = m.p0 JOIN users u1 ON u1.id = m.p1 WHERE m.id = ?`,
      )
      .get(matchId) as { replay: string; p0: number; p1: number; winner: number | null; created: number; reason: string; n0: string; n1: string } | undefined;
    if (!r || (r.p0 !== userId && r.p1 !== userId)) return null;
    const replay = JSON.parse(r.replay) as unknown;
    if (!replay) return null;
    return {
      replay,
      names: [r.n0, r.n1] as [string, string],
      viewSeat: r.p0 === userId ? 0 : 1,
      winner: r.winner === null ? null : r.winner === r.p0 ? 0 : 1,
      created: r.created,
      reason: r.reason,
    };
  }
  recentMatches(userId: number, limit = 20) {
    const rows = this.db
      .prepare(
        `SELECT m.id, m.ranked, m.winner, m.reason, m.created, m.log, u0.name AS n0, u1.name AS n1, m.p0, m.p1
         FROM matches m JOIN users u0 ON u0.id = m.p0 JOIN users u1 ON u1.id = m.p1
         WHERE m.p0 = ? OR m.p1 = ? ORDER BY m.id DESC LIMIT ?`,
      )
      .all(userId, userId, limit) as { id: number; ranked: number; winner: number | null; reason: string; created: number; log: string; n0: string; n1: string; p0: number; p1: number }[];
    return rows.map((r) => ({
      id: r.id,
      ranked: !!r.ranked,
      opponent: r.p0 === userId ? r.n1 : r.n0,
      result: r.winner === null ? 'draw' : r.winner === userId ? 'win' : 'lose',
      reason: r.reason,
      created: r.created,
      log: JSON.parse(r.log) as string[],
    }));
  }
}
