import { useState } from 'react';
import { LESSONS, type Lesson } from '@core-duel/shared';
import { CARDS } from '../data';
import { CardFrame } from '../components/CardFrame';
import '../components/decks.css';
import './tutorial.css';

const PROGRESS_KEY = 'core-duel.tutorial.done';

export function loadDone(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}
export function markDone(id: string) {
  try {
    const s = loadDone();
    s.add(id);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...s]));
  } catch {
    /* 저장 못 해도 진행에는 문제없다 */
  }
}

/** **굵게** 만 지원하는 짧은 글 (줄바꿈 포함) */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, j) => (
        <span key={j} className="rt-line">
          {line.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}
        </span>
      ))}
    </>
  );
}

const BASICS = LESSONS.filter((l) => l.track === 'basic');
const TRACKS: { track: Lesson['track']; name: string; cls: string; key: string; blurb: string }[] = [
  { track: 'BS', name: 'BS · 바이오 소사이어티', cls: 't-bs', key: '스카이블루 • BC', blurb: '코어 몬스터 셋을 모아 의식 몬스터 BC로. 상대 효과를 무효로 하는 단단한 마무리.' },
  { track: 'DH', name: 'DH · 데먼헌터스', cls: 't-dh', key: '버그의 마인', blurb: '몬스터를 빠르게 늘리고 마인화로 융합 두 번. 상대의 마법·몬스터 효과를 모두 막아요.' },
  { track: '확격보', name: '확격보', cls: 't-hgb', key: '확격보 · 스카이블루 BA', blurb: '싱크로·엑시즈·링크를 모두 쓰는 긴 전개. 레벨을 9로 바꾸는 게 핵심이에요.' },
];

const cardByName = (n: string) => CARDS.find((c) => c.name === n);

export function TutorialScreen({ onBack, onStart, initial }: { onBack: () => void; onStart: (id: string) => void; initial?: string | null }) {
  const [sel, setSel] = useState<string | null>(initial ?? null);
  const done = loadDone();
  const lesson = LESSONS.find((l) => l.id === sel) ?? null;
  const basicsDone = BASICS.filter((l) => done.has(l.id)).length;
  const nextBasic = BASICS.find((l) => !done.has(l.id));

  return (
    <div className={`tut dk${lesson ? ' has-sel' : ''}`}>
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={lesson ? () => setSel(null) : onBack}>
          {lesson ? '← 목록' : '← 홈'}
        </button>
        <h1>튜토리얼</h1>
        <span className="dl-count">
          기초 {basicsDone} / {BASICS.length}
        </span>
      </header>

      <div className="tut-body">
        <div className="tut-list">
          <section className="tut-sec">
            <h2>1. 기초</h2>
            <p className="tut-lead">처음이라면 위에서부터 차례대로. 한 레슨은 1~3분이면 끝나요.</p>
            <ol className="tut-path">
              {BASICS.map((l, i) => (
                <li key={l.id}>
                  <button type="button" className={`tut-item${sel === l.id ? ' on' : ''}${done.has(l.id) ? ' done' : ''}${nextBasic?.id === l.id ? ' next' : ''}`} onClick={() => setSel(l.id)}>
                    <span className="ti-num" aria-hidden="true">
                      {done.has(l.id) ? '✓' : i + 1}
                    </span>
                    <span className="ti-text">
                      <b>{l.title}</b>
                      <small>{l.summary}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </section>

          <section className="tut-sec">
            <h2>2. 덱 배우기</h2>
            <p className="tut-lead">기초를 마쳤다면 덱 하나를 골라 실제 전개를 따라 해 보세요. 마지막엔 상대를 막는 필드가 완성돼요.</p>
            <div className="tut-tracks">
              {TRACKS.map((t) => {
                const ls = LESSONS.filter((l) => l.track === t.track);
                const key = cardByName(t.key);
                return (
                  <div key={t.track} className={`tut-track ${t.cls}`}>
                    <div className="tt-art">{key && <CardFrame card={key} />}</div>
                    <div className="tt-body">
                      <b className="tt-name">{t.name}</b>
                      <p>{t.blurb}</p>
                      {ls.map((l) => (
                        <button key={l.id} type="button" className={`tut-item small${sel === l.id ? ' on' : ''}${done.has(l.id) ? ' done' : ''}`} onClick={() => setSel(l.id)}>
                          <span className="ti-num" aria-hidden="true">
                            {done.has(l.id) ? '✓' : '▶'}
                          </span>
                          <span className="ti-text">
                            <b>{l.title.replace(/^[^:]+:\s*/, '')}</b>
                            <small>{l.summary}</small>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="tut-detail">
          {lesson ? (
            <LessonIntro lesson={lesson} done={done.has(lesson.id)} onStart={() => onStart(lesson.id)} />
          ) : (
            <div className="tut-empty">
              <p>왼쪽에서 레슨을 고르세요.</p>
              {nextBasic && (
                <button type="button" className="btn primary" onClick={() => setSel(nextBasic.id)}>
                  {basicsDone ? '이어서 하기' : '처음부터 시작'}: {nextBasic.title}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LessonIntro({ lesson, done, onStart }: { lesson: Lesson; done: boolean; onStart: () => void }) {
  const cards = (lesson.cards ?? []).map(cardByName).filter((c): c is NonNullable<typeof c> => !!c);
  return (
    <article className="tut-intro">
      <span className="tut-kicker">{lesson.track === 'basic' ? '기초' : `덱 · ${lesson.track}`}{done ? ' · 완료' : ''}</span>
      <h2>{lesson.title}</h2>
      {lesson.intro.map((t, i) => (
        <p key={i}>
          <RichText text={t} />
        </p>
      ))}
      {cards.length > 0 && (
        <div className="tut-cards">
          {cards.map((c) => (
            <div key={c.id} className="tut-card">
              <CardFrame card={c} />
            </div>
          ))}
        </div>
      )}
      <div className="tut-start">
        <span className="muted">연습 화면에서는 반짝이는 카드와 버튼을 누르면 돼요. 단계 {lesson.steps.length}개.</span>
        <button type="button" className="btn primary big" onClick={onStart}>
          {done ? '다시 연습하기' : '연습 시작'}
        </button>
      </div>
    </article>
  );
}
