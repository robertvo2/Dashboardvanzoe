/* ============================================================
   ZOE'S DASHBOARD — MAIN APP
   ============================================================ */

/* ── CONFIG ──────────────────────────────────────────────── */
const SCHOOL_START  = new Date('2026-08-31T08:30:00');
const YEAR_START    = new Date('2026-01-01');
const WEATHER_LAT   = 52.1289;
const WEATHER_LON   = 4.6567;
const ALLORIGINS    = 'https://api.allorigins.win/get?url=';
const CORSPROXY     = 'https://corsproxy.io/?';

// RSS feeds to load
const RSS_MUSIC   = 'https://www.nu.nl/rss/muziek';
const RSS_ENT     = 'https://www.nu.nl/rss/entertainment';
const RSS_FASHION = 'https://www.nu.nl/rss/lifestyle';

/* ── HELPERS ─────────────────────────────────────────────── */
function $(id) { return document.getElementById(id); }

function formatDate(d) {
  const days   = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
  const months = ['januari','februari','maart','april','mei','juni','juli',
                  'augustus','september','oktober','november','december'];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function shortDay(d) {
  return ['zo','ma','di','wo','do','vr','za'][d.getDay()];
}

/* ── SPARKLES ────────────────────────────────────────────── */
function initSparkles() {
  const container = $('sparkleContainer');
  const emojis = ['✨','⭐','💫','🌟','💖','💎','🦋','🌸'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left   = Math.random() * 100 + '%';
    s.style.top    = Math.random() * 100 + '%';
    s.style.animationDuration  = (3 + Math.random() * 4) + 's';
    s.style.animationDelay     = (Math.random() * 5) + 's';
    s.style.fontSize = (14 + Math.random() * 16) + 'px';
    container.appendChild(s);
  }
}

/* ── CLOCK & DATE ────────────────────────────────────────── */
function updateClock() {
  const now = new Date();
  const hh  = String(now.getHours()).padStart(2,'0');
  const mm  = String(now.getMinutes()).padStart(2,'0');
  const ss  = String(now.getSeconds()).padStart(2,'0');
  $('clock').textContent = `${hh}:${mm}:${ss}`;
  $('dateDisplay').textContent = formatDate(now);
  $('lastUpdated').textContent = `${hh}:${mm}`;
}

/* ── AFFIRMATION (daily) ──────────────────────────────────── */
function showAffirmation() {
  const today = new Date().getDay();
  const aff   = AFFIRMATIONS[today % AFFIRMATIONS.length];
  $('affirmation').textContent = `"${aff}"`;
}

/* ── COUNTDOWN ───────────────────────────────────────────── */
function updateCountdown() {
  const now  = new Date();
  const diff = SCHOOL_START - now;

  if (diff <= 0) {
    $('cd-days').textContent = '🎉';
    $('cd-bar').style.width   = '100%';
    document.querySelector('#countdown-card .big-label').textContent = 'Scholen is gestart!';
    $('cd-pct').textContent = 'Veel succes op Scala! 🌟';
    return;
  }

  const days   = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours  = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins   = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  $('cd-days').textContent = days;

  // progress: from Jan 1 to school start
  const total   = SCHOOL_START - YEAR_START;
  const elapsed = now - YEAR_START;
  const pct     = Math.max(0, Math.min(100, (elapsed / total) * 100));
  $('cd-bar').style.width   = pct.toFixed(1) + '%';
  $('cd-pct').textContent   = `Nog ${hours}u ${mins}m vandaag • ${pct.toFixed(0)}% van 2026 voorbij`;
}

/* ── WEATHER ─────────────────────────────────────────────── */
const WMO_ICONS = {
  0:'☀️', 1:'🌤️', 2:'⛅', 3:'☁️',
  45:'🌫️', 48:'🌫️',
  51:'🌦️', 53:'🌦️', 55:'🌧️',
  61:'🌧️', 63:'🌧️', 65:'🌧️',
  71:'❄️', 73:'❄️', 75:'❄️', 77:'🌨️',
  80:'🌦️', 81:'🌧️', 82:'⛈️',
  85:'🌨️', 86:'🌨️',
  95:'⛈️', 96:'⛈️', 99:'⛈️'
};

const WMO_DESC = {
  0:'Helder', 1:'Overwegend zonnig', 2:'Gedeeltelijk bewolkt', 3:'Bewolkt',
  45:'Mist', 48:'Rijpende mist',
  51:'Lichte motregen', 53:'Motregen', 55:'Dichte motregen',
  61:'Lichte regen', 63:'Regen', 65:'Zware regen',
  71:'Lichte sneeuw', 73:'Sneeuw', 75:'Zware sneeuw', 77:'Sneeuwkorrels',
  80:'Lichte buien', 81:'Buien', 82:'Zware buien',
  85:'Lichte sneeuwbuien', 86:'Sneeuwbuien',
  95:'Onweer', 96:'Onweer met hagel', 99:'Zwaar onweer'
};

async function fetchWeather() {
  const url = `https://api.open-meteo.com/v1/forecast?` +
    `latitude=${WEATHER_LAT}&longitude=${WEATHER_LON}` +
    `&current=temperature_2m,weathercode,windspeed_10m,relative_humidity_2m,apparent_temperature` +
    `&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max` +
    `&timezone=Europe%2FAmsterdam&forecast_days=7`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('Weather fetch failed');
    const data = await resp.json();
    renderWeather(data);
  } catch (e) {
    $('wDesc').textContent = 'Weer niet beschikbaar';
    console.warn('Weather error:', e);
  }
}

