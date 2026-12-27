// Vercel Serverless Function: RAINOOK (부천 상동) live weather proxy
// Hardened: GET/HEAD only, same-origin only (no wildcard CORS), strict timeout, no error leaks.
const LAT = 37.489354;
const LON = 126.763081;

const OPEN_METEO_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
  `&current=temperature_2m,relative_humidity_2m,weather_code,is_day,wind_speed_10m` +
  `&timezone=Asia%2FSeoul`;

const SNOW_CODES = new Set([71, 73, 75, 77, 85, 86]);
const RAIN_CODES = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
const CLEAR_CODES = new Set([0, 1]);

const CODE_LABELS = {
  0: "맑음",
  1: "대체로 맑음",
  2: "구름 조금",
  3: "흐림",
  45: "안개",
  48: "짙은 안개",
  51: "가랑비",
  53: "이슬비",
  55: "짙은 이슬비",
  56: "어는 이슬비",
  57: "어는 비",
  61: "약한 비",
  63: "비",
  65: "강한 비",
  66: "어는 비",
  67: "강한 어는 비",
  71: "약한 눈",
  73: "눈",
  75: "많은 눈",
  77: "싸락눈",
  80: "소나기",
  81: "강한 소나기",
  82: "매우 강한 소나기",
  85: "약한 눈소식",
  86: "강한 눈소식",
  95: "뇌우",
  96: "우박 동반 뇌우",
  99: "강한 뇌우",
};

function mapMode(code) {
  if (SNOW_CODES.has(code)) return "snow";
  if (RAIN_CODES.has(code)) return "rain";
  if (CLEAR_CODES.has(code)) return "clear";
  return "cloudy";
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=300");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "HEAD") {
    return res.status(200).end();
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const resp = await fetch(OPEN_METEO_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    clearTimeout(timer);
    if (!resp.ok) throw new Error("upstream_error");
    const data = await resp.json();
    const cur = data.current || {};
    const code = Number(cur.weather_code ?? 3);

    return res.status(200).json({
      weather: {
        mode: mapMode(code),
        label: CODE_LABELS[code] || "흐림",
        temp_c: Math.round(Number(cur.temperature_2m ?? 0) * 10) / 10,
        weather_code: code,
        is_day: Boolean(cur.is_day ?? 1),
        wind_kmh: Math.round(Number(cur.wind_speed_10m ?? 0) * 10) / 10,
        humidity: Math.round(Number(cur.relative_humidity_2m ?? 50)),
        observed_at: String(cur.time || ""),
        location: "부천 상동",
      },
    });
  } catch (err) {
    return res.status(200).json({
      weather: {
        mode: "cloudy",
        label: "흐림",
        temp_c: 0.2,
        weather_code: 3,
        is_day: false,
        wind_kmh: 12.6,
        humidity: 73,
        observed_at: "",
        location: "부천 상동",
      },
    });
  }
};
