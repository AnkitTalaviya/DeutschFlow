/**
 * Play Store screenshot generator for Sprako.
 *
 * Renders premium, captioned, full-bleed feature screenshots using the app's
 * real design tokens + self-hosted brand fonts, then exports them at exact
 * Play Store dimensions with Puppeteer.
 *
 *   Phone : 1080 x 1920  (9:16)   → out/phone/01..08.png
 *   Tablet: 1600 x 2560  (10:16)  → out/tablet/01..08.png
 *
 * Run:  node store-assets/screenshots/generate.mjs
 *
 * These are DESIGNED marketing frames (the standard for premium store listings),
 * not raw in-app captures — the live screens sit behind OAuth + backend data.
 * The UI mocks below faithfully follow deutschflow-tokens.json.
 */

import puppeteer from 'puppeteer';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const HERE   = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const FONTS  = path.resolve(HERE, '../../public/fonts');
const OUT    = path.resolve(HERE, 'out');

const fontUrl = (f) => pathToFileURL(path.join(FONTS, f)).href;

// ── Design tokens (from deutschflow-tokens.json) ─────────────────────────────
const C = {
  bg: '#0B0B0F', s1: '#15151B', s2: '#1C1C24', s3: '#26262F', s4: '#33333E',
  t1: '#F4F4F7', t2: '#C8C8D0', t3: '#9999A3', t4: '#5C5C68',
  coral: '#FF6B47', coralDim: '#C95237',
  mint: '#6BE2B5', amber: '#FFB23E', indigo: '#7B8CFF', rose: '#FF7A8A',
  der: '#7B8CFF', die: '#FF7A8A', das: '#6BE2B5',
  navy: '#0E2547', // preserved games accent
};

const FONT_FACE = `
@font-face{font-family:'Fraunces';src:url('${fontUrl('fraunces-latin-normal.woff2')}') format('woff2');font-weight:400 700;font-style:normal;font-display:block;}
@font-face{font-family:'Fraunces';src:url('${fontUrl('fraunces-latin-italic.woff2')}') format('woff2');font-weight:400 700;font-style:italic;font-display:block;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-400.woff2')}') format('woff2');font-weight:400;font-display:block;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-500.woff2')}') format('woff2');font-weight:500;font-display:block;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-600.woff2')}') format('woff2');font-weight:600;font-display:block;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-700.woff2')}') format('woff2');font-weight:700;font-display:block;}
@font-face{font-family:'JetBrains Mono';src:url('${fontUrl('jetbrains-mono-400.woff2')}') format('woff2');font-weight:400;font-display:block;}
@font-face{font-family:'JetBrains Mono';src:url('${fontUrl('jetbrains-mono-600.woff2')}') format('woff2');font-weight:600;font-display:block;}
`;

// ── Reusable screen-mock fragments ───────────────────────────────────────────

const orb = (size = 150) => `
<div style="width:${size}px;height:${size}px;border-radius:50%;
  background:radial-gradient(circle at 32% 28%, #FFB89E 0%, ${C.coral} 38%, ${C.coralDim} 66%, #7B8CFF 120%);
  box-shadow:0 0 60px rgba(255,107,71,.45), inset 0 0 40px rgba(255,255,255,.25);"></div>`;

const bar = (pct, col = C.coral) => `
<div style="height:14px;border-radius:99px;background:${C.s3};overflow:hidden;">
  <div style="height:100%;width:${pct}%;border-radius:99px;background:linear-gradient(90deg,${col},${col}cc);"></div>
</div>`;

