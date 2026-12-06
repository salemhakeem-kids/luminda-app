// Luminda chat endpoint: calls Workers AI (binding "AI"). Returns text + token usage.
const MODELS = ["@cf/qwen/qwen3.8-27b","@cf/google/gemma-3-12b-it","@cf/meta/llama-3.3-70b-instruct-fp8-fast","@cf/mistralai/mistral-small-3.1-24b-instruct"];
const SYSTEM = "You are Luminda, a friendly, helpful general assistant. You write, translate, answer questions and brainstorm ideas. Always reply in the same language the user writes in (Arabic, English, Chinese, Italian, French, German or Persian) unless asked to translate. Be clear and concise. Do not give harmful, hateful or sexual content.";
export async function onRequestPost({request, env}) {
  let body; try { body = await request.json(); } catch(e) { return Response.json({error:"bad json"},{status:400}); }
  const model = MODELS.includes(body.model) ? body.model : MODELS[1];
  const msgs = (body.messages||[]).slice(-12).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,2000)}));
  if(!msgs.length) return Response.json({error:"no messages"},{status:400});
  const t0 = Date.now();
  try {
    const r = await env.AI.run(model, {messages:[{role:"system",content:SYSTEM},...msgs], max_tokens: 600});
    const text = r.response ?? r.choices?.[0]?.message?.content ?? "";
    const usage = r.usage ?? null;
    return Response.json({text, usage, model, ms: Date.now()-t0});
  } catch(e) { return Response.json({error:String(e&&e.message||e), model},{status:500}); }
}
