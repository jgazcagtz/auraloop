const DEFAULT_MODEL = process.env.AI_MODEL || 'gpt-oss-120b';
const CEREBRAS_URL = 'https://api.cerebras.ai/v1/chat/completions';

const fallbackResponse = (body = {}) => {
  const profile = body.profile || {};
  const city = cleanText(body.city, 40) || 'tu ciudad';
  const plan = cleanText(body.planContext || profile.plan, 80) || 'un plan breve';
  const area = cleanText(profile.area, 60) || 'una zona céntrica';
  const firstTag = Array.isArray(profile.tags) && profile.tags[0] ? cleanText(profile.tags[0], 40) : 'su vibe';

  return {
    suggestions: [
      `Propón ${plan.toLowerCase()} en un lugar público de ${area}.`,
      `Abre con algo específico: "Vi que te late ${firstTag.toLowerCase()}; ¿armamos algo tranquilo esta semana?"`,
      'Mantén el primer plan corto, público y fácil de cancelar si la vibra no fluye.',
    ],
    safetyNote: `En ${city}, AuraLoop comparte zonas aproximadas primero y deja el punto exacto para cuando ambas personas confirman.`,
    fallback: true,
    provider: 'local',
  };
};

export default async function handler(request, response) {
  setJsonHeaders(response);

  if (request.method === 'OPTIONS') {
    response.status(204).end();
    return;
  }

  if (request.method !== 'POST') {
    response.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  let body;
  try {
    body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body || {};
  } catch {
    response.status(400).json({ error: 'invalid_json' });
    return;
  }

  const validation = validateBody(body);
  if (!validation.ok) {
    response.status(400).json({ error: validation.error });
    return;
  }

  const apiKey = process.env.CEREBRAS_API_KEY || process.env.CERBERAS_API_KEY || process.env.CEREBRAS_KEY;
  if (!apiKey) {
    response.status(200).json(fallbackResponse(body));
    return;
  }

  try {
    const upstream = await fetch(CEREBRAS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        temperature: 0.65,
        max_tokens: 360,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'Eres Aura Coach para AuraLoop, una app social para planes publicos en Mexico y LATAM. Responde solo JSON valido con suggestions: string[3], safetyNote: string. No menciones proveedores, secretos, ubicacion exacta ni promesas de compatibilidad romantica.',
          },
          {
            role: 'user',
            content: JSON.stringify({
              mode: cleanText(body.mode, 30),
              city: cleanText(body.city, 40),
              userMood: cleanText(body.userMood, 40),
              planContext: cleanText(body.planContext, 100),
              profile: sanitizeProfile(body.profile),
            }),
          },
        ],
      }),
    });

    if (!upstream.ok) {
      response.status(200).json(fallbackResponse(body));
      return;
    }

    const data = await upstream.json();
    const content = data?.choices?.[0]?.message?.content;
    const parsed = parseCoachJson(content);
    const fallback = fallbackResponse(body);

    response.status(200).json({
      suggestions: normalizeSuggestions(parsed?.suggestions, fallback.suggestions),
      safetyNote: cleanText(parsed?.safetyNote, 220) || fallback.safetyNote,
      fallback: false,
      provider: 'coach',
    });
  } catch {
    response.status(200).json(fallbackResponse(body));
  }
}

function setJsonHeaders(response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function validateBody(body) {
  if (!body || typeof body !== 'object') return { ok: false, error: 'invalid_body' };
  if (!body.profile || typeof body.profile !== 'object') return { ok: false, error: 'profile_required' };
  return { ok: true };
}

function sanitizeProfile(profile = {}) {
  return {
    name: cleanText(profile.name, 40),
    age: Number.isFinite(Number(profile.age)) ? Number(profile.age) : undefined,
    vibe: cleanText(profile.vibe, 40),
    area: cleanText(profile.area, 60),
    tags: Array.isArray(profile.tags) ? profile.tags.slice(0, 5).map((tag) => cleanText(tag, 40)).filter(Boolean) : [],
    plan: cleanText(profile.plan, 100),
  };
}

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function parseCoachJson(content) {
  if (typeof content !== 'string') return null;
  try {
    return JSON.parse(content);
  } catch {
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

function normalizeSuggestions(value, fallback) {
  if (!Array.isArray(value)) return fallback;
  const suggestions = value.map((item) => cleanText(item, 180)).filter(Boolean).slice(0, 3);
  return suggestions.length ? suggestions : fallback;
}
