// Luminda chat endpoint: calls Workers AI (binding "AI"). Returns text + token usage.
const MODELS = ["@cf/mistralai/mistral-small-3.1-24b-instruct","@cf/qwen/qwen3.8-27b","@cf/meta/llama-3.3-70b-instruct-fp8-fast"];
const DEFAULT = MODELS[0]; // cheapest good all-round model; Chinese uses Qwen
const SYSTEM = "You are Luminda, a friendly, helpful general assistant. You write, translate, answer questions and brainstorm ideas. Always reply in the same language the user writes in (Arabic, English, Chinese, Italian, French, German or Persian) unless asked to translate. Be clear and concise. Do not give harmful, hateful or sexual content.";
const DAILY_PER_USER = 50;      // messages per Pi uid per UTC day
const GLOBAL_NEURON_STOP = 7000; // stop below the 10,000 free neurons/day
const NEURON_RESERVE = 450;      // worst case seen for one message
const day = () => new Date().toISOString().slice(0,10);
async function piUid(request) {
  const h = request.headers.get("Authorization") || "";
  const m = /^Bearer\s+([\w\-.~+\/=]{10,4096})$/.exec(h);
  if (!m) return null;
  try {
    const r = await fetch("https://api.minepi.com/v2/me", {headers:{Authorization:"Bearer "+m[1]}});
    if (!r.ok) return null;
    const j = await r.json();
    return j && typeof j.uid === "string" && j.uid ? j.uid : null;
  } catch(e) { return null; }
}
export async function onRequestPost({request, env}) {
  const uid = await piUid(request);
  if (!uid) return Response.json({error:"sign in with Pi required"},{status:401});
  if (!env.KV) return Response.json({error:"service not ready"},{status:503}); // fail closed
  const d = day(), uk = "u:"+d+":"+uid, gk = "g:"+d;
  const used = parseInt(await env.KV.get(uk) || "0", 10);
  if (used >= DAILY_PER_USER) return Response.json({error:"daily limit"},{status:429});
  const gUsed = parseFloat(await env.KV.get(gk) || "0");
  if (gUsed + NEURON_RESERVE > GLOBAL_NEURON_STOP) return Response.json({error:"busy"},{status:503});
  let body; try { body = await request.json(); } catch(e) { return Response.json({error:"bad json"},{status:400}); }
  const model = body.lang === "zh" ? MODELS[1] : DEFAULT;
  const msgs = (body.messages||[]).slice(-12).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,2000)}));
  if(!msgs.length) return Response.json({error:"no messages"},{status:400});
  // count the attempt first so retries cannot bypass the cap
  await env.KV.put(uk, String(used+1), {expirationTtl:172800});
  const t0 = Date.now();
  try {
    const r = await env.AI.run(model, {messages:[{role:"system",content:SYSTEM},...msgs], max_tokens: model===MODELS[1] ? 1500 : 700});
    const text = r.response ?? r.choices?.[0]?.message?.content ?? "";
    const n = Number(r.usage?.neurons) || NEURON_RESERVE;
    // Sampled global counter: write on about 1 in 8 messages, adding 8x the usage.
    // Keeps KV writes near 1 per message (free plan allows 1,000 writes/day). Approximate by design.
    if (Math.random() < 1/8) { const g2 = parseFloat(await env.KV.get(gk) || "0"); await env.KV.put(gk, String(g2 + n*8), {expirationTtl:172800}); }
    return Response.json({text, left: DAILY_PER_USER-(used+1), ms: Date.now()-t0});
  } catch(e) { return Response.json({error:"model error"},{status:500}); }
}
