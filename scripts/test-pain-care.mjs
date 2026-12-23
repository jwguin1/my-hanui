import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import sharp from "sharp";
import { PAIN_GROUP_IDS, PAIN_GROUP_POSTS, painGroupSlugs } from "../src/lib/pain-groups.ts";

const read = path => readFileSync(path, "utf8");
const codes = JSON.parse(read("src/lib/pain-shortcuts.json"));
const related = JSON.parse(read("src/lib/pain-related.json"));
const slugs = painGroupSlugs();
assert.equal(new Set(slugs).size, slugs.length);
assert.deepEqual(Object.keys(PAIN_GROUP_IDS), Object.keys(PAIN_GROUP_POSTS));
const posts = new Map();
const fresh = [];
for (const file of readdirSync("content/pain").filter(name => name.endsWith(".md"))) {
  const { data, content } = matter(read("content/pain/" + file));
  if (!data.published || data.status === "under_review") continue;
  assert.ok(data.slug && !posts.has(data.slug), file);
  posts.set(data.slug, content);
  if (file.startsWith("care-")) {
    assert.equal(codes[file.slice(5, -3)], data.slug);
    assert.ok(data.title && data.description && content.includes("## "), file);
    assert.ok(related[data.slug]?.length >= 2, file);
    fresh.push(data.slug);
  }
}
assert.deepEqual(new Set(posts.keys()), new Set(slugs));
assert.ok(fresh.length >= 22);
for (const [key, slug] of Object.entries(codes)) {
  assert.match(key, /^[a-z-]+$/);
  assert.ok(posts.has(slug), key);
}
for (const [slug, links] of Object.entries(related)) {
  assert.ok(posts.has(slug), slug);
  for (const link of links) assert.ok(link !== slug && posts.has(link), slug + " → " + link);
}
for (const [slug, body] of posts) {
  if (PAIN_GROUP_POSTS["교통사고"].includes(slug)) continue;
  assert.doesNotMatch(body, /일산한의원[에으로]+ (문의|연락)|MRI가 가능한 의료기관/);
  assert.doesNotMatch(body, /^> .*일산한의원/m);
  const images = [...body.matchAll(/!\[([^\]]+)\]\((\/images\/[^)]+)\)/g)];
  assert.ok(images.length, slug);
  for (const [, alt, src] of images) {
    const meta = await sharp("public" + src).metadata();
    assert.ok(alt.trim() && meta.width >= 600 && meta.height >= 400, src);
  }
}
console.log(posts.size, "published guides,", fresh.length, "new Q&As,", Object.keys(codes).length, "shortcuts verified");
