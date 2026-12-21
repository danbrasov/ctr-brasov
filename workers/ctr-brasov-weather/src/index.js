const ANM_URL =
  "https://www.meteoromania.ro/wp-json/meteoapi/v2/starea-vremii";

const CENTER = { lat: 45.6579, lon: 25.6012 };
const RADIUS_KM = 75;
// Altitudini verificate după metadatele oficiale ANM (coordonate la cel mult 2 km).
// https://opendata.geo.meteoromania.ro/data/stations/stations.geojson
const ELEVATIONS = {
  "anm-adamclisi": 158,
  "anm-adjud": 101,
  "anm-alba-iulia": 246,
  "anm-alexandria": 75.5,
  "anm-arad": 116.6,
  "anm-bacles": 313,
  "anm-baia-mare": 186.1,
  "anm-baile-herculane": 190,
  "anm-bailesti": 57,
  "anm-baisoara": 1360,
  "anm-balea-lac": 2070,
  "anm-banloc": 83.4,
  "anm-baraolt": 508,
  "anm-barlad": 172,
  "anm-batos": 449,
  "anm-bechet": 36,
  "anm-bisoca": 850,
  "anm-bistrita": 366,
  "anm-blaj": 337,
  "anm-boita": 518,
  "anm-borod": 333,
  "anm-bozovici": 256,
  "anm-braila": 14.5,
  "anm-brasov-ghimbav": 534,
  "anm-bucin": 1282,
  "anm-bucuresti-afumati": 90,
  "anm-bucuresti-baneasa": 90,
  "anm-bucuresti-filaret": 82,
  "anm-buzau": 97,
  "anm-calafat": 61,
  "anm-calarasi": 18.7,
  "anm-calimani-retitis": 2022,
  "anm-campeni-bistra": 591,
  "anm-campina": 461,
  "anm-campulung-muscel": 680.7,
  "anm-caracal": 106,
  "anm-caransebes": 241,
  "anm-ceahlau-toaca": 1897,
  "anm-cernavoda": 87.2,
  "anm-chisineu-cris": 96,
  "anm-cluj-napoca": 410,
  "anm-constanta": 12.8,
  "anm-corugea": 219.2,
  "anm-cotnari": 289,
  "anm-craiova": 192,
  "anm-cuntu": 1456,
  "anm-curtea-de-arges": 448,
  "anm-darabani": 259,
  "anm-dedulesti-moraresti": 548,
  "anm-dej": 232,
  "anm-deva": 240,
  "anm-dragasani": 280,
  "anm-drobeta-turnu-severin": 77,
  "anm-dumbraveni": 218,
  "anm-fagaras": 428,
  "anm-fetesti": 58.2,
  "anm-focsani": 57,
  "anm-fundata": 1384,
  "anm-galati": 69,
  "anm-giurgiu": 23.6,
  "anm-grivita": 50,
  "anm-gura-portitei": 2,
  "anm-gurahont": 177,
  "anm-harsova": 37.5,
  "anm-holod": 163,
  "anm-huedin": 560,
  "anm-iasi": 74.3,
  "anm-iezer": 1785,
  "anm-intorsura-buzaului": 707,
  "anm-jimbolia": 79,
  "anm-joseni": 750,
  "anm-jurilovca": 37.6,
  "anm-lacauti": 1776,
  "anm-lugoj": 123,
  "anm-mahmudia": 167.5,
  "anm-mangalia": 6,
  "anm-medgidia": 69.5,
  "anm-miercurea-ciuc": 661,
  "anm-moldova-veche": 82,
  "anm-negresti-vaslui": 133,
  "anm-ocna-sugatag": 503,
  "anm-odorheiul-secuiesc": 523,
  "anm-oltenita": 14.9,
  "anm-oradea": 136,
  "anm-oravita": 309,
  "anm-pades-apa-neagra": 250,
  "anm-paltinis": 1453,
  "anm-parang": 1548,
  "anm-patarlagele": 289,
  "anm-penteleu": 1632,
  "anm-petrosani": 607,
  "anm-piatra-neamt": 360,
  "anm-pitesti": 316,
  "anm-poiana-stampei": 923,
  "anm-polovragi": 531,
  "anm-predeal": 1090,
  "anm-radauti": 389,
  "anm-ramnicu-sarat": 152,
  "anm-ramnicu-valcea": 237,
  "anm-resita": 279,
  "anm-roman": 216,
  "anm-rosia-montana": 1196,
  "anm-rosiorii-de-vede": 102.2,
  "anm-sacuieni": 124,
  "anm-sannicolau-mare": 85,
  "anm-sarmasu": 399,
  "anm-satu-mare": 123,
  "anm-sebes-alba": 271,
  "anm-semenic": 1432,
  "anm-sfantu-gheorghe-delta": 1.4,
  "anm-sfantu-gheorghe-munte": 523,
  "anm-sibiu": 443,
  "anm-sighetul-marmatiei": 275,
  "anm-sinaia-1500": 1510,
  "anm-siria": 473,
  "anm-slatina": 172,
  "anm-slobozia": 51.2,
  "anm-stana-de-vale": 1108,
  "anm-stefanesti-stanca": 110,
  "anm-stei-petru-groza": 278,
  "anm-stolnici": 208.7,
  "anm-suceava": 352,
  "anm-supuru-de-jos": 159,
  "anm-tarcu": 2180,
  "anm-targoviste": 293.5,
  "anm-targu-jiu": 204.3,
  "anm-targu-lapus": 363,
  "anm-targu-logresti": 262,
  "anm-targu-mures": 310,
  "anm-targu-neamt": 387,
  "anm-targu-ocna": 242,
  "anm-targu-secuiesc": 568,
  "anm-tarnaveni-bobohalma": 523,
  "anm-tebea": 273,
  "anm-tecuci": 60,
  "anm-timisoara": 86,
  "anm-titu": 159,
  "anm-toplita": 687,
  "anm-tulcea": 4.4,
  "anm-turda": 427,
  "anm-turnu-magurele": 30.6,
  "anm-urziceni": 60,
  "anm-varadia-de-mures": 156,
  "anm-varful-omu": 2504,
  "anm-vaslui": 116,
  "anm-videle": 106.2,
  "anm-vladeasa-1800": 1836,
  "anm-voineasa": 573,
  "anm-zalau": 295,
  "anm-zimnicea": 33.6,
  "anm-constanta-dig": 0,
  "anm-horezu-1550": 1555.5,
};
const NATIONAL_STATE = "anm_national_snapshot";
const NATIONAL_OBSERVED = "anm_national_last_observed";

