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
export const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
export const inr = (n) => "₹" + Math.round(Math.max(0, n || 0)).toLocaleString("en-IN");

export function computeClaim({ state = "karnataka", mclr = 8.95, promised, actual, tranches = [], rent = 0, preEmi = 0 }) {
  const preset = STATE_PRESETS[state] || STATE_PRESETS.other;
  const rate = Math.max(0, Number(mclr) || 0) + preset.spread;
  const delayDays = Math.max(0, daysBetween(promised, actual) || 0);
  const clean = tranches
    .map((t) => ({ amount: Math.max(0, Number(t.amount) || 0), date: t.date }))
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
  const carrying = (Math.max(0, Number(rent) || 0) + Math.max(0, Number(preEmi) || 0)) * delayMonths;
  return {
    rate, spread: preset.spread, fee: preset.fee, delayDays,
    delayMonths: Math.round(delayMonths * 10) / 10, totalPaid,
    stayInterest, withdrawInterest, withdrawTotal: totalPaid + withdrawInterest,
    monthlyInterest: (totalPaid * rate) / 1200,
    carrying, netStay: stayInterest - carrying,
    hasDelay: delayDays > 0 && totalPaid > 0,
  };
}
