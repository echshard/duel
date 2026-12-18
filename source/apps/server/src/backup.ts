// 무료 호스팅(Render Free 등)은 서버가 잠들거나 재시작할 때 파일이 지워진다.
// 그래서 DATABASE_URL(무료 Postgres, 예: Neon)이 있으면 SQLite 파일 통째로 거기에 보관한다.
//  - 켜질 때: Postgres에서 받아 와 DB_FILE로 복원
//  - 쓸 때마다: 몇 초 모았다가 올림
//  - 꺼질 때(SIGTERM): 마지막으로 한 번 더 올림
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import pg from 'pg';

const KEY = 'core-duel.db';

export class Backup {
  private pool: pg.Pool;
  private timer: NodeJS.Timeout | null = null;
  private running: Promise<void> | null = null;
  private dirty = false;

  constructor(
    url: string,
    private file: string,
  ) {
    this.pool = new pg.Pool({ connectionString: url, max: 2, ssl: /sslmode=disable/.test(url) ? false : { rejectUnauthorized: false } });
  }

  /** 서버를 열기 전에 한 번: 보관본이 있으면 파일로 복원한다 */
  async restore(): Promise<boolean> {
    await this.pool.query('CREATE TABLE IF NOT EXISTS core_duel_backup (key TEXT PRIMARY KEY, data BYTEA NOT NULL, updated BIGINT NOT NULL)');
    const r = await this.pool.query<{ data: Buffer }>('SELECT data FROM core_duel_backup WHERE key = $1', [KEY]);
    if (!r.rows[0]) return false;
    mkdirSync(dirname(this.file), { recursive: true });
    for (const ext of ['-wal', '-shm']) if (existsSync(this.file + ext)) rmSync(this.file + ext);
    writeFileSync(this.file, r.rows[0].data);
    return true;
  }

  /** DB에 무언가 쓴 뒤 부른다. 3초 동안 모아서 한 번에 올린다 */
  schedule(snapshot: () => Buffer) {
    this.dirty = true;
    if (this.timer) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.flush(snapshot);
    }, 3000);
  }

  async flush(snapshot: () => Buffer): Promise<void> {
    if (this.running) await this.running;
    if (!this.dirty) return;
    this.dirty = false;
    this.running = (async () => {
      try {
        const data = snapshot();
        await this.pool.query(
          'INSERT INTO core_duel_backup (key, data, updated) VALUES ($1, $2, $3) ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated = EXCLUDED.updated',
          [KEY, data, Date.now()],
        );
      } catch (e) {
        this.dirty = true;
        console.error('[backup] 올리기 실패, 다음에 다시 시도합니다:', (e as Error).message);
      } finally {
        this.running = null;
      }
    })();
    await this.running;
  }

  async close() {
    if (this.timer) clearTimeout(this.timer);
    await this.pool.end();
  }
}

/** 열린 SQLite DB의 현재 내용을 한 파일 크기의 Buffer로 만든다 */
export function readSnapshot(file: string, checkpoint: () => void): Buffer {
  checkpoint();
  return readFileSync(file);
}
