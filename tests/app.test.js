const test = require("node:test");
const assert = require("node:assert");
const S = require("../js/srs.js");
const { words, grammar } = require("../js/data.js");

test("nhớ thì giãn lịch, quên thì về bậc 0", () => {
  let c = S.grade(undefined, true, "2026-12-31");
  assert.deepEqual(c, { box: 1, due: "2027-01-01" });
  c = S.grade(c, true, "2027-01-01");
  assert.deepEqual(c, { box: 2, due: "2027-01-04" });
  assert.deepEqual(S.grade(c, false, "2027-01-04"), { box: 0, due: "2027-01-04" });
  assert.equal(S.grade({ box: 6 }, true, "2027-01-01").box, 6);
});
test("hàng đợi: từ đến hạn trước, giới hạn từ mới", () => {
  const w = ["a", "b", "c", "d"].map((en) => ({ en }));
  const cards = { b: { box: 1, due: "2026-01-02" }, c: { box: 1, due: "2026-01-09" } };
  assert.deepEqual(S.buildQueue(w, cards, "2026-01-02", 1).map((x) => x.en), ["b", "a"]);
  assert.deepEqual(S.buildQueue(w, cards, "2026-01-02", -3).map((x) => x.en), ["b"]);
});
test("chuỗi ngày học", () => {
  const d = { "2026-02-28": 1, "2026-03-01": 1 };
  assert.equal(S.streak(d, "2026-03-01"), 2);
  assert.equal(S.streak(d, "2026-03-02"), 2);
  assert.equal(S.streak(d, "2026-03-03"), 0);
});
test("chấm nghe chép bỏ qua hoa thường và dấu câu", () => {
  assert.equal(S.normalize("I’m thirsty, after  running"), S.normalize("I'm thirsty after running."));
});
test("dữ liệu đầy đủ và không trùng", () => {
  for (const f of ["en", "vi"]) assert.equal(new Set(words.map((w) => w[f])).size, words.length);
  for (const w of words) for (const f of ["en", "ipa", "vi", "ex", "exVi"]) assert.ok(w[f], `${w.en}: thiếu ${f}`);
  for (const g of grammar) for (const q of g.qs) assert.ok(q.o[q.a] && q.why, q.q);
});