function renderWeather(data) {
  const c    = data.current;
  const code = c.weathercode;

  $('wIcon').textContent = WMO_ICONS[code] || '🌡️';
  $('wTemp').textContent = `${Math.round(c.temperature_2m)}°C`;
  $('wDesc').textContent = WMO_DESC[code] || 'Onbekend';

  $('wGrid').innerHTML = `
    <div class="weather-stat">
      <span class="weather-stat-label">Voelt als</span>
      <span class="weather-stat-value">${Math.round(c.apparent_temperature)}°C</span>
    </div>
    <div class="weather-stat">
      <span class="weather-stat-label">Luchtvochtigheid</span>
      <span class="weather-stat-value">${c.relative_humidity_2m}%</span>
    </div>
    <div class="weather-stat">
      <span class="weather-stat-label">Wind</span>
      <span class="weather-stat-value">${Math.round(c.windspeed_10m)} km/h</span>
    </div>
    <div class="weather-stat">
      <span class="weather-stat-label">Locatie</span>
      <span class="weather-stat-value">Alphen a/d Rijn</span>
    </div>
  `;

  // 7-day forecast
  const daily = data.daily;
  const weekHTML = daily.time.slice(0,7).map((time, i) => {
    const d    = new Date(time + 'T12:00:00');
    const icon = WMO_ICONS[daily.weathercode[i]] || '🌡️';
    const hi   = Math.round(daily.temperature_2m_max[i]);
    const lo   = Math.round(daily.temperature_2m_min[i]);
    return `<div class="wday">
      <span class="wday-name">${shortDay(d)}</span>
      <span class="wday-icon">${icon}</span>
      <span class="wday-temp">${hi}°/${lo}°</span>
    </div>`;
  }).join('');

  $('wWeek').innerHTML = weekHTML;
}

/* ── RSS FEEDS ───────────────────────────────────────────── */
function parseRSSXml(xmlText, limit) {
  const parser = new DOMParser();
  const xml    = parser.parseFromString(xmlText, 'text/xml');
  const items  = Array.from(xml.querySelectorAll('item')).slice(0, limit);
  if (!items.length) throw new Error('No items');
  return items;
}