const weekBars = () => {
  const v = [40, 65, 30, 80, 55, 95, 70];
  return `<div style="display:flex;gap:14px;align-items:flex-end;height:140px;">
    ${v.map((h, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:10px;">
      <div style="width:100%;height:${h}%;border-radius:10px 10px 4px 4px;
        background:${i === 5 ? `linear-gradient(180deg,${C.coral},${C.coralDim})` : C.s3};"></div>
      <div style="font:600 20px 'JetBrains Mono';color:${C.t4};">${'MDMDFSS'[i]}</div>
    </div>`).join('')}
  </div>`;
};

// ── The 8 app-screen mocks (rendered at ~936px panel width) ──────────────────

const screens = {
  heute: () => `
    <div class="ap">
      <div class="row" style="justify-content:space-between;align-items:flex-start;">
        <div>
          <div class="eyebrow">DIENSTAG · 14. JUNI</div>
          <div style="font:600 52px 'Fraunces';color:${C.t1};margin-top:6px;">Guten Morgen 👋</div>
        </div>
        <div class="chip" style="background:rgba(255,178,62,.14);color:${C.amber};border-color:rgba(255,178,62,.3);">🔥 12 Tage</div>
      </div>

      <div class="card" style="display:flex;align-items:center;gap:36px;margin-top:40px;">
        <div style="position:relative;width:170px;height:170px;flex:none;">
          <svg width="170" height="170" viewBox="0 0 170 170">
            <circle cx="85" cy="85" r="72" stroke="${C.s3}" stroke-width="16" fill="none"/>
            <circle cx="85" cy="85" r="72" stroke="${C.coral}" stroke-width="16" fill="none"
              stroke-linecap="round" stroke-dasharray="452" stroke-dashoffset="160" transform="rotate(-90 85 85)"/>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div style="font:600 46px 'Fraunces';color:${C.t1};">A2</div>
            <div style="font:600 20px 'JetBrains Mono';color:${C.t3};">LEVEL</div>
          </div>
        </div>
        <div style="flex:1;">
          <div style="font:600 30px 'General Sans';color:${C.t1};">320 / 500 XP</div>
          <div style="font:400 24px 'General Sans';color:${C.t3};margin:8px 0 18px;">180 XP bis A2.2</div>
          ${bar(64)}
        </div>
      </div>

      <div class="label">DEIN TAGESPLAN</div>
      ${[['Wiederhole 8 Wörter', '5 Min · Fällig heute', C.coral, '◆'],
         ['Grammatik: Akkusativ', '4 Min · Lektion', C.indigo, '▦'],
         ['Lies eine KI-Geschichte', '6 Min · KI', C.mint, '✦']]
        .map(([t, s, col, ic]) => `
        <div class="card row" style="gap:24px;margin-top:18px;padding:26px 28px;">
          <div style="width:60px;height:60px;border-radius:16px;flex:none;display:flex;align-items:center;justify-content:center;
            font-size:28px;background:${col}22;color:${col};">${ic}</div>
          <div style="flex:1;"><div style="font:600 30px 'General Sans';color:${C.t1};">${t}</div>
            <div style="font:400 23px 'General Sans';color:${C.t3};margin-top:4px;">${s}</div></div>
          <div style="font-size:34px;color:${C.t4};">›</div>
        </div>`).join('')}
    </div>`,

  review: () => `
    <div class="ap" style="justify-content:space-between;">
      <div>
        <div class="row" style="justify-content:space-between;align-items:center;">
          <div class="eyebrow">WIEDERHOLUNG · 7 / 20</div>
          <div class="chip" style="background:${C.indigo}22;color:${C.indigo};border-color:${C.indigo}40;">FSRS</div>
        </div>
        <div style="margin-top:18px;">${bar(35, C.coral)}</div>

        <div class="card" style="margin-top:40px;padding:60px 44px;text-align:center;background:${C.s2};">
          <div class="chip" style="display:inline-flex;background:${C.das}22;color:${C.das};border-color:${C.das}44;">das · neutrum</div>
          <div style="font:600 96px 'Fraunces';color:${C.t1};margin:30px 0 10px;">das Haus</div>
          <div style="font:400 30px 'General Sans';color:${C.t3};">/das ˈhaʊ̯s/</div>
          <div style="height:1px;background:${C.s4};margin:38px 0;"></div>
          <div style="font:500 34px 'General Sans';color:${C.t2};">the house</div>
          <div style="font:italic 400 27px 'Fraunces';color:${C.t3};margin-top:18px;">„Das Haus ist sehr alt.“</div>
        </div>
      </div>

      <div class="row" style="gap:18px;margin-top:36px;">
        ${[['Nochmal', C.rose], ['Schwer', C.amber], ['Gut', C.mint], ['Einfach', C.indigo]]
          .map(([t, col]) => `<div style="flex:1;text-align:center;padding:30px 0;border-radius:18px;
            background:${col}1a;border:2px solid ${col}3a;font:600 28px 'General Sans';color:${col};">${t}</div>`).join('')}
      </div>
    </div>`,

  grammar: () => `
    <div class="ap">
      <div class="eyebrow">GRAMMATIK · DER ARTIKEL</div>
      <div style="font:600 56px 'Fraunces';color:${C.t1};margin:8px 0 30px;">Bestimmte Artikel</div>

      <div class="row" style="gap:18px;">
        ${[['der', 'Maskulin', C.der], ['die', 'Feminin', C.die], ['das', 'Neutrum', C.das]]
          .map(([w, s, col]) => `<div style="flex:1;padding:32px 0;border-radius:20px;text-align:center;
            background:${col}1a;border:2px solid ${col}40;">
            <div style="font:600 56px 'Fraunces';color:${col};">${w}</div>
            <div style="font:500 22px 'General Sans';color:${C.t3};margin-top:6px;">${s}</div></div>`).join('')}
      </div>

      <div class="label">KASUS-TABELLE</div>
      <div class="card" style="padding:0;overflow:hidden;">
        ${[['', 'mask.', 'fem.', 'neut.'],
           ['Nom.', 'der', 'die', 'das'],
           ['Akk.', 'den', 'die', 'das'],
           ['Dat.', 'dem', 'der', 'dem']]
          .map((r, ri) => `<div class="row" style="border-bottom:${ri < 3 ? `1px solid ${C.s3}` : 'none'};">
            ${r.map((cell, ci) => {
              const head = ri === 0 || ci === 0;
              const col = ci === 1 ? C.der : ci === 2 ? C.die : ci === 3 ? C.das : C.t3;
              return `<div style="flex:1;padding:26px 18px;text-align:center;
                font:${head ? '600' : '600'} ${head ? 24 : 30}px ${head ? "'JetBrains Mono'" : "'Fraunces'"};
                color:${ri === 0 || ci === 0 ? C.t3 : col};
                ${ci === 0 ? `text-align:left;padding-left:34px;` : ''}">${cell}</div>`;
            }).join('')}
          </div>`).join('')}
      </div>
      <div class="row" style="gap:16px;margin-top:30px;align-items:center;color:${C.t3};font:400 24px 'General Sans';">
        <span style="color:${C.mint};font-size:30px;">✓</span> Farben helfen dir, das Genus zu merken
      </div>
    </div>`,

  sprechen: () => `
    <div class="ap" style="justify-content:space-between;">
      <div>
        <div class="row" style="gap:24px;align-items:center;">
          ${orb(110)}
          <div><div style="font:600 44px 'Fraunces';color:${C.t1};">Lena</div>
            <div class="row" style="gap:12px;align-items:center;margin-top:6px;">
              <span style="width:16px;height:16px;border-radius:50%;background:${C.mint};box-shadow:0 0 12px ${C.mint};"></span>
              <span style="font:500 24px 'General Sans';color:${C.t3};">Im Café · A2</span></div></div>
        </div>

        <div style="margin-top:50px;display:flex;flex-direction:column;gap:26px;">
          <div class="bubble" style="background:${C.s2};color:${C.t1};align-self:flex-start;">Hallo! Was möchtest du heute bestellen?</div>
          <div class="bubble" style="background:${C.coral};color:#1a0a06;align-self:flex-end;">Ich möchte ein Kaffee, bitte.</div>
          <div style="align-self:flex-end;max-width:80%;background:${C.indigo}1f;border:2px solid ${C.indigo}55;border-radius:22px;padding:24px 28px;">
            <div class="row" style="gap:10px;color:${C.indigo};font:600 21px 'JetBrains Mono';margin-bottom:10px;">✎ KORREKTUR</div>
            <div style="font:500 28px 'General Sans';color:${C.t1};">ein<span style="color:${C.rose};text-decoration:line-through;"> </span> → <span style="color:${C.mint};">einen</span> Kaffee</div>
            <div style="font:400 23px 'General Sans';color:${C.t3};margin-top:8px;">„Kaffee“ ist maskulin → Akkusativ</div>
          </div>
        </div>
      </div>

      <div class="row" style="gap:24px;align-items:center;justify-content:center;margin-top:36px;">
        <div style="width:120px;height:120px;border-radius:50%;background:linear-gradient(180deg,${C.coral},${C.coralDim});
          display:flex;align-items:center;justify-content:center;font-size:54px;box-shadow:0 0 50px ${C.coral}66;">🎙️</div>
      </div>
    </div>`,

  story: () => `
    <div class="ap">
      <div class="row" style="justify-content:space-between;align-items:center;">
        <div class="eyebrow">KI-GESCHICHTE</div>
        <div class="chip" style="background:${C.indigo}22;color:${C.indigo};border-color:${C.indigo}40;">NIVEAU A2</div>
      </div>
      <div style="font:600 58px 'Fraunces';color:${C.t1};margin:14px 0 8px;line-height:1.05;">Ein Tag am <span style="font-style:italic;color:${C.coral};">Meer</span></div>
      <div style="font:400 25px 'General Sans';color:${C.t3};">Für dich generiert · 142 Wörter</div>

      <div class="card" style="margin-top:34px;padding:44px;font:400 34px/1.62 'General Sans';color:${C.t2};">
        Anna fährt heute ans <span class="save">Meer</span>. Die <span class="save">Sonne</span> scheint und der Himmel ist blau.
        Sie nimmt ihre Tasche und einen großen <span class="save">Hut</span>. Am Strand baut sie eine
        <span class="save">Sandburg</span> und schwimmt im kalten <span class="save">Wasser</span>.
      </div>

      <div class="row" style="gap:18px;margin-top:30px;align-items:center;">
        <div class="chip" style="background:${C.coral}1e;color:${C.coral};border-color:${C.coral}44;">＋ Tippe ein Wort zum Speichern</div>
      </div>
      <div class="row" style="gap:18px;margin-top:24px;">
        <div style="flex:1;text-align:center;padding:28px 0;border-radius:18px;background:${C.coral};color:#1a0a06;font:600 28px 'General Sans';">▶ Vorlesen</div>
        <div style="flex:1;text-align:center;padding:28px 0;border-radius:18px;background:${C.s2};border:2px solid ${C.s4};color:${C.t1};font:600 28px 'General Sans';">Neue Geschichte</div>
      </div>
    </div>`,

  dictionary: () => `
    <div class="ap">
      <div class="row" style="gap:20px;align-items:center;background:${C.s2};border:2px solid ${C.s4};border-radius:20px;padding:26px 30px;">
        <span style="font-size:34px;color:${C.t3};">🔍</span>
        <span style="font:500 32px 'General Sans';color:${C.t1};">gehen</span>
      </div>

      <div class="row" style="align-items:baseline;gap:20px;margin-top:40px;">
        <div style="font:600 72px 'Fraunces';color:${C.t1};">gehen</div>
        <div class="chip" style="background:${C.mint}22;color:${C.mint};border-color:${C.mint}44;">Verb</div>
      </div>
      <div style="font:400 28px 'General Sans';color:${C.t3};margin-top:8px;">to go · to walk · unregelmäßig</div>

      <div class="label">PRÄSENS</div>
      <div class="card" style="padding:0;overflow:hidden;">
        ${[['ich', 'gehe'], ['du', 'gehst'], ['er/sie/es', 'geht'], ['wir', 'gehen'], ['ihr', 'geht'], ['sie/Sie', 'gehen']]
          .map((r, i) => `<div class="row" style="border-bottom:${i < 5 ? `1px solid ${C.s3}` : 'none'};padding:22px 34px;">
            <div style="flex:1;font:400 28px 'General Sans';color:${C.t3};">${r[0]}</div>
            <div style="font:600 30px 'Fraunces';color:${C.t1};">${r[1]}</div></div>`).join('')}
      </div>

      <div class="label">BEISPIEL</div>
      <div style="font:italic 400 30px/1.5 'Fraunces';color:${C.t2};">„Ich <span style="color:${C.coral};">gehe</span> jeden Morgen zur Arbeit.“</div>
    </div>`,

  games: () => `
    <div class="ap" style="background:linear-gradient(180deg,${C.navy} 0%, #0a1a33 100%);">
      <div class="eyebrow" style="color:${C.amber};">SPIELE</div>
      <div style="font:600 58px 'Fraunces';color:#fff;margin:8px 0 36px;">Lernen durch <span style="font-style:italic;color:${C.amber};">Spielen</span></div>

      ${[['Wort-Duell', 'Fordere Freunde heraus', '⚔️', C.coral],
         ['Buchstabier-Biene', 'Höre & tippe das Wort', '🐝', C.amber],
         ['Wort-Wirbel', 'Sortiere die Buchstaben', '🌀', C.mint]]
        .map(([t, s, ic, col]) => `
        <div class="row" style="gap:28px;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.12);
          border-radius:24px;padding:34px;margin-bottom:24px;">
          <div style="width:96px;height:96px;border-radius:22px;flex:none;display:flex;align-items:center;justify-content:center;
            font-size:48px;background:${col}26;">${ic}</div>
          <div style="flex:1;"><div style="font:600 38px 'General Sans';color:#fff;">${t}</div>
            <div style="font:400 26px 'General Sans';color:rgba(255,255,255,.6);margin-top:6px;">${s}</div></div>
          <div style="font:600 24px 'General Sans';color:${col};">Spielen ›</div>
        </div>`).join('')}

      <div class="row" style="gap:14px;justify-content:center;margin-top:14px;color:rgba(255,255,255,.55);font:400 24px 'General Sans';">
        🏆 Wöchentliche Bestenliste mit Freunden
      </div>
    </div>`,
};

