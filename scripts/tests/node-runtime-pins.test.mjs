import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = path => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const version = read(".node-version").trim();

test("Node runtime uses an exact supported 22.x patch pin", () => {
  assert.match(version, /^22\.\d+\.\d+$/);
  assert.ok(Number(version.split(".")[1]) >= 22, "Nuxt/locked dependency engine floor");
});

test("CI Node setup uses canonical .node-version", () => {
  for (const [path, expected] of [
    [".github/workflows/ci.yml", 2],
    [".github/workflows/security-audit.yml", 1],
    [".github/workflows/cross-browser-export.yml", 1],
  ]) {
    const content = read(path);
    assert.equal([...content.matchAll(/uses: actions\/setup-node@/g)].length, expected, path);
    assert.equal([...content.matchAll(/node-version-file: "\.node-version"/g)].length, expected, path);
    assert.doesNotMatch(content, /^\s*node-version:/m, path);
  }
});

test("Docker Node bases match canonical version and a single immutable digest", () => {
  const digests = new Set();
  for (const [path, expected] of [["Dockerfile", 2], ["Dockerfile.dev", 1]]) {
    const bases = read(path).split("\n").filter(line => line.startsWith("FROM node:"));
    assert.equal(bases.length, expected, path);
    for (const base of bases) {
      const image = base.split(/\s+/)[1];
      assert.ok(image.startsWith("node:" + version + "-bookworm-slim@sha256:"), base);
      const digest = image.split("@sha256:")[1];
      assert.match(digest, /^[a-f0-9]{64}$/);
      digests.add(digest);
    }
  }
  assert.equal(digests.size, 1);
});