function renderRSSItems(items, targetId) {
  const html = items.map((item, i) => {
    const title   = item.querySelector('title')?.textContent?.trim() || 'Geen titel';
    const link    = item.querySelector('link')?.textContent?.trim()  || '#';
    const pub     = item.querySelector('pubDate')?.textContent?.trim() || '';
    const date    = pub ? new Date(pub) : null;
    const dateStr = date ? formatRSSDate(date) : '';
    return `<a class="news-item" href="${link}" target="_blank" rel="noopener">
      <div class="news-num">${i+1}</div>
      <div class="news-content">
        <div class="news-title">${escapeHtml(title)}</div>
        ${dateStr ? `<div class="news-date">${dateStr}</div>` : ''}
      </div>
    </a>`;
  }).join('');
  $(targetId).innerHTML = html;
}

async function fetchRSS(rssUrl, targetId, limit = 6) {
  // Try AllOrigins first, then corsproxy.io as fallback
  const proxies = [
    async () => {
      const r = await fetch(ALLORIGINS + encodeURIComponent(rssUrl));
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      return parseRSSXml(j.contents, limit);
    },
    async () => {
      const r = await fetch(CORSPROXY + encodeURIComponent(rssUrl));
      if (!r.ok) throw new Error(r.status);
      const text = await r.text();
      return parseRSSXml(text, limit);
    }
  ];

  for (const tryProxy of proxies) {
    try {
      const items = await tryProxy();
      renderRSSItems(items, targetId);
      return;
    } catch(e) {
      console.warn(`RSS proxy failed for ${rssUrl}:`, e);
    }
  }

  $(targetId).innerHTML = `<div class="rss-error">⚠️ Nieuws tijdelijk niet beschikbaar.</div>`;
}

