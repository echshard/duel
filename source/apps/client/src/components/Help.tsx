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
    id: 'start',
    title: '처음이라면',
    body: (
      <>
        <p className="lead">
          두 사람이 각자 만든 카드 덱으로 싸우는 카드 게임입니다. 몬스터를 불러내 공격하고, 마법과 함정으로 흐름을 바꿔서 <Key>상대의 LP(생명력) 8000을 0으로 만들면</Key> 이깁니다.
        </p>
        <ol className="steps">
          <li>
            <b>덱 고르기</b>: 처음에는 샘플 덱이 들어 있습니다. 홈의 오른쪽 패널에서 대전에 쓸 덱을 고릅니다.
          </li>
          <li>
            <b>CPU 대전으로 연습</b>: 홈의 「CPU 대전」을 누르면 컴퓨터와 바로 붙을 수 있습니다. 서버나 로그인이 필요 없습니다.
          </li>
          <li>
            <b>모르면 카드를 눌러 보기</b>: 카드를 누르거나 마우스를 올리면 왼쪽에 그 카드의 전체 설명이 나옵니다.
          </li>
          <li>
            <b>빛나는 것이 지금 할 수 있는 것</b>: 청록색 테두리는 쓸 수 있는 카드, 금색은 지금 발동하거나 고를 수 있는 카드입니다.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'win',
    title: '이기고 지는 법',
    body: (
      <>
        <ul>
          <li>
            상대의 <Key>LP가 0</Key>이 되면 이깁니다. 두 사람 모두 LP 8000으로 시작합니다.
          </li>
          <li>
            드로우해야 할 때 <Key>덱이 비어 있으면</Key> 그 사람이 집니다 (덱 아웃). 덱에서 카드를 많이 꺼내 쓰는 덱은 조심해야 합니다.
          </li>
          <li>일부 카드 효과로 이기거나, 「항복」을 누르면 집니다.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'deck',
    title: '덱 만들기 규칙',
    body: (
      <>
        <ul>
          <li>
            <Key>메인 덱 20~40장</Key>: 처음 손에 쥐고 드로우하는 카드 더미입니다. 장수가 적을수록 원하는 카드가 잘 나오지만 덱 아웃에 가까워집니다.
          </li>
          <li>
            <Key>엑스트라 덱 0~15장</Key>: 융합·싱크로·엑시즈·링크 몬스터가 들어가는 별도 더미입니다. 처음부터 필드 옆에 놓여 있고, 조건을 맞추면 꺼내 씁니다.
          </li>
          <li>
            같은 카드는 <Key>3장까지</Key>입니다. 너무 강한 카드는 덜 넣게 정해져 있습니다 (금지 0장, 제한 1장, 준제한 2장). 목록은 홈 아래 「금제」 탭에서 볼 수 있고, 덱 편집 화면에서는 「덱에 n / 최대 장수」로 보입니다.
          </li>
          <li>덱 편집: 홈 아래 「덱」 → 덱을 고르고 「덱 편집」. 오른쪽 카드 목록에서 +로 넣고, 덱의 카드를 오른쪽 클릭하거나 카드 설명 아래 「빼기」로 뺍니다.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'turn',
    title: '한 턴의 흐름',
    body: (
      <>
        <p>두 사람이 번갈아 턴을 진행합니다. 한 턴은 아래 순서로 지나갑니다. 오른쪽 아래 동그란 버튼이 지금 단계이고, 눌러서 다음 단계로 넘어갑니다.</p>
        <div className="phases">
          <div>
            <b>드로우</b>
            <span>덱 맨 위 카드 1장을 패에 넣습니다. 맨 처음 턴(선공의 1턴)은 드로우하지 않습니다.</span>
          </div>
          <div>
            <b>스탠바이</b>
            <span>일부 카드 효과가 이때 처리됩니다. 보통은 그냥 지나갑니다.</span>
          </div>
          <div className="main">
            <b>메인 1</b>
            <span>
              핵심 단계. 몬스터를 소환하고, 마법을 쓰고, 함정을 엎어 둡니다 (세트).
            </span>
          </div>
          <div className="battle">
            <b>배틀</b>
            <span>몬스터로 공격합니다. 선공은 1턴째에 공격할 수 없습니다.</span>
          </div>
          <div className="main">
            <b>메인 2</b>
            <span>배틀이 끝난 뒤 한 번 더 메인 단계. 수비를 굳히는 데 씁니다.</span>
          </div>
          <div>
            <b>엔드</b>
            <span>턴을 마칩니다. 「엔드 페이즈에 ~」라고 적힌 효과가 처리됩니다.</span>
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
            <Key>몬스터 존</Key> 5칸: 몬스터를 놓습니다.
          </li>
          <li>
            <Key>마법·함정 존</Key> 5칸: 마법·함정 카드를 놓습니다. 양 끝 2칸은 <Key>펜듈럼 존</Key>을 겸합니다.
          </li>
          <li>
            <Key>엑스트라 몬스터 존</Key>: 가운데 줄 2칸. 엑스트라 덱에서 나온 몬스터가 쓰는 칸입니다 (아래 「엑스트라 덱 몬스터를 놓는 자리」 참고).
          </li>
          <li>
            <Key>필드 존</Key>: 필드 마법 1장 자리.
          </li>
          <li>
            <Key>묘지</Key>: 쓰고 난 카드, 파괴된 카드가 가는 곳. 앞면으로 쌓이고 누구나 볼 수 있습니다. 칸을 누르면 오른쪽에 목록이 열립니다.
          </li>
          <li>
            <Key>제외</Key>: 게임에서 빠진 카드가 가는 곳. 묘지보다 되돌리기 어렵습니다.
          </li>
          <li>
            몬스터 아래 판의 <Key>공 / 수</Key>는 공격력과 수비력입니다. 지금 표시 형식 쪽 숫자가 밝게 보이고, 올라가면 초록, 내려가면 빨강입니다. 왼쪽 위 동그라미는 레벨(★), 랭크(검은 ★), 링크(LINK-n)입니다.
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
            <p>필드에 나와 싸우는 카드. 레벨(별), 공격력, 수비력이 있습니다. 효과가 있는 몬스터는 적힌 능력을 씁니다. 「튜너」는 싱크로 소환에 꼭 필요한 몬스터입니다.</p>
          </div>
          <div className="kind k-spell">
            <b>마법</b>
            <p>자기 메인 단계에 패에서 바로 쓰는 카드. 일반(한 번 쓰고 묘지로), 지속(필드에 남음), 필드(필드 존에 놓음), 속공(상대 턴에도 쓸 수 있지만 세트한 턴에는 못 씀)이 있습니다.</p>
          </div>
          <div className="kind k-trap">
            <b>함정</b>
            <p>먼저 뒷면으로 엎어 두고(세트), <Key>다음 턴부터</Key> 상대 턴에도 쓸 수 있는 카드. 상대의 행동에 끼어들어 막는 용도가 많습니다.</p>
          </div>
        </div>
        <p className="note">카드 틀 색으로 종류를 구분할 수 있습니다: 주황 = 효과 몬스터, 보라 = 융합, 흰색 = 싱크로, 검정 = 엑시즈, 파랑 = 링크, 하늘 = 의식, 청록 = 마법, 자주 = 함정. 아래쪽이 청록인 카드는 펜듈럼 몬스터입니다.</p>
      </>
    ),
  },
  {
    id: 'summon',
    title: '몬스터를 내는 법 (소환)',
    body: (
      <>
        <h3>일반 소환 · 세트</h3>
        <ul>
          <li>
            패의 몬스터 1장을 <Key>한 턴에 1번</Key> 필드에 낼 수 있습니다. 공격 표시(세로)로 내면 일반 소환, 뒷면 수비 표시(가로)로 내면 세트입니다.
          </li>
          <li>
            레벨 5~6은 내 몬스터 1장을, 레벨 7 이상은 2장을 <Key>릴리스</Key>(바쳐서 묘지로)해야 낼 수 있습니다.
          </li>
        </ul>
        <h3>특수 소환</h3>
        <p>카드 효과나 정해진 방법으로 내는 것은 모두 특수 소환입니다. 횟수 제한이 없어서, 한 턴에 몬스터를 여러 마리 늘어놓는 것(전개)이 이 게임의 핵심입니다.</p>
        <h3>엑스트라 덱 몬스터</h3>
        <p>오른쪽(또는 왼쪽) 아래 「엑스트라 덱」이 금색으로 빛나면 지금 꺼낼 수 있는 몬스터가 있다는 뜻입니다. 누르면 아래에 목록이 뜹니다.</p>
        <div className="kinds">
          <div className="kind k-fus">
            <b>융합</b>
            <p>정해진 소재 몬스터들을 묘지 등으로 보내고 하나로 합칩니다. 보통 「융합」 계열 마법 카드가 필요합니다. 예: DH의 「마인화」.</p>
          </div>
          <div className="kind k-syn">
            <b>싱크로</b>
            <p>튜너 1장 + 튜너가 아닌 몬스터들을 묘지로 보내 소환합니다. 소재의 <Key>레벨 합계</Key>가 싱크로 몬스터의 레벨과 같아야 합니다. 예: 튜너 3 + 3 → 레벨 6.</p>
          </div>
          <div className="kind k-xyz">
            <b>엑시즈</b>
            <p>
              <Key>같은 레벨</Key>의 몬스터 2장 이상을 겹쳐서 소환합니다. 밑에 깔린 카드는 「소재」가 되고, 효과를 쓸 때 소재를 1개씩 떼어 냅니다. 레벨 대신 「랭크」를 가집니다.
            </p>
          </div>
          <div className="kind k-link">
            <b>링크</b>
            <p>
              몬스터를 링크 숫자만큼 묘지로 보내 소환합니다. 링크 몬스터를 소재로 쓰면 그 링크 숫자만큼으로 셀 수 있습니다. 화살표(링크 마커)가 가리키는 칸에 엑스트라 덱 몬스터를 놓을 수 있습니다.
            </p>
          </div>
          <div className="kind k-rit">
            <b>의식</b>
            <p>메인 덱에 들어가지만, 정해진 의식 효과로 몬스터를 릴리스해야 나올 수 있습니다. 예: BS의 「스카이블루 • BC」.</p>
          </div>
          <div className="kind k-pend">
            <b>펜듈럼</b>
            <p>
              펜듈럼 몬스터는 마법처럼 양 끝 펜듈럼 존에 놓을 수도 있습니다. 두 존의 <Key>스케일 숫자 사이</Key> 레벨의 몬스터를 패(와 엑스트라 덱의 앞면 펜듈럼)에서 <Key>한 번에 여러 장</Key> 특수 소환할 수 있습니다. 필드에서 묘지로 갈 때는 대신 엑스트라 덱에 앞면으로 갑니다.
            </p>
          </div>
        </div>
        <h3>엑스트라 덱 몬스터를 놓는 자리</h3>
        <ul>
          <li>융합·싱크로·엑시즈 몬스터: 메인 몬스터 존 아무 칸, 또는 엑스트라 몬스터 존.</li>
          <li>링크 몬스터, 엑스트라 덱에서 나오는 펜듈럼 몬스터: 엑스트라 몬스터 존, 또는 링크 마커가 가리키는 칸만.</li>
          <li>놓을 칸이 빛나면 원하는 칸을 누릅니다. 설정에서 「자동」으로 바꿀 수도 있습니다.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'battle',
    title: '전투',
    body: (
      <>
        <ul>
          <li>배틀 단계에서 공격 표시 몬스터를 누르고 「공격」을 고른 뒤 상대 몬스터를 고릅니다. 상대 필드에 몬스터가 없으면 상대에게 바로 공격합니다 (직접 공격: 공격력만큼 LP가 줄어듦).</li>
          <li>몬스터마다 한 턴에 한 번 공격합니다.</li>
        </ul>
        <table className="htable">
          <thead>
            <tr>
              <th>상대 몬스터</th>
              <th>내 공격력이 더 높으면</th>
              <th>같으면</th>
              <th>내 공격력이 더 낮으면</th>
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
              <td>상대 몬스터 파괴 (LP는 안 줄어듦)</td>
              <td>아무 일도 없음</td>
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
          누군가 카드 효과를 쓰면(발동), 그 효과가 처리되기 전에 상대도 맞받아 효과를 쓸 수 있습니다. 이렇게 겹친 줄을 <Key>체인</Key>이라고 합니다.
        </p>
        <ul>
          <li>
            처리는 <Key>나중에 쓴 것부터 거꾸로</Key> 합니다. 체인 1(상대의 서치) → 체인 2(내 무효)라면 내 무효가 먼저 처리되어 상대의 서치가 막힙니다.
          </li>
          <li>체인이 2개 이상 쌓이면 화면 가운데에 카드들이 나란히 서고, 처리되는 순서대로 하나씩 빛납니다.</li>
          <li>
            상대가 효과를 쓰면 아래에 「체인하시겠습니까?」 띠가 뜹니다. 쓸 카드가 금색으로 빛나니 누르면 되고, 쓰지 않으려면 <Key>체인하지 않음</Key>을 누릅니다.
          </li>
          <li>설정의 「상대가 발동했을 때 체인 확인」에서 얼마나 자주 물어볼지 정할 수 있습니다.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'words',
    title: '카드 문장 읽는 법',
    body: (
      <>
        <dl className="glossary">
          <dt>1턴에 1번</dt>
          <dd>그 이름의 카드는 같은 효과를 한 턴에 한 번만 씁니다. 같은 카드를 3장 가지고 있어도 마찬가지입니다.</dd>
          <dt>~하고 발동할 수 있다 (코스트)</dt>
          <dd>효과를 쓰기 위해 먼저 치르는 대가입니다. 효과가 무효가 되어도 돌려받지 못합니다.</dd>
          <dt>대상으로 하여</dt>
          <dd>발동할 때 카드를 미리 지목합니다. 「대상이 되지 않는다」는 카드에는 쓸 수 없습니다.</dd>
          <dt>무효</dt>
          <dd>「발동을 무효」는 카드 자체가 쓰이지 않은 것처럼, 「효과를 무효」는 효과만 사라집니다. 무효가 된 몬스터는 회색으로 변하고 금지 표시가 뜹니다.</dd>
          <dt>~했을 경우 / ~했을 때</dt>
          <dd>어떤 일이 일어나면 자동으로 쓸 기회가 오는 효과(유발 효과)입니다. 「~했을 때」는 그 직후가 아니면 놓칠 수 있습니다.</dd>
          <dt>서치</dt>
          <dd>덱에서 원하는 카드를 찾아 패에 넣는 것.</dd>
          <dt>릴리스</dt>
          <dd>내 몬스터를 바쳐서 묘지로 보내는 것.</dd>
          <dt>소생</dt>
          <dd>묘지의 몬스터를 다시 필드로 특수 소환하는 것.</dd>
          <dt>표시 형식</dt>
          <dd>공격 표시(세로)와 수비 표시(가로). 뒷면 수비 표시는 상대가 무슨 카드인지 모릅니다.</dd>
          <dt>패 트랩</dt>
          <dd>상대 턴에 패에서 바로 버려서 쓰는 방해 카드. 공용 카드 4장(스카이블루, 플라워캣, 라우트, 벨)이 여기에 해당합니다.</dd>
        </dl>
      </>
    ),
  },
  {
    id: 'house',
    title: '이 게임만의 규칙',
    body: (
      <ul>
        <li>
          <Key>코스트 특례</Key>: 코스트로 치러야 할 카드가 보호 효과 때문에 파괴·제외·릴리스 등이 되지 않으면, 그 카드를 고른 채로 <Key>코스트를 치르지 않고 발동</Key>할 수 있습니다. 고른 카드는 그대로 남습니다.
        </li>
        <li>메인 덱은 20장부터 만들 수 있습니다 (사이드 덱은 없음).</li>
        <li>카드 이름 뒤의 괄호 설명(예: 「(바이오코어)」)은 카드 이름에 들어가지 않습니다.</li>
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
          <p>「코어」 몬스터 A·D·H를 모아 융합 「바이오 코어 ADH」를 만들고, 그것을 바쳐 의식 몬스터 「스카이블루 • BC」를 부르는 덱. BC는 상대 효과를 받지 않고 상대 효과를 무효로 합니다. 시작 카드: 바이오 코어 A, 플라워캣 • BS.</p>
        </div>
        <div className="theme t-dh">
          <b>DH (데먼헌터스)</b>
          <p>「마인화」로 패·필드·묘지의 몬스터를 합쳐 융합 「마인」을 꺼내고, 링크 「D 가위」로 몬스터를 늘리는 덱. 상대 카드를 파괴·제외하는 효과가 많습니다.</p>
        </div>
        <div className="theme t-hgb">
          <b>확격보</b>
          <p>펜듈럼·싱크로·엑시즈·링크를 모두 써서 최종적으로 링크 5 「스카이블루 BA」까지 가는 덱. 스카이블루 · 확격보 한 장으로 랭크 9 「스카이블루 B」까지 갈 수 있습니다.</p>
        </div>
        <div className="theme t-gen">
          <b>공용</b>
          <p>어느 덱에나 넣는 패 트랩 4장. 스카이블루(덱을 쓰는 효과 무효), 플라워캣(그 턴 덱에서 패에 넣기 금지), 라우트(상대 몬스터 효과 무효), 벨(묘지를 쓰는 효과의 발동 무효).</p>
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
          <Key>카드를 누르면</Key> 그 카드로 할 수 있는 행동(발동, 소환, 세트, 공격 등)이 화면 아래에 뜹니다.
        </li>
        <li>카드를 고를 때는 아래 창에서 누르고(다시 누르면 취소) 「결정」을 누릅니다. 필드의 카드를 직접 누를 때도 있습니다.</li>
        <li>
          <Key>묘지 · 제외 · 엑스트라 덱</Key> 칸을 누르면 오른쪽에 목록이 열립니다.
        </li>
        <li>왼쪽 위는 카드 설명, 왼쪽 아래 「듀얼 기록」은 지금까지 일어난 일입니다.</li>
        <li>오른쪽 아래 동그란 버튼: 다음 단계(배틀, 엔드)로 넘어갑니다.</li>
        <li>연출이 길면 홈 → 설정 → 연출을 「빠르게」나 「끄기」로. 에이스 몬스터 등장 연출은 화면을 누르면 넘어갑니다.</li>
      </ul>
    ),
  },
  {
    id: 'modes',
    title: '대전 방법',
    body: (
      <ul>
        <li>
          <Key>CPU 대전</Key>: 컴퓨터와 대전. 기본 상대는 확격보 덱입니다. 서버 없이 바로 됩니다.
        </li>
        <li>
          <Key>한 화면 2인 대전</Key>: 한 컴퓨터로 둘이 번갈아 합니다. 차례가 바뀔 때 화면을 가려 서로의 패를 못 보게 할 수 있습니다.
        </li>
        <li>
          <Key>랭크 매치 · 프라이빗 룸</Key>: 온라인 대전. 게임 서버가 켜져 있어야 하고 로그인(닉네임과 비밀번호)이 필요합니다. 프라이빗 룸은 6자리 코드를 친구에게 알려 주면 됩니다.
        </li>
      </ul>
    ),
  },
];

export function Help({ onBack }: { onBack: () => void }) {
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
          <p className="help-end">더 궁금한 것이 있으면 카드 설명을 읽어 보고, CPU 대전으로 직접 해 보세요.</p>
        </div>
      </div>
    </div>
  );
}
