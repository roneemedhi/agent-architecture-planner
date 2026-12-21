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
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const agentic=v.goal>65&&v.clarity<55;const score=Math.round(clamp(50+v.clarity*.25+v.human*.2-Math.max(0,v.risk-70)*.4,5,98));
const rows=[['Planner',agentic?'Orchestrator':'Single agent',agentic?'Splits goal':'Follows steps','Approval gate'],['Tools',v.tools+' tools','Least privilege','Sandbox'],['Review',v.human+'/100 capacity',v.risk>70?'Mandatory':'Sampled','Kill switch'],['Fallback','Human handoff','On failure','Audit trail']];
const recs=[agentic?'Goal is fuzzy and complex, agentic orchestration fits.':'Steps are clear, one agent with tools is simpler and safer.','Approval gates before external, financial or irreversible actions.','Log traces, retries must be idempotent.'];
return {score,verdict:agentic?'Agentic AI recommended':'Single AI agent recommended',kpis:[['Architecture',agentic?'Agentic':'Agent'],['Tools',v.tools],['Risk',v.risk+'/100']],series:[['Clarity',v.clarity],['Complexity',v.goal],['Risk',v.risk],['Review',v.human]],rows,recs}
}
