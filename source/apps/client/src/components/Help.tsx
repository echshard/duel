import { type ReactNode, useRef, useState } from 'react';
import './decks.css';
import './help.css';

type Section = { id: string; title: string; body: ReactNode };

/** 필드 배치 그림 (위가 상대, 아래가 나) */
function FieldMap() {
  const Z = ({ c, t }: { c: string; t: string }) => <span className={`hz ${c}`}>{t}</span>;
  const row = (cells: ReactNode[]) => <div className="hrow">{cells}</div>;
  return (
    <figure className="hmap" aria-label="필드 배치 그림">
      <div className="hmap-label">상대</div>
      {row([<Z key="a" c="pile" t="덱" />, <Z key="b" c="st pz" t="펜듈럼" />, <Z key="c" c="st" t="마법·함정" />, <Z key="d" c="st" t="마법·함정" />, <Z key="e" c="st" t="마법·함정" />, <Z key="f" c="st pz" t="펜듈럼" />, <Z key="g" c="pile" t="엑스트라" />])}
      {row([<Z key="a" c="pile" t="묘지" />, <Z key="b" c="mz" t="몬스터" />, <Z key="c" c="mz" t="몬스터" />, <Z key="d" c="mz" t="몬스터" />, <Z key="e" c="mz" t="몬스터" />, <Z key="f" c="mz" t="몬스터" />, <Z key="g" c="fz" t="필드" />])}
      {row([<span key="x" className="hz gap" />, <span key="y" className="hz gap" />, <Z key="a" c="emz" t="엑스트라 몬스터" />, <span key="z" className="hz gap" />, <Z key="b" c="emz" t="엑스트라 몬스터" />, <span key="w" className="hz gap" />, <span key="v" className="hz gap" />])}
      {row([<Z key="a" c="fz" t="필드" />, <Z key="b" c="mz" t="몬스터" />, <Z key="c" c="mz" t="몬스터" />, <Z key="d" c="mz" t="몬스터" />, <Z key="e" c="mz" t="몬스터" />, <Z key="f" c="mz" t="몬스터" />, <Z key="g" c="pile" t="묘지" />])}
      {row([<Z key="a" c="pile" t="엑스트라" />, <Z key="b" c="st pz" t="펜듈럼" />, <Z key="c" c="st" t="마법·함정" />, <Z key="d" c="st" t="마법·함정" />, <Z key="e" c="st" t="마법·함정" />, <Z key="f" c="st pz" t="펜듈럼" />, <Z key="g" c="pile" t="덱" />])}
      <div className="hmap-label me">나</div>
      <figcaption>제외 존은 묘지 옆에 있습니다. 두 사람이 엑스트라 몬스터 존 2칸을 같이 쓰며, 한 사람은 그중 1칸만 쓸 수 있습니다.</figcaption>
    </figure>
  );
}

const Key = ({ children }: { children: ReactNode }) => <b className="hk">{children}</b>;

