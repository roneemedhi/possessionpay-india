import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#122a3a", "#f4efe6"],
  ["#122a3a", "#fffaf0"],
  ["#5b6b72", "#f4efe6"],
  ["#5b6b72", "#fffaf0"],
  ["#0a6650", "#f4efe6"],
  ["#0a6650", "#fffaf0"],
  ["#b93a2a", "#fffaf0"],
  ["#f4efe6", "#122a3a"],
  ["#f4efe6", "#0c1a24"],
  ["#f4efe6", "#122a3a"],
  ["#a9bcc4", "#0c1a24"],
  ["#a9bcc4", "#122a3a"],
  ["#2fd4ae", "#0c1a24"],
  ["#2fd4ae", "#122a3a"],
  ["#ff9d8a", "#122a3a"],
  ["#06231c", "#2fd4ae"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("possessionpay-india theme contrast tests passed");