const DIRECTIONS = {
  N: 0,
  NNE: 22.5,
  NE: 45,
  ENE: 67.5,
  E: 90,
  ESE: 112.5,
  SE: 135,
  SSE: 157.5,
  S: 180,
  SSV: 202.5,
  SV: 225,
  VSV: 247.5,
  V: 270,
  VNV: 292.5,
  NV: 315,
  NNV: 337.5,
};

function mercatorToWgs84(x, y) {
  const lon = (Number(x) * 180) / 20037508.34;

  const lat =
    ((2 * Math.atan(Math.exp(Number(y) / 6378137)) - Math.PI / 2) *
      180) /
    Math.PI;

  return [lat, lon];
}

function haversine(lat1, lon1, lat2, lon2) {
  const r = (x) => (x * Math.PI) / 180;
  const R = 6371;

  const dLat = r(lat2 - lat1);
  const dLon = r(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(r(lat1)) *
      Math.cos(r(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(a));
}

function slug(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function numberFromText(v) {
  if (v == null) return null;

  const m = String(v).match(/[-+]?\d+(?:[.,]\d+)?/);

  if (!m) return null;

  const n = Number(m[0].replace(",", "."));

  return Number.isFinite(n) ? n : null;
}

function parseWind(v) {
  const raw = String(v ?? "");
  const speed = raw.match(/(\d+(?:[.,]\d+)?)\s*m\/s/i);
  const direction = raw.match(/direc[tț]ia\s*:\s*([A-Z]+)/i);
  const ms = speed ? Number(speed[1].replace(",", ".")) : null;
  const dir = direction ? DIRECTIONS[direction[1].toUpperCase()] : null;
  return [ms, Number.isFinite(dir) ? dir : null];
}

// Each station can report a different observation hour. Resolve local
// Romanian wall-clock time with the correct summer/winter offset.
const bucharest = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Bucharest", year: "numeric", month: "2-digit",
  day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
function stationObservedAt(raw, datasetAt) {
  const m = String(raw ?? "").replace(/&nbsp;/g, " ").match(
    /(\d{2})-(\d{2})-(\d{4})\s+ora\s+(\d{2}):(\d{2})/i
  );
  if (!m) return null;
  const [,day,month,year,hour,minute] = m;
  const local = Date.UTC(+year,+month-1,+day,+hour,+minute);
  const candidates = [2,3].map(offset=>local-offset*3600000).filter(t=>{
    const p = Object.fromEntries(bucharest.formatToParts(t).map(x=>[x.type,x.value]));
    return p.year===year && p.month===month && p.day===day &&
      p.hour===hour && p.minute===minute && t<=datasetAt;
  });
  return candidates.length ? Math.max(...candidates) : null;
}

function parseDataset(data) {
  const datasetAt = Date.parse(data.date);
  if (!Number.isFinite(datasetAt) || !Array.isArray(data.features) || !data.features.length) {
    throw new Error("Invalid ANM dataset");
  }
  const byId = new Map();
  for (const feature of data.features) {
    const props = feature.properties || {};
    const coords = feature.geometry?.coordinates || [];
    const name = String(props.nume || "").trim();
    if (!name || coords.length < 2 || coords.some(c=>c===null||c===""||!Number.isFinite(Number(c)))) continue;
    const [lat, lon] = mercatorToWgs84(coords[0], coords[1]);
    if (lat<43 || lat>49 || lon<20 || lon>30) continue;
    const [windMs, windDir] = parseWind(props.vant);
    const stationId = "anm-" + slug(name);
    const row = {
      station_id: stationId, station_name: name,
      observed_at: stationObservedAt(props.actualizat, datasetAt),
      wind_kmh: windMs===null ? null : Math.round(windMs*36)/10,
      wind_dir: windDir, temperature_c: numberFromText(props.tempe),
      pressure_hpa: numberFromText(props.presiunetext),
      latitude: lat, longitude: lon, elevation_m: ELEVATIONS[stationId] ?? null,
    };
    if (!byId.has(stationId) || (row.observed_at ?? 0) > (byId.get(stationId).observed_at ?? 0)) byId.set(stationId,row);
  }
  if (!byId.size) throw new Error("ANM dataset contains no valid stations");
  return { datasetAt, stations: [...byId.values()].sort((a,b)=>a.station_name.localeCompare(b.station_name,"ro")) };
}

async function ensureStateTable(env) {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS worker_state (
      key TEXT PRIMARY KEY,
      value TEXT,
      updated_at INTEGER
    )
  `).run();
}

async function getStateNumber(env, key) {
  await ensureStateTable(env);

  const row = await env.DB.prepare(`
    SELECT value
    FROM worker_state
    WHERE key = ?
    LIMIT 1
  `)
    .bind(key)
    .first();

  const value = Number(row?.value);
  return Number.isFinite(value) ? value : null;
}

async function setStateNumber(env, key, value) {
  await ensureStateTable(env);

  await env.DB.prepare(`
    INSERT INTO worker_state (key, value, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET
      value = excluded.value,
      updated_at = excluded.updated_at
  `)
    .bind(key, String(value), Date.now())
    .run();
}

async function collect(env) {
  const response = await fetch(ANM_URL, {
    headers: { Accept: "application/json", "User-Agent": "ctr-brasov-weather/1.0" },
  });
  if (!response.ok) throw new Error(`ANM HTTP ${response.status}`);
  const data = await response.json();
  const { datasetAt, stations } = parseDataset(data);
  await ensureStateTable(env);
  const previous = await getStateNumber(env, NATIONAL_OBSERVED);
  if (previous !== null && previous > datasetAt) {
    return {ok:true, datasetAt:data.date, saved:0, stations:stations.length, unchanged:true};
  }

  // Multi-row D1 inserts (10 columns x 10 rows = 100 bindings).
  // Keep history only for observations that have a measured speed and direction;
  // the national snapshot still exposes incomplete reports, not fake zeroes.
  const valid = stations.filter(s=>s.observed_at!==null && s.wind_kmh!==null && s.wind_dir!==null && s.observed_at>=datasetAt-6*3600000);
  const statements = [];
  for (let i=0;i<valid.length;i+=10) {
    const chunk=valid.slice(i,i+10);
    statements.push(env.DB.prepare(`
      INSERT OR IGNORE INTO weather_history
      (station_id,station_name,observed_at,wind_kmh,wind_dir,temperature_c,pressure_hpa,latitude,longitude,elevation_m)
      VALUES ${chunk.map(()=>"(?,?,?,?,?,?,?,?,?,?)").join(",")}
    `).bind(...chunk.flatMap(s=>[s.station_id,s.station_name,s.observed_at,s.wind_kmh,s.wind_dir,s.temperature_c,s.pressure_hpa,s.latitude,s.longitude,s.elevation_m])));
  }
  const stateStmt = (key,value) => env.DB.prepare(`
      INSERT INTO worker_state (key,value,updated_at) VALUES (?,?,?)
      ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at
    `).bind(key,String(value),Date.now());
  const snapshot = {ok:true,scope:"ro",datasetAt:data.date,stations};
  statements.push(stateStmt(NATIONAL_STATE,JSON.stringify(snapshot)));
  statements.push(stateStmt(NATIONAL_OBSERVED,datasetAt));
  statements.push(stateStmt("anm_last_observed",datasetAt));
  const results = await env.DB.batch(statements);
  const saved = results.slice(0,-3).reduce((n,r)=>n+(r.meta?.changes||0),0);
  return {ok:true,datasetAt:data.date,saved,stations:stations.length};
}

async function nationalSnapshot(env) {
  await ensureStateTable(env);
  const row=await env.DB.prepare("SELECT value FROM worker_state WHERE key=? LIMIT 1").bind(NATIONAL_STATE).first();
  return row?.value ? JSON.parse(row.value) : null;
}

async function history(env, stationId, hours = 4) {
  const cutoff = Date.now() - hours * 3600 * 1000;

  const result = await env.DB.prepare(`
    SELECT
      station_id,
      station_name,
      observed_at,
      wind_kmh,
      wind_dir,
      temperature_c,
      pressure_hpa,
      latitude,
      longitude,
      elevation_m
    FROM weather_history
    WHERE station_id = ?
      AND observed_at >= ?
    ORDER BY observed_at ASC
  `)
    .bind(stationId, cutoff)
    .all();

  return result.results || [];
}

async function latestObservedAt(env) {
  return await getStateNumber(
    env,
    "anm_last_observed"
  );
}

async function cleanupOldWeather(env) {
  const cutoff = Date.now() - 6 * 3600 * 1000;

  await env.DB.prepare(`
    DELETE FROM weather_history
    WHERE observed_at < ?
  `)
    .bind(cutoff)
    .run();
}

// Romanian airports with verified METAR observations (AWC), including an official LRBV fallback.
const METAR_AIRPORTS = {
  LRAR:["Arad",46.176,21.264,102],
  LRBC:["Bacău",46.522,26.910,183],
  LRBM:["Baia Mare",47.658,23.470,180],
  LRBS:["București–Băneasa",44.511,26.078,91],
  LRBV:["Brașov–Ghimbav",45.706,25.524,538],
  LRCK:["Constanța–Mihail Kogălniceanu",44.362,28.488,108],
  LRCL:["Cluj-Napoca",46.783,23.676,313],
  LRCV:["Craiova",44.310,23.867,192],
  LRIA:["Iași",47.164,27.627,71],
  LROD:["Oradea",47.036,21.896,132],
  LROP:["București–Otopeni",44.572,26.102,92],
  LRSB:["Sibiu",45.789,24.091,442],
  LRSM:["Satu Mare",47.703,22.886,123],
  LRSV:["Suceava",47.686,26.354,406],
  LRTC:["Tulcea",45.065,28.716,52],
  LRTM:["Târgu Mureș",46.468,24.421,289],
  LRTR:["Timișoara",45.811,21.333,104],
};
const AIRPORT_STATE = "metar_airports_snapshot";
const AWC_METAR_URL = "https://aviationweather.gov/api/data/metar?ids="+Object.keys(METAR_AIRPORTS).join(",")+"&format=json&hours=4";
function metarNumber(value) {
  if(value===null||value===undefined||value===""||value==="VRB")return null;
  const n=Number(value);
  return Number.isFinite(n)?n:null;
}
function knotsToKmh(value){
  const n=metarNumber(value);
  return n!==null&&n>=0?Math.round(n*18.52)/10:null;
}
function metarTime(row) {
  const obs=metarNumber(row.obsTime);
  if(obs!==null && obs>0)return obs<1e12?obs*1000:obs;
  const r=Date.parse(row.reportTime);
  return Number.isFinite(r)?r:null;
}
function parseAirportMetars(rows, now=Date.now()) {
  if(!Array.isArray(rows)||!rows.length)throw Error("AWC returned no METAR reports");
  const groups=new Map(Object.keys(METAR_AIRPORTS).map(id=>[id,new Map()]));
  for(const row of rows){
    const group=groups.get(row.icaoId),t=metarTime(row);
    if(!group||!Number.isFinite(t)||t<now-4*3600000||t>now+5*60000)continue;
    const dir=metarNumber(row.wdir),speed=knotsToKmh(row.wspd);
    const p={t,windKmh:speed,gustKmh:knotsToKmh(row.wgst),dir:dir!==null&&dir>=0&&dir<=360&&speed!==0?dir:null,
      tempC:metarNumber(row.temp),dewC:metarNumber(row.dewp),pressureHpa:metarNumber(row.altim),
      category:typeof row.fltCat==="string"?row.fltCat:null,raw:typeof row.rawOb==="string"?row.rawOb:null};
    const old=group.get(t);
    // METAR corrections can supersede an earlier report for the same observation time.
    const receipt=Date.parse(row.receiptTime);
    if(!old||receipt>old.receipt)group.set(t,{point:p,receipt:Number.isFinite(receipt)?receipt:0});
  }
  const stations=Object.entries(METAR_AIRPORTS).map(([id,[name,lat,lon,elevationM]])=>{
    const history=[...groups.get(id).values()].map(x=>x.point).sort((a,b)=>a.t-b.t);
    return {id,name:"Aeroport "+name,lat,lon,elevationM,current:history.at(-1)||null,history};
  });
  if(!stations.some(s=>s.current))throw Error("AWC returned no recent reports for the requested airports");
  return {ok:true,source:"NOAA/NWS Aviation Weather Center · METAR",collectedAt:new Date(now).toISOString(),stations};
}
async function collectAirports(env) {
  const r=await fetch(AWC_METAR_URL,{headers:{Accept:"application/json","User-Agent":"CTR-Brasov-Weather/2.0 Romania METAR"},signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error("AWC METAR HTTP "+r.status);
  const snapshot=parseAirportMetars(await r.json());
  await ensureStateTable(env);
  await env.DB.prepare(`
    INSERT INTO worker_state (key,value,updated_at) VALUES (?,?,?)
    ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at
  `).bind(AIRPORT_STATE,JSON.stringify(snapshot),Date.now()).run();
  return snapshot;
}
async function airportSnapshot(env){
  const row=await env.DB.prepare("SELECT value FROM worker_state WHERE key=? LIMIT 1").bind(AIRPORT_STATE).first();
  return row?.value?JSON.parse(row.value):null;
}

// A read-through fallback prevents a new deployment or a missed cron from
// leaving the test without live observations. D1 grants a single 9-minute lease
// across visitors/cron invocations, so the upstream is never polled per browser.
async function refreshAirportsIfDue(env,maxAgeMs=12*60000){
  const previous=await airportSnapshot(env);
  const now=Date.now(),collected=Date.parse(previous?.collectedAt);
  if(previous&&Number.isFinite(collected)&&now-collected<maxAgeMs)return previous;
  const lease=await env.DB.prepare(`
    INSERT INTO worker_state (key,value,updated_at) VALUES (?,?,?)
    ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at
    WHERE worker_state.updated_at<=?
  `).bind("metar_airports_fetch_lease",String(now),now,now-9*60000).run();
  if(!lease.meta?.changes)return previous;
  try{return await collectAirports(env)}
  catch(e){console.warn("METAR airports unavailable",String(e));if(previous)return previous;throw e}
}

async function scheduledCollect(event, env) {
  const now = new Date(event.scheduledTime || Date.now());

  // Curățare o dată pe oră, la minutul 10.
  // Păstrăm doar ultimele 6 ore pentru ANM + PG.
  if (now.getUTCMinutes() === 10) {
    await cleanupOldWeather(env);
  }

  // La HH:00 nu verificăm ANM.
  // Începem la HH:01 și, dacă observația
  // pentru ora curentă nu a apărut încă,
  // încercăm din nou în fiecare minut.
  if (now.getUTCMinutes() === 0) {
    return;
  }

  const lastObserved = await getStateNumber(env, NATIONAL_OBSERVED);

  // Dacă avem deja observația ANM pentru ora curentă,
  // nu mai interogăm API-ul ANM până la următoarea oră.
  // Citirea stării este un singur rând din worker_state.
  if (
    lastObserved !== null &&
    Math.floor(lastObserved / 3600000) ===
      Math.floor(now.getTime() / 3600000)
  ) {
    return;
  }

  // Nu avem încă observația pentru ora curentă.
  // Verificăm ANM. Dacă nu s-a actualizat încă,
  // cron-ul de peste un minut încearcă din nou.
  await collect(env);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
        },
      });
    }

    if (url.pathname === "/collect") {
      try {
        const result = await collect(env);

        return new Response(
          JSON.stringify(result),
          { headers }
        );
      } catch (e) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: String(e),
          }),
          {
            status: 500,
            headers,
          }
        );
      }
    }

    if (url.pathname === "/airports-test") {
      try{
        const snapshot=await refreshAirportsIfDue(env);
        return new Response(JSON.stringify(snapshot||{ok:false,error:"Airport collection pending"}),{
          status:snapshot?200:503,
          headers:{...headers,"Cache-Control":snapshot?"public, max-age=60":"no-store"}
        });
      }catch(e){
        return new Response(JSON.stringify({ok:false,error:String(e).slice(0,200)}),{status:503,headers:{...headers,"Cache-Control":"no-store"}});
      }
    }

    if (url.pathname === "/history") {
      const stationId = url.searchParams.get("station");

      if (!stationId) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: "Missing station parameter",
          }),
          {
            status: 400,
            headers,
          }
        );
      }

      const rows = await history(env, stationId, 4);

      return new Response(
        JSON.stringify({
          ok: true,
          station: stationId,
          history: rows,
        }),
        { headers }
      );
    }
if (url.pathname === "/stations" && url.searchParams.get("scope") === "ro") {
      const snapshot = await nationalSnapshot(env);
      return new Response(JSON.stringify(snapshot || {ok:false,error:"National collection pending"}), {
        status:snapshot ? 200 : 503,
        headers: {...headers,"Cache-Control":"no-store"}
      });
    }
if (url.pathname === "/stations") {
  const result = await env.DB.prepare(`
    SELECT
      w.station_id,
      w.station_name,
      w.observed_at,
      w.wind_kmh,
      w.wind_dir,
      w.temperature_c,
      w.pressure_hpa,
      w.latitude,
      w.longitude,
      w.elevation_m
    FROM weather_history w
    INNER JOIN (
      SELECT
        station_id,
        MAX(observed_at) AS max_observed
      FROM weather_history
      WHERE station_id LIKE 'anm-%'
        AND latitude BETWEEN ? AND ?
        AND longitude BETWEEN ? AND ?
      GROUP BY station_id
    ) latest
      ON w.station_id = latest.station_id
     AND w.observed_at = latest.max_observed
    WHERE w.station_id LIKE 'anm-%'
    ORDER BY w.station_name
  `).bind(CENTER.lat-0.8,CENTER.lat+0.8,CENTER.lon-1.1,CENTER.lon+1.1).all();

  return new Response(
    JSON.stringify({
      ok: true,
      stations: (result.results || []).filter(s => haversine(CENTER.lat,CENTER.lon,s.latitude,s.longitude) <= RADIUS_KM),
    }),
    { headers }
  );
}
    if (url.pathname === "/status") {
      const lastObserved = await latestObservedAt(env);

      return new Response(
        JSON.stringify({
          ok: true,
          lastObserved,
          lastObservedIso:
            lastObserved !== null
              ? new Date(lastObserved).toISOString()
              : null,
          retentionHours: 6,
        }),
        { headers }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        service: "CTR Brasov Weather",
        endpoints: [
          "/collect",
          "/history?station=anm-varful-omu",
          "/status",
          "/stations",
          "/stations?scope=ro",
          "/airports-test",
        ],
      }),
      { headers }
    );
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(scheduledCollect(event, env));
    // Independent collection: one batched AWC request every ten minutes.
    // Failures must not interrupt ANM, and the previous snapshot stays available.
    const minute=new Date(event.scheduledTime||Date.now()).getUTCMinutes();
    if(minute%10===2)ctx.waitUntil(refreshAirportsIfDue(env,9*60000).catch(e=>console.warn("METAR airports unavailable",String(e))));
  },
};
