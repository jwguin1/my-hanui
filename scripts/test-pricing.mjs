import assert from "node:assert/strict";
import test from "node:test";
import { won, wonDigits, FLAT_WART_PRICE_GROUPS, SPOT_RETOUCH_POLICY, skinPrice } from "../src/lib/pricing.ts";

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
  const [torso, packages, arms] = FLAT_WART_PRICE_GROUPS;
  assert.equal(torso.rows.find(row => row.name === "복부")?.price, 330000);
  assert.deepEqual(packages.rows.map(row => [row.name, skinPrice(row.price)]), [
    ["얼굴＋목 앞뒤", "27.5만원"], ["윗가슴＋복부", "44만원"], ["등＋허리", "44만원"],
    ["얼굴＋목＋상체 앞면", "66만원"], ["얼굴＋목＋상체 앞뒤", "110만원"],
  ]);
  assert.equal(packages.rows.at(-1).priceNote, "※ 팔·겨드랑이 제외");
  assert.equal(arms.rows.find(row => row.name === "겨드랑이")?.price, 110000);
  assert.deepEqual(SPOT_RETOUCH_POLICY, { afterWeeks: 4, withinMonths: 6, perLesion: 4900, perArea: 55000 });
});