// ── Scene captions (headline supports <em> for the coral italic accent) ──────
const scenes = [
  { id: '01', key: 'hero',       eyebrow: 'KI-DEUTSCHTRAINER',  head: 'Deutsch, das <em>wirklich</em> hängen bleibt', sub: 'Sprich, lies und übe mit deinem persönlichen KI-Tutor.' },
  { id: '02', key: 'heute',      eyebrow: 'DEIN TAG',           head: 'Jeden Morgen ein <em>fertiger</em> Plan',       sub: 'Streak, XP und ein Tagesplan, der zu deinem Niveau passt.' },
  { id: '03', key: 'review',     eyebrow: 'INTELLIGENTE WIEDERHOLUNG', head: 'Vergiss <em>kein</em> Wort mehr', sub: 'FSRS plant jede Karte genau dann, wenn du sie brauchst.' },
  { id: '04', key: 'grammar',    eyebrow: 'GRAMMATIK',          head: 'Grammatik, <em>farblich</em> erklärt',          sub: 'der · die · das — Genus-Farben, Kasus-Tabellen, alles dabei.' },
  { id: '05', key: 'sprechen',   eyebrow: 'SPRECHEN',           head: '<em>Sprich</em> mit KI-Tutoren',                sub: 'Echte Gespräche mit Lena, Max & Sophie — mit Korrekturen.' },
  { id: '06', key: 'story',      eyebrow: 'KI-GESCHICHTEN',     head: 'Geschichten für <em>dein</em> Niveau',          sub: 'Tippe jedes Wort an, um es sofort zu speichern.' },
  { id: '07', key: 'dictionary', eyebrow: 'WÖRTERBUCH',         head: 'Ein Wort antippen, <em>alles</em> lernen',      sub: 'Konjugationen, Genus, Beispiele — in einer Ansicht.' },
  { id: '08', key: 'games',      eyebrow: 'SPIELE',             head: 'Lernen durch <em>Spielen</em>',                 sub: 'Duelle, Buchstabier-Biene & mehr — mit Freunden.' },
];

