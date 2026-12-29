/**
 * 사람결 웹 '내 명식 보기' 번들 엔트리.
 *
 * ⚠️ 계산 함수만 import한다. engine/src/interpret/ 의 해석·처방 원고
 * (themeAdvice·themeCaution·wealth-structure·natal 등 유료 문장)는 어떤 경로로도
 * 이 번들에 실리면 안 된다. 그래서 countTenGods(themes.ts)를 import하지 않고
 * — themes.ts 는 themeAdvice/themeCaution 원고 모듈을 끌고 온다 —
 * 같은 로직(천간 십성 + 지지 본기 십성, 일간 제외)을 TENGOD_GROUP 단일 출처로
 * 여기서 집계한다. 로직 전거: engine/src/interpret/themes.ts countTenGods().
 *
 * 빌드 (이 레포 루트에서; 엔진 레포가 ../ai_studio/saju 에 체크아웃돼 있어야 함):
 *   npx esbuild saramgyeol/myeongsik/src/entry.ts \
 *     --bundle --minify --format=iife --global-name=SaramgyeolMyeongsik \
 *     --charset=utf8 \
 *     --outfile=saramgyeol/myeongsik/myeongsik.js
 *
 * 빌드 후 반드시 유료 원고 누출 검증:
 *   grep -c "버는 길은 있는데\|뿌리가 얕아집니다\|재성이 겉에 드러나지\|신강 사주입니다" \
 *     saramgyeol/myeongsik/myeongsik.js   # → 0건이어야 함
 */
import { computeChart } from '../../../../ai_studio/saju/engine/src/chart';
import { computeElementBalance } from '../../../../ai_studio/saju/engine/src/wuxing';
import { TENGOD_GROUP } from '../../../../ai_studio/saju/engine/src/interpret/yongsin';
import type { SajuChart, SajuInput } from '../../../../ai_studio/saju/engine/src/types';
import type { TenGodGroup } from '../../../../ai_studio/saju/engine/src/interpret/yongsin';

export { computeChart, computeElementBalance, TENGOD_GROUP };
export type { SajuChart, SajuInput };

export type TenGodGroupCounts = Record<TenGodGroup, number>;

/**
 * 십성 5그룹 집계 — engine themes.ts countTenGods()와 동일 로직.
 * 천간 십성(일간 자신 제외) + 지지 십성(지장간 본기)을 TENGOD_GROUP으로 묶는다.
 * 성별은 쓰이지 않는다(엔진 실측: computeChart·countTenGods 모두 gender 미사용).
 */
export function countTenGodGroups(chart: SajuChart): TenGodGroupCounts {
  const counts: TenGodGroupCounts = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  const pillars = [chart.year, chart.month, chart.day];
  if (chart.hour) pillars.push(chart.hour);
  for (const p of pillars) {
    if (p.tenGodStem) counts[TENGOD_GROUP[p.tenGodStem]]++;
    if (p.tenGodBranch) counts[TENGOD_GROUP[p.tenGodBranch]]++;
  }
  return counts;
}
