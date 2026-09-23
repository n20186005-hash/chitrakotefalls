// चित्रकोट जलप्रपात — Cloudflare Worker
// मौसम डेटा को सर्वर साइड (Worker) पर प्राप्त करता है और Cache API से ~10 मिनट तक कैश करता है।
// फ्रंटएंड केवल /api/weather से JSON पाता है; उपयोगकर्ता को केवल मौसम की जानकारी दिखती है।

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

// इंद्रावती घाटी, तीरथा (चित्रकोट जलप्रपात) के निर्देशांक
const FALLBACK = { lat: 19.205998, lon: 81.696201 };
const CACHE_TTL_MS = 10 * 60 * 1000;

function buildApiUrl(lat: number, lon: number, days: number): string {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day,uv_index',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max',
    timezone: 'Asia/Kolkata',
    forecast_days: String(days),
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

async function handleWeather(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const lat = Number(url.searchParams.get('latitude')) || FALLBACK.lat;
  const lon = Number(url.searchParams.get('longitude')) || FALLBACK.lon;
  const days = Math.min(Math.max(Number(url.searchParams.get('forecast_days')) || 7, 1), 7);
  const apiUrl = buildApiUrl(lat, lon, days);
  const cacheKey = new Request(apiUrl);
  const cache = caches.default;

  const cached = await cache.match(cacheKey);
  if (cached) {
    const stored = Number(cached.headers.get('x-cached-at') || '0');
    if (Date.now() - stored < CACHE_TTL_MS) {
      const hit = cached.clone();
      hit.headers.set('x-cache', 'HIT');
      return hit;
    }
  }

  try {
    const upstream = await fetch(apiUrl, { signal: AbortSignal.timeout(8000) });
    if (upstream.ok) {
      const body = await upstream.arrayBuffer();
      const fresh = new Response(body, {
        status: upstream.status,
        headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=600' },
      });
      fresh.headers.set('x-cached-at', String(Date.now()));
      fresh.headers.set('x-cache', 'MISS');
      ctx.waitUntil(cache.put(cacheKey, fresh.clone()));
      return fresh;
    }
  } catch {
    // नेटवर्क विफल—नीचे स्टेल कैश या त्रुटि
  }

  if (cached) {
    const stale = cached.clone();
    stale.headers.set('x-cache', 'STALE');
    return stale;
  }
  return new Response(JSON.stringify({ error: 'weather_unavailable' }), {
    status: 503,
    headers: { 'content-type': 'application/json' },
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    // www → apex (301): GSC में www और बिना-www संस्करण के सिग्नल विभाजन से बचें
    if (url.host.toLowerCase().startsWith('www.')) {
      const target = new URL(request.url);
      target.host = url.host.replace(/^www\./i, '');
      return Response.redirect(target.toString(), 301);
    }
    if (url.pathname === '/api/weather') {
      return handleWeather(request, env, ctx);
    }
    // अन्य सभी अनुरोध स्थिर संपत्तियों (dist) को भेजे जाते हैं
    return env.ASSETS.fetch(request);
  },
};
