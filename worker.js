// Optional: Cloudflare Worker that lets Nesto describe photos with Claude, keeping the API key off the website.
// 1. Create a Worker, paste this file, add a secret named ANTHROPIC_API_KEY.
// 2. Set ORIGIN to your GitHub Pages address.
// 3. In index.html set: const AI_ENDPOINT='https://YOUR-WORKER.workers.dev';
const ORIGIN = 'https://YOUR-USERNAME.github.io';
const SYSTEM = 'You help citizens report people who may need help to NGOs. Describe only what is visible: the number of people, the setting, visible belongings, and visible signs of need (for example sleeping outdoors without bedding). Do not identify anyone. Do not guess health conditions, age, religion, caste or ethnicity. Do not speculate beyond the image. Reply with JSON only: {"description": "at most two plain sentences", "category": "Food, Shelter, Medical, Elderly care, Child care, or an empty string if the scene does not clearly suggest one"}';
export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    const { image } = await req.json().catch(() => ({}));
    if (!image || image.length > 2000000) return new Response(JSON.stringify({ error: 'Invalid image' }), { status: 400, headers: cors });
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'claude-sonnet-5-5', max_tokens: 300, system: SYSTEM,
        messages: [{ role: 'user', content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } },
          { type: 'text', text: 'Describe this scene for an NGO.' }] }] })
    });
    const j = await r.json();
    const t = (j.content || []).map(x => x.text || '').join('');
    let out; try { out = JSON.parse(t.replace(/```json|```/g, '').trim()); } catch (e) { out = { description: t, category: '' }; }
    return new Response(JSON.stringify(out), { headers: { ...cors, 'content-type': 'application/json' } });
  }
};