// ── Page composition ─────────────────────────────────────────────────────────

function heroCard() {
  return `
  <div class="card-root">
    <div class="glow g1"></div><div class="glow g2"></div>
    <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px;">
      ${orb(300)}
      <div style="font:600 150px 'Fraunces';color:${C.t1};margin-top:70px;letter-spacing:-2px;">Sprako</div>
      <div style="font:400 44px 'General Sans';color:${C.t2};margin-top:10px;">Dein KI-Deutschtrainer</div>
      <div style="font:italic 400 40px 'Fraunces';color:${C.coral};margin-top:54px;max-width:760px;line-height:1.3;">
        „Deutsch, das wirklich hängen bleibt.“</div>
      <div class="row" style="gap:16px;margin-top:64px;color:${C.t3};font:500 30px 'General Sans';">
        <span class="chip">A1–C2</span><span class="chip">FSRS</span><span class="chip">KI-Tutoren</span>
      </div>
    </div>
  </div>`;
}

function featureCard(scene) {
  return `
  <div class="card-root">
    <div class="glow g1"></div><div class="glow g2"></div>
    <div style="padding:96px 84px 0;">
      <div class="eyebrow" style="font-size:28px;letter-spacing:4px;">${scene.eyebrow}</div>
      <div style="font:600 92px 'Fraunces';color:${C.t1};line-height:1.04;margin-top:18px;">${scene.head}</div>
      <div style="font:400 38px 'General Sans';color:${C.t2};margin-top:26px;max-width:880px;">${scene.sub}</div>
    </div>
    <div class="panel">
      ${screens[scene.key]()}
    </div>
  </div>`;
}

