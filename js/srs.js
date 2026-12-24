// Lặp lại ngắt quãng: nhớ thì lên một bậc và giãn lịch ôn, quên thì về bậc 0.
(function (root) {
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // số ngày chờ ở mỗi bậc
  const MASTERED = 4;
  const pad = (n) => String(n).padStart(2, "0");

  // Ngày theo giờ địa phương, dạng YYYY-MM-DD
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function addDays(key, n) {
    const [y, m, d] = key.split("-").map(Number);
    return dayKey(new Date(y, m - 1, d + n));
  }
  function grade(card, remembered, today) {
    const box = remembered ? Math.min((card ? card.box : 0) + 1, INTERVALS.length - 1) : 0;
    return { box, due: addDays(today, INTERVALS[box]) };
  }
  // Từ đến hạn ôn trước, sau đó là từ mới trong giới hạn
  function buildQueue(words, cards, today, newLimit) {
    const due = words.filter((w) => cards[w.en] && cards[w.en].due <= today)
      .sort((a, b) => cards[a.en].due.localeCompare(cards[b.en].due));
    const fresh = words.filter((w) => !cards[w.en]).slice(0, Math.max(0, newLimit));
    return [...due, ...fresh];
  }
  // Hôm nay chưa học thì chuỗi tính tới hôm qua vẫn còn
  function streak(days, today) {
    let key = days[today] ? today : addDays(today, -1);
    let n = 0;
    while (days[key]) { n++; key = addDays(key, -1); }
    return n;
  }
  const normalize = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

  const SRS = { INTERVALS, MASTERED, dayKey, addDays, grade, buildQueue, streak, normalize };
  if (typeof module !== "undefined") module.exports = SRS;
  else root.SRS = SRS;
})(this);
