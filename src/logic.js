// PossessionPay India: RERA Section 18 delay-interest estimate.
// General information only, not legal advice. Rates are state-prescribed and
// date-specific; the user edits the SBI highest MCLR, the spread is preset.
export const STATE_PRESETS = {
  karnataka: { label: "Karnataka (K-RERA)", spread: 2, fee: 1000 },
  maharashtra: { label: "Maharashtra (MahaRERA)", spread: 2, fee: 5000 },
  uttarpradesh: { label: "Uttar Pradesh (UP-RERA)", spread: 1, fee: 1000 },
  haryana: { label: "Haryana (HRERA)", spread: 2, fee: 1000 },
  delhi: { label: "Delhi (RERA Delhi)", spread: 2, fee: 1000 },
  other: { label: "Other state, check your rules", spread: 2, fee: 1000 },
};
const DAY = 86400000;
export const MAX_MONTHLY = 1000000;
export const MAX_TRANCHE = 100000000;
export function clampNumber(value, min = 0, max = MAX_MONTHLY) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
export const inr = (n) => "₹" + Math.round(Number.isFinite(Number(n)) ? Math.max(0, Number(n)) : 0).toLocaleString("en-IN");

export function computeClaim({ state = "karnataka", mclr = 8.95, promised, actual, tranches = [], rent = 0, preEmi = 0 }) {
  const preset = STATE_PRESETS[state] || STATE_PRESETS.other;
  const notes = [];
  const mclrUsed = clampNumber(mclr, 0, 30);
  if (Number(mclr) !== mclrUsed) notes.push("MCLR was limited to 0 to 30 percent for this estimate. Check the current SBI highest MCLR.");
  const rate = mclrUsed + preset.spread;
  const delayDays = Math.max(0, daysBetween(promised, actual) || 0);
  const clean = (Array.isArray(tranches) ? tranches : [])
    .map((t) => ({ amount: clampNumber(t && t.amount, 0, MAX_TRANCHE), date: t && t.date }))
    .filter((t) => t.amount > 0 && t.date);
  const totalPaid = clean.reduce((s, t) => s + t.amount, 0);
  // Stay: interest for every month of delay, each tranche counting only from
  // the later of its payment date and the promised possession date.
  const stayInterest = clean.reduce((s, t) => {
    const start = Date.parse(t.date) > Date.parse(promised) ? t.date : promised;
    return s + (t.amount * rate * Math.max(0, daysBetween(start, actual) || 0)) / 36500;
  }, 0);
  // Withdraw: refund plus interest, estimated from each payment date to the
  // refund date entered. Authorities may compute the period differently.
  const withdrawInterest = clean.reduce(
    (s, t) => s + (t.amount * rate * Math.max(0, daysBetween(t.date, actual) || 0)) / 36500, 0);
  const delayMonths = delayDays / 30.4375;
  const rentUsed = clampNumber(rent), preEmiUsed = clampNumber(preEmi);
  if (Number(rent) !== rentUsed || Number(preEmi) !== preEmiUsed)
    notes.push("Rent and pre-EMI are each limited to 0 to 10,00,000 a month in this estimate, so the carrying cost uses the limited figure.");
  const carrying = (rentUsed + preEmiUsed) * delayMonths;
  return {
    rate, spread: preset.spread, fee: preset.fee, delayDays,
    delayMonths: Math.round(delayMonths * 10) / 10, totalPaid,
    stayInterest, withdrawInterest, withdrawTotal: totalPaid + withdrawInterest,
    monthlyInterest: (totalPaid * rate) / 1200,
    carrying, netStay: stayInterest - carrying, notes, mclrUsed, rentUsed, preEmiUsed,
    hasDelay: delayDays > 0 && totalPaid > 0,
  };
}
