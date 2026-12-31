import assert from "node:assert/strict";
// @ts-expect-error Node needs the extension; run with: node src/lib/demo-logic.test.ts
import { decide, findPlace, hedge, placeCode } from "./demo-logic.ts";

const a = "12 March 1994", b = "12 May 1994", bad = "31 June 1994";
assert.equal(decide([a, a, a, a]).kind, "written");
assert.equal(decide([a, a, a, b]).kind, "overruled");
assert.deepEqual([decide([a, a, b, b]).kind, decide([a, a, b, b]).value], ["ask", undefined]);
assert.equal(decide([a, a, b, null]).kind, "ask");
assert.equal(decide([a, a, null, null]).kind, "written");
assert.equal(decide([a, null, null, null]).kind, "ask");
assert.equal(decide([null, null, null, null]).kind, "ask");
assert.equal(decide([bad, bad, bad, bad]).kind, "ask");

assert.deepEqual(hedge(1, 1.5), { asksAgain: false, second: 2.3, done: 1 });
assert.equal(hedge(4, 1.5).done, 2.3);
assert.equal(hedge(2, 1.5).done, 2);

for (const s of ["PAL.2.7.C", "pal 2 7 c", "2-7-c", " pa 2.7c "]) {
  const r = findPlace(s);
  assert.ok("place" in r && placeCode(r.place) === "PAL.2.7.C", s);
}
for (const s of ["PAL.4.1.A", "PAL.1.11.A", "PAL.1.1.E", "PAL.0.1.A", "", "hello", "PAL.2"]) assert.ok("error" in findPlace(s), s);
console.log("demo logic ok");
