export const CONFIG={
 "name": "Agent Architecture Planner",
 "repo": "agent-architecture-planner",
 "tag": "Agent or agentic? Design the simplest safe system",
 "live": "https://agentarch.productbyronee.me/",
 "fields": [
  {
   "k": "clarity",
   "l": "Steps are clear",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 65,
   "u": 50,
   "o": []
  },
  {
   "k": "goal",
   "l": "Goal complexity",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": 50,
   "o": []
  },
  {
   "k": "tools",
   "l": "Tools needed",
   "t": "number",
   "mn": 1,
   "mx": 20,
   "st": 1,
   "d": 4,
   "u": "",
   "o": []
  },
  {
   "k": "risk",
   "l": "Action risk",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 50,
   "u": 50,
   "o": []
  },
  {
   "k": "volume",
   "l": "Runs per day",
   "t": "number",
   "mn": 1,
   "mx": 10000,
   "st": 10,
   "d": 100,
   "u": "",
   "o": []
  },
  {
   "k": "human",
   "l": "Human review capacity",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "clarity": 65,
  "goal": 55,
  "tools": 4,
  "risk": 50,
  "volume": 100,
  "human": 60
 },
 "chips": [
  "AI agent",
  "agentic AI",
  "orchestrator",
  "human in the loop",
  "approval gate",
  "kill switch"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const agentic=v.goal>65&&v.clarity<55;const score=Math.round(clamp(50+v.clarity*.25+v.human*.2-Math.max(0,v.risk-70)*.4,5,98));
const rows=[['Planner',agentic?'Orchestrator':'Single agent',agentic?'Splits goal':'Follows steps','Approval gate'],['Tools',v.tools+' tools','Least privilege','Sandbox'],['Review',v.human+'/100 capacity',v.risk>70?'Mandatory':'Sampled','Kill switch'],['Fallback','Human handoff','On failure','Audit trail']];
const recs=[agentic?'Goal is fuzzy and complex, agentic orchestration fits.':'Steps are clear, one agent with tools is simpler and safer.','Approval gates before external, financial or irreversible actions.','Log traces, retries must be idempotent.'];
return {score,verdict:agentic?'Agentic AI recommended':'Single AI agent recommended',kpis:[['Architecture',agentic?'Agentic':'Agent'],['Tools',v.tools],['Risk',v.risk+'/100']],series:[['Clarity',v.clarity],['Complexity',v.goal],['Risk',v.risk],['Review',v.human]],rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
