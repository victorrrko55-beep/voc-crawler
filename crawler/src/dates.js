const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

function toKst(value) {
  return new Date(new Date(value).getTime() + KST_OFFSET_MS).toISOString();
}

// "2026-12-24" in Korean time. The daily run starts before 09:00 KST, when the
// UTC date is still the previous day.
export function kstDate(value) {
  return toKst(value).slice(0, 10);
}

// "2026-12-24 04:07 KST"
export function kstDateTime(value) {
  return `${toKst(value).slice(0, 16).replace('T', ' ')} KST`;
}
