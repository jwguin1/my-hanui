import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { deviceImage, SKIN_DEVICES, treatmentDevices } from "../src/lib/skin-devices.ts";

test("피부 진료별 대표 장비와 상세 페이지의 장비 순서", () => {
  const expected = {
    spot: ["shine-peel", "upulse"],
    pigmentation: ["element-tl", "picohi"],
    toning: ["nobleen"],
    lifting: ["volnewmer", "shurink-universe"],
    "hair-removal": ["element-tl"],
  };
  for (const [kind, ids] of Object.entries(expected)) {
    assert.deepEqual(treatmentDevices(kind).map(device => device.id), ids);
  }
});

test("모든 피부 장비 사진이 실제 파일로 존재하고 각 장비의 안내 페이지와 연결된다", () => {
  for (const device of SKIN_DEVICES) {
    const image = new URL("../public" + deviceImage(device.id), import.meta.url);
    assert.ok(existsSync(image), image.href);
    const kind = device.href.split("#")[0].split("/").at(-1);
    assert.ok(treatmentDevices(kind).includes(device), device.name);
  }
});
