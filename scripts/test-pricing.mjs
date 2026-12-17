import assert from "node:assert/strict";
import test from "node:test";
import { DOUBLE_LIFTING, DOUBLE_LIFTING_NOTE, SHURINK_PRICES, VOLNEWMER_PRICES, won, wonDigits, FLAT_WART_PRICE_GROUPS, FLAT_WART_SIDE_PRICES, FLAT_WART_PACKAGE_NOTE, SPOT_RETOUCH_POLICY, skinPrice } from "../src/lib/pricing.ts";

test("금액을 줄여 써도 만·천·백 자리의 값이 유지된다", () => {
  for (const [amount, label] of [
    [0, "0원"], [1100, "1천1백원"], [13400, "1만3천4백원"],
    [16500, "1만6천5백원"], [28400, "2만8천4백원"], [30000, "3만원"],
    [44000, "4만4천원"], [50800, "5만8백원"], [88000, "8만8천원"],
    [99000, "9만9천원"], [264000, "26만4천원"], [690000, "69만원"],
  ]) {
    assert.equal(won(amount), label);
    assert.equal(wonDigits(amount) + "원", label);
  }
});

test("잘못된 금액을 반올림해 표시하지 않는다", () => {
  for (const amount of [-1, 88.8, NaN, Infinity]) assert.throws(() => won(amount), RangeError);
});

test("편평사마귀 무제한 부위별 요금과 별도 리터치 기준", () => {
  const [torso, face, packages] = FLAT_WART_PRICE_GROUPS;
  assert.deepEqual(torso.rows.map(r => [r.name, skinPrice(r.price)]), [
    ["가슴", "27.5만원"], ["복부", "33만원"], ["등", "33만원"], ["허리", "27.5만원"],
  ]);
  assert.deepEqual(face.rows.map(r => [r.name, r.price]), [
    ["얼굴 전체", 165000], ["목 전체", 165000], ["얼굴＋앞목", 220000], ["얼굴＋목 앞뒤", 275000],
  ]);
  assert.deepEqual(packages.rows.map(r => [r.name, r.includes, r.price]), [
    ["상체 전면", "얼굴＋앞목＋가슴＋복부", 660000],
    ["상체 후면", "뒷목＋등＋허리", 550000],
    ["상반신 전체", "상체 전면＋상체 후면", 1100000],
  ]);
  assert.match(FLAT_WART_PACKAGE_NOTE, /팔·겨드랑이·엉덩이.*제외/);
  assert.deepEqual(FLAT_WART_SIDE_PRICES.map(r => [r.name, r.one, r.both]), [
    ["윗팔", 165000, 275000], ["아래팔", 165000, 275000], ["팔 전체", 275000, 440000],
    ["허벅지", 220000, 330000], ["무릎 아래", 220000, 330000], ["다리 전체", 330000, 550000],
    ["겨드랑이", 110000, 165000], ["엉덩이", 165000, 220000],
  ]);
  assert.deepEqual(SPOT_RETOUCH_POLICY, { afterWeeks: 4, withinMonths: 6, perLesion: 4900, perArea: 55000 });
});

test("더블리프팅은 매회 각 300샷이며 단독 시술 요금은 별도로 유지한다", () => {
  assert.equal(DOUBLE_LIFTING.scope, "매회 슈링크 300샷 + 볼뉴머 300샷");
  assert.equal(DOUBLE_LIFTING.interval, "3~6개월");
  assert.equal(skinPrice(DOUBLE_LIFTING.single), "37.9만원");
  assert.equal(DOUBLE_LIFTING.triple, 990000);
  assert.ok(DOUBLE_LIFTING_NOTE.includes("1회 37.9만원, 3회 99만원(회당 33만원)"));
  assert.deepEqual([SHURINK_PRICES, VOLNEWMER_PRICES].map(p => [p.single, p.shots600]),
    [[99000, 176000], [299000, 549000]]);
});