function pageHTML(scene, device) {
  const inner = scene.key === 'hero' ? heroCard() : featureCard(scene);
  const tablet = device === 'tablet';
  const W = tablet ? 1600 : 1080;
  const H = tablet ? 2560 : 1920;
  const scale = tablet ? 2560 / 1920 : 1; // height-fit (1.333×) → full design, no bottom clip; ~80px side margins
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${FONT_FACE}
    *{margin:0;padding:0;box-sizing:border-box;}
    html,body{width:${W}px;height:${H}px;background:${C.bg};overflow:hidden;font-family:'General Sans';}
    .stage{width:${W}px;height:${H}px;display:flex;align-items:flex-start;justify-content:center;background:
      radial-gradient(1200px 800px at 12% -6%, rgba(255,107,71,.16), transparent 60%),
      radial-gradient(1000px 900px at 100% 110%, rgba(123,140,255,.14), transparent 60%),
      ${C.bg};}
    .scaler{width:1080px;height:1920px;transform:scale(${scale});transform-origin:top center;}
    .card-root{position:relative;width:1080px;height:1920px;background:
      radial-gradient(1200px 800px at 12% -6%, rgba(255,107,71,.16), transparent 60%),
      radial-gradient(1000px 900px at 100% 110%, rgba(123,140,255,.14), transparent 60%),
      ${C.bg};overflow:hidden;}
    .glow{position:absolute;border-radius:50%;filter:blur(90px);opacity:.5;}
    .g1{width:520px;height:520px;background:${C.coral};top:-160px;left:-140px;}
    .g2{width:480px;height:480px;background:${C.indigo};bottom:-180px;right:-160px;opacity:.4;}
    .eyebrow{font:600 24px 'JetBrains Mono';letter-spacing:3px;color:${C.coral};text-transform:uppercase;}
    .panel{position:absolute;left:72px;right:72px;bottom:-40px;top:560px;
      background:${C.s1};border:2px solid rgba(255,255,255,.07);border-radius:56px 56px 0 0;overflow:hidden;
      box-shadow:0 -10px 80px rgba(255,107,71,.18), 0 30px 90px rgba(0,0,0,.6);}
    .ap{position:absolute;inset:0;padding:64px 56px;display:flex;flex-direction:column;}
    .row{display:flex;}
    .card{background:${C.s2};border:1px solid ${C.s4};border-radius:28px;padding:34px;}
    .label{font:600 23px 'JetBrains Mono';letter-spacing:2px;color:${C.t4};text-transform:uppercase;margin:44px 0 6px;}
    .chip{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:99px;
      background:${C.s3};border:1px solid ${C.s4};color:${C.t2};font:600 24px 'General Sans';white-space:nowrap;}
    .bubble{max-width:78%;padding:28px 34px;border-radius:30px;font:500 30px/1.35 'General Sans';}
    .save{color:${C.coral};border-bottom:2px dashed ${C.coral}88;}
  </style></head><body>
    <div class="stage"><div class="scaler">${inner}</div></div>
  </body></html>`;
}

// ── Render ───────────────────────────────────────────────────────────────────

async function run() {
  await mkdir(path.join(OUT, 'phone'), { recursive: true });
  await mkdir(path.join(OUT, 'tablet'), { recursive: true });

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });

  for (const device of ['phone', 'tablet']) {
    const W = device === 'tablet' ? 1600 : 1080;
    const H = device === 'tablet' ? 2560 : 1920;
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
    for (const scene of scenes) {
      await page.setContent(pageHTML(scene, device), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, device, `${scene.id}-${scene.key}.png`);
      await page.screenshot({ path: file, clip: { x: 0, y: 0, width: W, height: H } });
      console.log(`✓ ${device}/${scene.id}-${scene.key}.png  (${W}×${H})`);
    }
  }

  await browser.close();
  console.log(`\nDone → ${OUT}`);
}

run().catch((e) => { console.error(e); process.exit(1); });
