import assert from "node:assert/strict";
import { test } from "node:test";
import { parseChangelog } from "./changelog.ts";

test("reads release dates with and without a comparison link", () => {
  const releases = parseChangelog(`## [Unreleased]
## [0.1.2](https://example.com/compare/v0.1.1...v0.1.2) (2026-06-01)
## 0.1.1 (2026-05-27)
## [0.1.0] - 2026-05-25`);

  assert.deepEqual(releases.map(({ date }) => date), [
    null,
    "2026-06-01",
    "2026-05-27",
    "2026-05-25",
  ]);
});
