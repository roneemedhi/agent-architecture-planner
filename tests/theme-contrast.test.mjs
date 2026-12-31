import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#102a43", "#f4f9ff"],
  ["#102a43", "#ffffff"],
  ["#3d5a73", "#f4f9ff"],
  ["#3d5a73", "#ffffff"],
  ["#ffffff", "#0d5cb6"],
  ["#0d5cb6", "#ffffff"],
  ["#ededf2", "#101014"],
  ["#ededf2", "#17171e"],
  ["#c9c9d4", "#101014"],
  ["#c9c9d4", "#17171e"],
  ["#0a2018", "#7cffc4"],
  ["#7cffc4", "#101014"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("agent-architecture-planner theme contrast tests passed");