const SECTIONS: Section[] = [
  {
    id: 'quick',
    title: '3분 요약',
    body: (
      <>
        <p className="lead">
          카드로 하는 1:1 대결이에요. <Key>상대 LP 8000을 0으로 만들면</Key> 이겨요.
        </p>
        <div className="quick">
          <div>
            <b>1. 내 턴이 오면</b>
            <span>덱에서 카드를 1장 뽑아요. 먼저 시작한 사람은 첫 턴에 뽑지 않아요.</span>
          </div>
          <div>
            <b>2. 몬스터를 내요</b>
            <span>패의 몬스터를 누르고 「일반 소환」. 턴에 1번이에요. 카드 효과로 더 낼 수도 있어요 (특수 소환).</span>
          </div>
          <div>
            <b>3. 공격해요</b>
            <span>오른쪽 아래 둥근 버튼으로 「배틀」에 들어가서, 내 몬스터를 누르고 「공격」. 첫 턴에는 공격할 수 없어요.</span>
          </div>
          <div>
            <b>4. 턴을 넘겨요</b>
            <span>둥근 버튼에서 「엔드」를 누르면 상대 차례예요.</span>
          </div>
          <div>
            <b>5. 상대 턴에는</b>
            <span>상대가 효과를 쓰면 아래에 띠가 떠요. 막을 카드가 있으면 누르고, 없으면 「체인하지 않음」.</span>
          </div>
        </div>
        <p className="note">
          헷갈리면 <Key>빛나는 카드</Key>를 보세요. 청록 테두리는 지금 쓸 수 있는 카드, 금색은 지금 고를 수 있는 카드예요. 카드를 누르면 왼쪽에 설명이 나와요.
        </p>
      </>
    ),
  },
  {
    id: 'faq',
    title: '자주 묻는 질문',
    body: (
      <dl className="glossary faq">
        <dt>카드를 눌러도 아무것도 안 떠요</dt>
        <dd>지금 쓸 수 없는 카드예요. 일반 소환은 턴에 1번뿐이고, 함정은 세트한 다음 턴부터 쓸 수 있어요. 카드 설명의 조건(「~할 경우」)도 확인해 보세요.</dd>
        <dt>엑스트라 덱 몬스터는 어떻게 내요?</dt>
        <dd>필드 옆 「엑스트라 덱」 묶음이 금색으로 빛나면 낼 수 있는 몬스터가 있어요. 눌러서 고르면 돼요. 재료는 카드에 적혀 있어요.</dd>
        <dt>상대가 뭘 할 때마다 띠가 떠요</dt>
        <dd>설정의 「상대가 발동했을 때 체인 확인」이 「켜기」라서 그래요. 「자동」으로 바꾸면 막을 카드가 있을 때만 떠요.</dd>
        <dt>패 트랩이 뭐예요?</dt>
        <dd>상대 턴에 패에서 버려서 상대의 효과를 막는 카드예요. 공용 카드 스카이블루, 플라워캣, 라우트, 벨이 있어요. 무엇을 막는지는 「카드 가이드」에서 볼 수 있어요.</dd>
        <dt>이 카드가 무슨 카드를 가져와요?</dt>
        <dd>홈 아래 「카드 가이드」에서 카드마다 쉬운 설명과, 가져올 수 있는 카드 목록을 볼 수 있어요.</dd>
        <dt>덱은 어떻게 짜요?</dt>
        <dd>처음엔 샘플 덱이 있어요. 홈 아래 「덱」에서 고치거나 새로 만들 수 있어요. 처음이면 테마 하나(BS, DH, 확격보)에 공용 패 트랩을 조금 섞는 게 쉬워요.</dd>
      </dl>
    ),
  },
  {
    id: 'win',
    title: '이기고 지는 법',
    body: (
      <ul>
        <li>
          상대의 <Key>LP가 0</Key>이 되면 이겨요. 둘 다 LP 8000으로 시작해요.
        </li>
        <li>
          카드를 뽑아야 하는데 <Key>덱이 비어 있으면</Key> 져요.
        </li>
        <li>「항복」을 누르면 져요.</li>
      </ul>
    ),
  },
  {
    id: 'turn',
    title: '한 턴의 흐름',
    body: (
      <>
        <p>오른쪽 아래 둥근 버튼이 지금 단계예요. 눌러서 다음 단계로 넘어가요.</p>
        <div className="phases">
          <div>
            <b>드로우</b>
            <span>덱에서 1장 뽑기. 먼저 시작한 사람의 첫 턴은 건너뛰어요.</span>
          </div>
          <div>
            <b>스탠바이</b>
            <span>보통은 그냥 지나가요.</span>
          </div>
          <div className="main">
            <b>메인 1</b>
            <span>가장 중요한 단계. 몬스터 내기, 마법 쓰기, 함정 엎어 두기(세트).</span>
          </div>
          <div className="battle">
            <b>배틀</b>
            <span>몬스터로 공격. 첫 턴에는 못 해요.</span>
          </div>
          <div className="main">
            <b>메인 2</b>
            <span>공격이 끝나고 한 번 더 카드를 쓸 수 있어요.</span>
          </div>
          <div>
            <b>엔드</b>
            <span>턴 끝. 상대 차례로 넘어가요.</span>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'field',
    title: '필드 보는 법',
    body: (
      <>
        <FieldMap />
        <ul>
          <li>
            <Key>몬스터 존</Key> 5칸: 몬스터를 놓는 곳.
          </li>
          <li>
            <Key>마법·함정 존</Key> 5칸: 마법·함정을 놓는 곳. 양 끝 2칸은 <Key>펜듈럼 존</Key>이기도 해요.
          </li>
          <li>
            <Key>엑스트라 몬스터 존</Key>: 가운데 2칸. 엑스트라 덱에서 나온 몬스터가 먼저 쓰는 칸이에요.
          </li>
          <li>
            <Key>묘지</Key>: 쓰거나 파괴된 카드가 가는 곳. 눌러서 볼 수 있어요.
          </li>
          <li>
            <Key>제외</Key>: 게임에서 빠진 카드가 가는 곳. 묘지보다 되돌리기 어려워요.
          </li>
          <li>
            몬스터 아래 숫자는 <Key>공격력 / 수비력</Key>이에요. 오르면 초록, 내리면 빨강이에요.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'cards',
    title: '카드의 종류',
    body: (
      <>
        <div className="kinds">
          <div className="kind k-mon">
            <b>몬스터</b>
            <p>필드에 나와 싸워요. 레벨(별), 공격력, 수비력이 있어요.</p>
          </div>
          <div className="kind k-spell">
            <b>마법</b>
            <p>내 메인 단계에 패에서 바로 써요. 「속공」 마법은 세트해 두면 상대 턴에도 쓸 수 있어요.</p>
          </div>
          <div className="kind k-trap">
            <b>함정</b>
            <p>먼저 엎어 두고(세트) <Key>다음 턴부터</Key> 써요. 상대 턴에 끼어드는 데 좋아요.</p>
          </div>
        </div>
        <p className="note">카드 틀 색: 주황 = 효과 몬스터, 보라 = 융합, 흰색 = 싱크로, 검정 = 엑시즈, 파랑 = 링크, 하늘 = 의식, 청록 = 마법, 자주 = 함정. 아래쪽이 청록이면 펜듈럼 몬스터예요.</p>
      </>
    ),
  },
  {
    id: 'summon',
    title: '몬스터를 내는 법',
    body: (
      <>
        <h3>일반 소환</h3>
        <ul>
          <li>
            패의 몬스터 1장을 <Key>턴에 1번</Key> 낼 수 있어요. 뒷면 수비로 내면 「세트」예요.
          </li>
          <li>
            레벨 5·6은 내 몬스터 1장, 레벨 7 이상은 2장을 <Key>릴리스</Key>(바쳐서 묘지로)해야 해요.
          </li>
        </ul>
        <h3>특수 소환</h3>
        <p>카드 효과로 내는 건 모두 특수 소환이에요. <Key>횟수 제한이 없어서</Key> 한 턴에 몬스터를 여러 마리 늘어놓을 수 있어요. 이걸 「전개」라고 해요.</p>
        <h3>엑스트라 덱 몬스터</h3>
        <p>「엑스트라 덱」 묶음이 금색으로 빛나면 낼 수 있어요. 종류마다 재료가 달라요.</p>
        <div className="kinds">
          <div className="kind k-fus">
            <b>융합</b>
            <p>융합 카드(예: DH의 「마인화」)로 정해진 재료를 합쳐요.</p>
          </div>
          <div className="kind k-syn">
            <b>싱크로</b>
            <p>
              튜너 1장 + 다른 몬스터. 레벨을 <Key>더해서</Key> 딱 맞추면 돼요. 예: 레벨 2 + 2 → 레벨 4.
            </p>
          </div>
          <div className="kind k-xyz">
            <b>엑시즈</b>
            <p>
              <Key>같은 레벨</Key> 몬스터 2장 이상을 겹쳐요. 밑에 깔린 카드(소재)를 떼서 효과를 써요.
            </p>
          </div>
          <div className="kind k-link">
            <b>링크</b>
            <p>몬스터를 링크 숫자만큼 묘지로 보내요. 레벨은 상관없어요. 링크 몬스터는 자기 링크 숫자만큼으로 셀 수 있어요.</p>
          </div>
          <div className="kind k-rit">
            <b>의식</b>
            <p>메인 덱에 넣고, 정해진 의식 효과로 레벨만큼 몬스터를 바쳐서 내요. 예: BS의 「스카이블루 • BC」.</p>
          </div>
          <div className="kind k-pend">
            <b>펜듈럼</b>
            <p>
              양 끝 펜듈럼 존에 놓을 수 있어요. 두 카드의 <Key>숫자(스케일) 사이 레벨</Key>의 몬스터를 한 번에 여러 장 낼 수 있어요 (턴에 1번). 파괴되면 묘지 대신 엑스트라 덱에 앞면으로 가요.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'battle',
    title: '전투',
    body: (
      <>
        <ul>
          <li>배틀 단계에서 내 몬스터를 누르고 「공격」, 그다음 상대 몬스터를 골라요. 상대 필드가 비었으면 상대를 바로 때려요 (공격력만큼 LP가 줄어요).</li>
          <li>몬스터마다 턴에 1번 공격해요.</li>
        </ul>
        <table className="htable">
          <thead>
            <tr>
              <th>상대 몬스터</th>
              <th>내가 더 세면</th>
              <th>같으면</th>
              <th>내가 더 약하면</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>공격 표시 (세로)</td>
              <td>상대 몬스터 파괴, 차이만큼 상대 LP 감소</td>
              <td>둘 다 파괴</td>
              <td>내 몬스터 파괴, 차이만큼 내 LP 감소</td>
            </tr>
            <tr>
              <td>수비 표시 (가로)</td>
              <td>상대 몬스터 파괴 (LP는 그대로)</td>
              <td>아무 일 없음</td>
              <td>차이만큼 내 LP 감소</td>
            </tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: 'chain',
    title: '체인 (효과가 겹칠 때)',
    body: (
      <>
        <p>
          누가 효과를 쓰면, 그게 처리되기 전에 상대도 맞받아 효과를 쓸 수 있어요. 이렇게 겹친 걸 <Key>체인</Key>이라고 해요.
        </p>
        <ul>
          <li>
            <Key>나중에 쓴 것부터</Key> 처리돼요. 상대가 서치(체인 1) → 내가 무효(체인 2)라면, 내 무효가 먼저 처리돼서 서치가 막혀요.
          </li>
          <li>상대가 효과를 쓰면 아래에 띠가 떠요. 쓸 카드가 금색으로 빛나면 누르고, 아니면 「체인하지 않음」.</li>
          <li>설정에서 띠가 얼마나 자주 뜰지 정할 수 있어요. 「자동」이면 막을 카드가 있을 때만 떠요.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'words',
    title: '카드 문장 읽는 법',
    body: (
      <dl className="glossary">
        <dt>1턴에 1번</dt>
        <dd>같은 이름의 카드는 그 효과를 턴에 한 번만 써요. 3장 있어도 마찬가지예요.</dd>
        <dt>~하고 발동할 수 있다</dt>
        <dd>효과를 쓰려고 먼저 내는 대가(코스트)예요. 효과가 막혀도 돌려받지 못해요.</dd>
        <dt>대상으로 하여</dt>
        <dd>발동할 때 카드를 미리 찍어요. 「대상이 되지 않는다」는 카드는 찍을 수 없어요.</dd>
        <dt>무효</dt>
        <dd>효과가 없던 일이 돼요. 무효가 된 몬스터는 회색으로 보여요.</dd>
        <dt>서치</dt>
        <dd>덱에서 원하는 카드를 찾아 패에 넣는 것.</dd>
        <dt>릴리스</dt>
        <dd>내 몬스터를 바쳐서 묘지로 보내는 것.</dd>
        <dt>소생</dt>
        <dd>묘지의 몬스터를 다시 필드로 꺼내는 것.</dd>
        <dt>패 트랩</dt>
        <dd>상대 턴에 패에서 버려서 쓰는 방해 카드. 스카이블루, 플라워캣, 라우트, 벨.</dd>
      </dl>
    ),
  },
  {
    id: 'deck',
    title: '덱 만들기 규칙',
    body: (
      <ul>
        <li>
          <Key>메인 덱 20~40장</Key>: 처음 손에 쥐고 뽑는 카드. 장수가 적을수록 원하는 카드가 잘 나와요.
        </li>
        <li>
          <Key>엑스트라 덱 0~15장</Key>: 융합·싱크로·엑시즈·링크 몬스터.
        </li>
        <li>
          같은 카드는 <Key>3장까지</Key>. 너무 강한 카드는 더 적게 넣어요 (홈 아래 「금제」에서 확인).
        </li>
        <li>홈 아래 「덱」 → 덱을 고르고 「덱 편집」. 카드 목록에서 +로 넣고, 덱의 카드를 오른쪽 클릭하면 빠져요.</li>
      </ul>
    ),
  },
  {
    id: 'house',
    title: '이 게임만의 규칙',
    body: (
      <ul>
        <li>
          <Key>코스트 특례</Key>: 대가로 보내야 할 카드가 보호 효과 때문에 안 보내지면, 그 카드를 고른 채로 대가 없이 발동할 수 있어요. 고른 카드는 그대로 남아요.
        </li>
        <li>사이드 덱은 없어요.</li>
        <li>카드 이름 뒤 괄호(예: 「(바이오코어)」)는 이름에 들어가지 않아요.</li>
      </ul>
    ),
  },
  {
    id: 'themes',
    title: '테마 소개',
    body: (
      <div className="themes">
        <div className="theme t-bs">
          <b>BS (바이오 소사이어티)</b>
          <p>코어 A·D·H를 모아 「바이오 코어 ADH」를 만들고, ADH를 바쳐 「스카이블루 • BC」를 의식 소환해요. 시작 카드: 바이오 코어 A, 플라워캣 • BS.</p>
        </div>
        <div className="theme t-dh">
          <b>DH (데먼헌터스)</b>
          <p>몬스터를 빠르게 늘린 뒤 「마인화」로 「버그의 마인」과 「가위의 마인」을 만들어요. 시작 카드: 스카이블루 · DH, DH 시선.</p>
        </div>
        <div className="theme t-hgb">
          <b>확격보</b>
          <p>싱크로 A, 엑시즈 B, 링크 차몽을 모두 만들어 링크 5 「스카이블루 BA」를 내요. 시작 카드: 스카이블루 · 확격보.</p>
        </div>
        <div className="theme t-gen">
          <b>공용</b>
          <p>어느 덱에나 넣는 패 트랩 4장. 스카이블루, 플라워캣, 라우트, 벨.</p>
        </div>
      </div>
    ),
  },
  {
    id: 'controls',
    title: '조작법',
    body: (
      <ul>
        <li>
          <Key>카드를 누르면</Key> 할 수 있는 행동(발동, 소환, 세트, 공격)이 아래에 떠요.
        </li>
        <li>카드를 고를 때는 아래 창에서 누르고(다시 누르면 취소) 「결정」.</li>
        <li>
          <Key>묘지 · 제외 · 엑스트라 덱 · 덱</Key> 칸을 누르면 목록이 열려요. 내 덱을 누르면 남은 카드도 볼 수 있어요.
        </li>
        <li>왼쪽 위는 카드 설명, 왼쪽 아래 「듀얼 기록」은 지금까지 일어난 일.</li>
        <li>연출이 길면 홈 → 설정 → 연출을 「빠르게」나 「끄기」로.</li>
      </ul>
    ),
  },
  {
    id: 'modes',
    title: '대전 방법',
    body: (
      <ul>
        <li>
          <Key>CPU 대전</Key>: 컴퓨터와 대전. 로그인 없이 바로 돼요. 난이도는 쉬움부터 초월까지 있어요. 처음이면 「쉬움」이나 「보통」부터 해 보세요.
        </li>
        <li>
          <Key>한 화면 2인 대전</Key>: 한 컴퓨터로 둘이 번갈아 해요.
        </li>
        <li>
          <Key>랭크 매치 · 프라이빗 룸</Key>: 온라인 대전. 로그인(닉네임과 비밀번호)이 필요해요. 프라이빗 룸은 6자리 코드를 친구에게 알려 주면 돼요.
        </li>
      </ul>
    ),
  },
];

export function Help({ onBack, onGuide, onTutorial }: { onBack: () => void; onGuide?: () => void; onTutorial?: () => void }) {
  const [active, setActive] = useState(SECTIONS[0].id);
  const bodyRef = useRef<HTMLDivElement>(null);
  const go = (id: string) => {
    setActive(id);
    document.getElementById(`help-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className="help dk">
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={onBack}>
          ← 홈
        </button>
        <h1>도움말</h1>
        <span className="dl-count">처음 하는 사람을 위한 규칙과 조작법</span>
        <div className="dl-top-actions">
          {onTutorial && (
            <button type="button" className="dk-btn" onClick={onTutorial}>
              튜토리얼로 배우기
            </button>
          )}
          {onGuide && (
            <button type="button" className="dk-btn" onClick={onGuide}>
              카드 가이드
            </button>
          )}
        </div>
      </header>
      <div className="help-body">
        <nav className="help-toc" aria-label="목차">
          {SECTIONS.map((s, i) => (
            <button key={s.id} type="button" className={active === s.id ? 'on' : ''} onClick={() => go(s.id)}>
              <span>{i + 1}</span>
              {s.title}
            </button>
          ))}
        </nav>
        <div
          className="help-content"
          ref={bodyRef}
          onScroll={() => {
            const top = bodyRef.current?.getBoundingClientRect().top ?? 0;
            let cur = SECTIONS[0].id;
            for (const s of SECTIONS) {
              const el = document.getElementById(`help-${s.id}`);
              if (el && el.getBoundingClientRect().top - top < 120) cur = s.id;
            }
            if (cur !== active) setActive(cur);
          }}
        >
          {SECTIONS.map((s, i) => (
            <section key={s.id} id={`help-${s.id}`} className="help-sec">
              <h2>
                <span>{i + 1}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
          <p className="help-end">더 궁금하면 「카드 가이드」에서 카드를 찾아보거나, CPU 대전 「쉬움」으로 직접 해 보세요.</p>
        </div>
      </div>
    </div>
  );
}
