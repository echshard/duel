import type { Card } from '@core-duel/shared';
import { type ReactNode, useState } from 'react';
import { CardFrame } from './CardFrame';
import { LiveViewer, useBosses } from './LiveArt';

function TextBlock({ title, text }: { title?: string; text: string }) {
  return (
    <section className="detail-text">
      {title && <h3>{title}</h3>}
      <p>{text}</p>
    </section>
  );
}

export function CardDetail({ card, actions, note }: { card: Card | null; actions?: ReactNode; note?: string | null }) {
  const bosses = useBosses();
  const [live, setLive] = useState(false);
  const boss = card ? bosses?.get(card.id) : undefined;
  if (!card)
    return (
      <div className="detail empty">
        <p>카드를 누르면 여기에서 카드 틀과 효과 텍스트를 볼 수 있습니다.</p>
      </div>
    );
  const t = card.texts;
  return (
    <div className="detail">
      <CardFrame card={card} />
      {actions}
      {boss && (
        <button type="button" className="live-open" style={{ ['--accent' as string]: boss.color }} onClick={() => setLive(true)}>
          라이브 일러스트 보기
        </button>
      )}
      {boss && live && <LiveViewer boss={boss} name={card.name} onClose={() => setLive(false)} />}
      <div className="detail-body">
        {note && <p className="treated now">{note}</p>}
        {card.treatedAsNote && <p className="treated">{card.treatedAsNote}</p>}
        {card.materials && <TextBlock title={card.materials.includes('소재') ? undefined : '소재'} text={card.materials} />}
        {t.pendulum && <TextBlock title="펜듈럼 효과" text={t.pendulum} />}
        {t.monster && <TextBlock title={t.pendulum ? '몬스터 효과' : undefined} text={t.monster} />}
        {t.effect && <TextBlock text={t.effect} />}
      </div>
    </div>
  );
}
