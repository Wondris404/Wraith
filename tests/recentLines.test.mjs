import test from "node:test";
import assert from "node:assert/strict";
import { readRecentLines } from "../src/agent/recentLines.ts";

test("recent scrollback matches original split/slice semantics", () => {
  for (const raw of ["", "\n", "\nabc\n", "abc", "a\r\nb\rc\n", "😀\n\x1b[31mred\n"]) {
    for (const lines of [undefined, 0, 1, 2, 10, -1, -10, 1.5, -1.5, NaN, Infinity, -Infinity]) {
      const normalized = raw.replace(/\r\n?/g, "\n");
      const all = normalized.split("\n");
      const expected = lines === undefined || lines >= all.length ? normalized : all.slice(-lines).join("\n");
      assert.equal(readRecentLines(raw, lines), expected);
    }
  }
});

test("reads only the requested tail of large scrollback", () => {
  const raw = "output\r\n".repeat(32000);
  assert.equal(readRecentLines(raw, 200), "output\n".repeat(199));
});