function formatRSSDate(d) {
  const now    = new Date();
  const diffMs = now - d;
  const diffH  = Math.floor(diffMs / 3600000);
  const diffD  = Math.floor(diffMs / 86400000);
  if (diffH < 1)  return 'Zojuist';
  if (diffH < 24) return `${diffH} uur geleden`;
  if (diffD < 7)  return `${diffD} dagen geleden`;
  return d.toLocaleDateString('nl-NL', { day:'numeric', month:'short' });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ── MAKE-UP TIPS ────────────────────────────────────────── */
let currentTip = 0;

function renderTip(index) {
  const t = MAKEUP_TIPS[index];
  $('tipCard').innerHTML = `
    <span class="tip-emoji">${t.emoji}</span>
    <div class="tip-title">${t.title}</div>
    <div class="tip-text">${t.text}</div>
    <span class="tip-product">${t.product}</span>
  `;
  $('tipCat').textContent = t.category;

  // dots
  $('tipDots').innerHTML = MAKEUP_TIPS.map((_, i) =>
    `<div class="dot ${i === index ? 'active' : ''}" onclick="goTip(${i})"></div>`
  ).join('');
}

function nextTip() {
  currentTip = (currentTip + 1) % MAKEUP_TIPS.length;
  renderTip(currentTip);
}

function goTip(i) {
  currentTip = i;
  renderTip(i);
}

// Expose globally
window.nextTip = nextTip;
window.goTip   = goTip;

/* ── DANCE EVENTS ────────────────────────────────────────── */
function renderEvents() {
  const html = DANCE_EVENTS.map(e => {
    const badges = e.tags.map((tag, i) =>
      `<span class="badge ${e.tagColors[i]}">${tag}</span>`
    ).join('');
    return `<div class="event-card">
      <div class="event-date-box">
        <div class="event-day">${e.day}</div>
        <div class="event-month">${e.month}</div>
      </div>
      <div class="event-info">
        <div class="event-name">${e.name}</div>
        <div class="event-venue">📍 ${e.venue}</div>
        <div class="event-badges">${badges}</div>
        <a class="btn-ticket" href="${e.url}" target="_blank" rel="noopener">
          🎟️ ${e.price} — Bestel tickets
        </a>
      </div>
    </div>`;
  }).join('');
  $('eventsList').innerHTML = html;
}

/* ── SHOPPING PICKS ──────────────────────────────────────── */
function renderShopping() {
  const html = SHOPPING_PICKS.map(s => `
    <a class="shop-item" href="${s.url}" target="_blank" rel="noopener">
      <span class="shop-icon">${s.icon}</span>
      <div class="shop-info">
        <div class="shop-name">${s.name}</div>
        <div class="shop-desc">${s.desc}</div>
      </div>
      <span class="shop-label">${s.label}</span>
    </a>
  `).join('');
  $('shoppingList').innerHTML = html;
}

/* ── DANCE TRENDS ────────────────────────────────────────── */
function renderDanceTrends() {
  const html = DANCE_TRENDS.map(t => `
    <div class="trend-item">
      <div class="trend-rank">${t.rank}</div>
      <div class="trend-content">
        <div class="trend-name">${t.name}</div>
        <div class="trend-desc">${t.desc}</div>
      </div>
      ${t.fire ? '<span class="trend-fire">🔥</span>' : ''}
    </div>
  `).join('');
  $('danceList').innerHTML = html;
}

/* ── SCHOOL INFO ─────────────────────────────────────────── */
function renderSchoolInfo() {
  const html = SCHOOL_INFO.map(s => `
    <div class="school-stat">
      <span class="school-stat-icon">${s.icon}</span>
      <div>
        <div class="school-stat-text">${s.text}</div>
        <div class="school-stat-sub">${s.sub}</div>
      </div>
    </div>
  `).join('');
  $('schoolInfo').innerHTML = html;
}

/* ── FUN FACTS ───────────────────────────────────────────── */
function renderFacts() {
  const html = FUN_FACTS.map(f => `
    <div class="fact-card">
      <span class="fact-emoji">${f.emoji}</span>
      <div class="fact-title">${f.title}</div>
      <div class="fact-text">${f.text}</div>
    </div>
  `).join('');
  $('factsGrid').innerHTML = html;
}

/* ── AGENDA ──────────────────────────────────────────────── */
function renderAgenda() {
  const html = AGENDA_ITEMS.map(a => `
    <div class="agenda-item">
      <div class="agenda-dot" style="background:${a.color}"></div>
      <div class="agenda-content">
        <div class="agenda-title">${a.title}</div>
        <div class="agenda-date">📅 ${a.date}</div>
        <div class="agenda-note">${a.note}</div>
      </div>
    </div>
  `).join('');
  $('agendaList').innerHTML = html;
}

/* ── AUTO-ROTATE TIP ─────────────────────────────────────── */
function startTipRotation() {
  setInterval(() => {
    currentTip = (currentTip + 1) % MAKEUP_TIPS.length;
    renderTip(currentTip);
  }, 30000); // elke 30 seconden
}

/* ── INIT ────────────────────────────────────────────────── */
async function init() {
  // Static renders (instant)
  initSparkles();
  showAffirmation();
  renderTip(Math.floor(Math.random() * MAKEUP_TIPS.length));
  renderEvents();
  renderShopping();
  renderDanceTrends();
  renderSchoolInfo();
  renderFacts();
  renderAgenda();

  // Clock (real-time)
  updateClock();
  setInterval(updateClock, 1000);

  // Countdown (update every minute)
  updateCountdown();
  setInterval(updateCountdown, 60000);

  // Weather (async)
  fetchWeather();

  // RSS Feeds (async, parallel)
  fetchRSS(RSS_MUSIC,   'musicList',  6);
  fetchRSS(RSS_ENT,     'entList',    6);
  fetchRSS(RSS_FASHION, 'fashionList',5);

  // Auto-rotate tip
  startTipRotation();

  // Refresh weather every 10 min
  setInterval(fetchWeather, 10 * 60 * 1000);

  // Refresh RSS feeds every 15 min
  setInterval(() => {
    fetchRSS(RSS_MUSIC,   'musicList',  6);
    fetchRSS(RSS_ENT,     'entList',    6);
    fetchRSS(RSS_FASHION, 'fashionList',5);
  }, 15 * 60 * 1000);
}

document.addEventListener('DOMContentLoaded', init);
