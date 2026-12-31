import { computeClaim, inr } from './logic.js';
const $ = id => document.getElementById(id);
let lang = localStorage.getItem('pp-lang') || 'en', litFloors = 0, adminUnlocked = false;
window.addEventListener('admin-unlocked', () => { adminUnlocked = true; document.body.dataset.admin = 'true'; run(); });

const T = {
 en:{navCheck:'Check',navHow:'How it works',navLetter:'Builder letter',navCta:'Check mine, free',eyebrow:'India · homebuyers · RERA Section 18',h1:'Builder late? The delay has a price.',lede:'If possession is past the date in your agreement, Section 18 gives you two routes, interest for every month of delay if you stay, or a refund with interest if you withdraw. See both in rupees, payment by payment. Nothing is uploaded.',heroCta:'Start the free check',sample:'Try sample data',trust1:'On-device only, no account',trust2:'State rate presets, editable MCLR',trust3:'English and Hindi',dragHint:'Drag the tower. Floors light up as the delay grows.',stayLabel:'Delay interest if you stay',checkH:'1 · Your flat and payments',checkP:'Use the possession date in your agreement for sale, including any grace period written into it. Add each payment with its date, interest follows the money.',datesLegend:'State, dates and rate',state:'State RERA',mclr:'SBI highest MCLR (%)',promised:'Promised possession date',actual:'Actual or expected possession / refund date',rent:'Rent you pay while waiting (₹/month)',preEmi:'Pre-EMI interest (₹/month)',mclrNote:'Default MCLR is the SBI highest MCLR reported from 15 October 2026. It changes, verify the current rate and your state spread before you file.',payLegend:'Payments to the builder',addPay:'+ Add a payment',runCheck:'Run the check',clear:'Clear',resultsH:'2 · Stay or withdraw',noResults:'Run the check and both routes will appear here with the rate, the delay and the filing fee.',evidenceH:'Evidence to keep',ev1:'Agreement for sale with the possession date and grace period',ev2:'Payment receipts and bank statements for every tranche',ev3:'Project RERA registration page and any extension orders',ev4:'Builder emails promising new dates, rent agreement, loan statement',howH:'How the estimate works',step1T:'Two routes, one section',step1:'Section 18(1): withdraw and claim a refund with interest, or stay and claim interest for every month of delay until possession is handed over.',step2T:'The rate is prescribed',step2:'Most states prescribe SBI highest MCLR plus 2 percent, Uttar Pradesh applies plus 1 percent. The builder does not choose the rate, and a higher rate in your agreement can matter, take advice.',step3T:'Interest follows each payment',step3:'A tranche paid after the promised date only earns delay interest from when you paid it. One lump sum on the total overstates the claim, so this tool counts payment by payment.',step4T:'Then the real cost of waiting',step4:'Rent plus pre-EMI interest over the delay often eats the interest. The net figure tells you whether staying still pays.',disclaimer:'General information, not legal advice. Extensions, force majeure clauses, occupancy certificate offers and your own payment defaults can change the period an authority allows. Confirm the rate, form and fee on your state RERA portal, and take a lawyer for large or contested claims.',letterH:'3 · Your letter to the builder',letterP:'A plain first letter citing Section 18 and your numbers. Edit before sending, keep proof of delivery, and give a clear reply date.',copy:'Copy letter',download:'Download .txt',copied:'Copied.',amt:'Amount (₹)',date:'Paid on',remove:'Remove',
 stay:'Stay in the project',withdraw:'Withdraw from the project',perMonth:'per month of delay at the current paid total',refund:'refund plus interest to the date entered',carrying:'Rent plus pre-EMI over the delay',net:'Net of carrying cost, if you stay',fee:'Typical complaint filing fee in your state, verify on the portal',delay:'Delay',months:'months',rate:'Prescribed rate used',paid:'Total paid to builder',noDelay:'No delay on these dates, or no payments entered yet. Check the promised date includes any grace period in your agreement.'},
 hi:{navCheck:'जाँचें',navHow:'कैसे काम करता है',navLetter:'बिल्डर को पत्र',navCta:'मुफ़्त जाँचें',eyebrow:'भारत · घर खरीदार · RERA धारा 18',h1:'बिल्डर लेट है? देरी की कीमत है।',lede:'अगर कब्ज़ा आपके एग्रीमेंट की तारीख़ से आगे निकल गया है, तो धारा 18 दो रास्ते देती है, रुके रहने पर हर महीने की देरी का ब्याज, या हटने पर ब्याज समेत रिफंड। दोनों रकम रुपये में देखें, हर भुगतान के हिसाब से। कुछ भी अपलोड नहीं होता।',heroCta:'मुफ़्त जाँच शुरू करें',sample:'नमूना डेटा देखें',trust1:'केवल आपके डिवाइस पर, कोई खाता नहीं',trust2:'राज्य दर प्रीसेट, बदलने योग्य MCLR',trust3:'अंग्रेज़ी और हिन्दी',dragHint:'टावर को खींचें। देरी बढ़ने पर मंज़िलें जलती हैं।',stayLabel:'रुके रहने पर देरी का ब्याज',checkH:'1 · आपका फ्लैट और भुगतान',checkP:'एग्रीमेंट में लिखी कब्ज़े की तारीख़ लें, उसमें दी गई ग्रेस अवधि समेत। हर भुगतान उसकी तारीख़ के साथ जोड़ें, ब्याज पैसे के पीछे चलता है।',datesLegend:'राज्य, तारीख़ें और दर',state:'राज्य RERA',mclr:'SBI सबसे ऊँचा MCLR (%)',promised:'वादे की कब्ज़ा तारीख़',actual:'असल या अपेक्षित कब्ज़ा / रिफंड तारीख़',rent:'इंतज़ार में दिया किराया (₹/माह)',preEmi:'प्री-EMI ब्याज (₹/माह)',mclrNote:'डिफ़ॉल्ट MCLR 15 अक्टूबर 2026 से बताया गया SBI सबसे ऊँचा MCLR है। यह बदलता है, दाखिल करने से पहले वर्तमान दर और अपने राज्य का स्प्रेड जाँच लें।',payLegend:'बिल्डर को भुगतान',addPay:'+ भुगतान जोड़ें',runCheck:'जाँच चलाएँ',clear:'साफ़ करें',resultsH:'2 · रुकें या हटें',noResults:'जाँच चलाएँ, दोनों रास्ते दर, देरी और फाइलिंग फीस के साथ यहाँ दिखेंगे।',evidenceH:'सबूत संभालकर रखें',ev1:'कब्ज़ा तारीख़ और ग्रेस अवधि वाला एग्रीमेंट',ev2:'हर किस्त की रसीदें और बैंक स्टेटमेंट',ev3:'प्रोजेक्ट का RERA पंजीकरण पेज और विस्तार आदेश',ev4:'बिल्डर के नई तारीख़ वाले ईमेल, किराया एग्रीमेंट, लोन स्टेटमेंट',howH:'अनुमान कैसे बनता है',step1T:'दो रास्ते, एक धारा',step1:'धारा 18(1): हटकर ब्याज समेत रिफंड माँगें, या रुककर कब्ज़ा मिलने तक हर महीने की देरी का ब्याज माँगें।',step2T:'दर तय है',step2:'अधिकांश राज्य SBI सबसे ऊँचा MCLR जमा 2 प्रतिशत तय करते हैं, उत्तर प्रदेश में जमा 1 प्रतिशत लागू है। दर बिल्डर नहीं चुनता, और एग्रीमेंट की ऊँची दर मायने रख सकती है, सलाह लें।',step3T:'ब्याज हर भुगतान के पीछे चलता है',step3:'वादे की तारीख़ के बाद दी गई किस्त पर ब्याज भुगतान की तारीख़ से ही बनता है। कुल रकम पर एकमुश्त हिसाब दावा बढ़ा देता है, इसलिए यह टूल भुगतान-दर-भुगतान गिनता है।',step4T:'फिर इंतज़ार की असली लागत',step4:'देरी के दौरान किराया और प्री-EMI ब्याज अक्सर ब्याज को खा जाते हैं। शुद्ध रकम बताती है कि रुकना अब भी फायदेमंद है या नहीं।',disclaimer:'सामान्य जानकारी है, कानूनी सलाह नहीं। विस्तार, फोर्स मेज्योर शर्तें, ऑक्यूपेंसी सर्टिफिकेट के प्रस्ताव और आपके अपने भुगतान चूक से प्राधिकरण की मानी अवधि बदल सकती है। दर, फॉर्म और फीस अपने राज्य RERA पोर्टल पर जाँचें, बड़े या विवादित दावों में वकील लें।',letterH:'3 · बिल्डर को आपका पत्र',letterP:'धारा 18 और आपके आँकड़ों वाला पहला सीधा पत्र। भेजने से पहले बदलें, डिलीवरी का सबूत रखें, जवाब की साफ़ तारीख़ दें।',copy:'पत्र कॉपी करें',download:'.txt डाउनलोड करें',copied:'कॉपी हो गया।',amt:'रकम (₹)',date:'भुगतान तारीख़',remove:'हटाएँ',
 stay:'प्रोजेक्ट में रुकें',withdraw:'प्रोजेक्ट से हटें',perMonth:'वर्तमान भुगतान कुल पर प्रति माह देरी',refund:'दी गई तारीख़ तक रिफंड और ब्याज',carrying:'देरी में किराया और प्री-EMI',net:'रुके रहने पर वहन लागत के बाद शुद्ध',fee:'आपके राज्य की सामान्य शिकायत फीस, पोर्टल पर जाँचें',delay:'देरी',months:'महीने',rate:'इस्तेमाल की गई तय दर',paid:'बिल्डर को कुल भुगतान',noDelay:'इन तारीख़ों पर देरी नहीं है, या भुगतान नहीं डाला गया। जाँच लें कि वादे की तारीख़ में एग्रीमेंट की ग्रेस अवधि शामिल है।'}
};

function addTranche(data = {}) {
  const row = document.createElement('div'); row.className = 'item-row tranche-row';
  row.innerHTML = `<label>${T[lang].amt}<input class="t-amount" type="number" min="0" max="100000000" step="1" inputmode="decimal" placeholder="1500000"></label>
  <label>${T[lang].date}<input class="t-date" type="date"></label>
  <button type="button" class="ghost t-remove">${T[lang].remove}</button>`;
  row.querySelector('.t-amount').value = data.amount ?? '';
  row.querySelector('.t-date').value = data.date ?? '';
  row.querySelector('.t-remove').addEventListener('click', () => { row.remove(); run(); });
  row.addEventListener('input', run);
  $('tranches').appendChild(row);
}
function readInput() {
  const tranches = [...document.querySelectorAll('.tranche-row')].map(r => ({
    amount: r.querySelector('.t-amount').value, date: r.querySelector('.t-date').value }));
  return { state: $('state').value, mclr: $('mclr').value, promised: $('promised').value,
    actual: $('actual').value, rent: $('rent').value, preEmi: $('preEmi').value, tranches };
}
function letter(input, r) {
  return `Subject: Delay in possession, interest under Section 18, RERA Act 2016\n\nDear Sir / Madam,\n\nI booked a unit in your project and have paid ${inr(r.totalPaid)} so far. Possession was promised by ${input.promised || '[date in agreement]'}, and is delayed by about ${r.delayMonths} months to ${input.actual || '[date]'}.\n\nUnder Section 18(1) of the Real Estate (Regulation and Development) Act, 2016, an allottee who does not withdraw is entitled to interest for every month of delay at the prescribed rate, here estimated at ${r.rate.toFixed(2)}% a year. On my payments that is about ${inr(r.stayInterest)} to the date above, about ${inr(r.monthlyInterest)} for each further month. If I instead withdraw, the refund with interest is estimated at ${inr(r.withdrawTotal)}.\n\nPlease confirm in writing within 15 days: (1) the firm possession date with the occupancy certificate, (2) how and when the delay interest will be paid, and (3) a statement of my payments as per your records. Failing a satisfactory reply, I will file a complaint before the state RERA authority.\n\nKind regards\n[Your name, unit number, project, phone]`;
}
function render(input, r) {
  const t = T[lang];
  $('heroAmount').textContent = inr(r.stayInterest);
  $('heroMeta').textContent = r.hasDelay
    ? `${t.delay} ${r.delayMonths} ${t.months} · ${r.rate.toFixed(2)}%${adminUnlocked ? ' · admin' : ''}`
    : t.noDelay;
  litFloors = Math.min(8, Math.ceil(r.delayMonths / 6));
  if (!r.hasDelay) { $('cards').innerHTML = ''; $('findings').innerHTML = `<p class="muted">${t.noDelay}</p>`; }
  else {
    $('cards').innerHTML = `
      <div class="deadline">${t.stay}<strong>${inr(r.stayInterest)}</strong>${inr(r.monthlyInterest)} ${t.perMonth}</div>
      <div class="deadline">${t.withdraw}<strong>${inr(r.withdrawTotal)}</strong>${t.refund}</div>
      <div class="deadline">${t.net}<strong>${r.netStay < 0 ? '−' : ''}${inr(Math.abs(r.netStay))}</strong>${t.carrying}: ${inr(r.carrying)}</div>`;
    $('findings').innerHTML = [
      [t.paid, inr(r.totalPaid)], [`${t.delay}`, `${r.delayMonths} ${t.months} (${r.delayDays} days)`],
      [t.rate, `${r.rate.toFixed(2)}% (MCLR + ${r.spread}%)`], [t.fee, inr(r.fee)],
    ].map(([k, v]) => `<article class="finding"><div><strong>${k}</strong></div><span class="amt">${v}</span></article>`).join('') + (r.notes && r.notes.length ? `<p class="muted">${r.notes.join(' ')}</p>` : '');
  }
  $('letterText').value = letter(input, r);
}
function run() { const i = readInput(); localStorage.setItem('pp-input', JSON.stringify(i)); render(i, computeClaim(i)); }
function applyLang() {
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (T[lang][k]) el.textContent = T[lang][k]; });
  $('langToggle').textContent = lang === 'en' ? 'हिन्दी' : 'EN';
  const saved = readInput(); $('tranches').innerHTML = '';
  (saved.tranches.length ? saved.tranches : [{}]).forEach(addTranche);
  run();
}
$('langToggle').addEventListener('click', () => { lang = lang === 'en' ? 'hi' : 'en'; localStorage.setItem('pp-lang', lang); applyLang(); });
function syncTheme() { const dark = document.documentElement.dataset.theme === 'dark'; const b = $('themeToggle'); b.textContent = dark ? 'Light' : 'Dark'; b.setAttribute('aria-pressed', String(dark)); b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); }
$('themeToggle').addEventListener('click', () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.style.colorScheme = d.dataset.theme; try { localStorage.setItem('possessionpay-india:theme', d.dataset.theme); localStorage.setItem('pp-theme', d.dataset.theme); } catch (e) {} syncTheme(); });
syncTheme();
$('addTranche').addEventListener('click', () => addTranche());
$('form').addEventListener('submit', e => { e.preventDefault(); run(); $('results').scrollIntoView({ behavior: 'smooth' }); });
$('form').addEventListener('input', run);
function loadSample() {
  $('state').value = 'karnataka'; $('mclr').value = '8.95';
  $('promised').value = '2024-12-31'; $('actual').value = '2026-12-31';
  $('rent').value = '25000'; $('preEmi').value = '18000';
  $('tranches').innerHTML = '';
  [{ amount: 1500000, date: '2022-06-01' }, { amount: 1500000, date: '2023-06-01' }, { amount: 1000000, date: '2025-06-01' }].forEach(addTranche);
  run(); $('check').scrollIntoView({ behavior: 'smooth' });
}
$('sample').addEventListener('click', loadSample);
$('sampleTop').addEventListener('click', loadSample);
$('clear').addEventListener('click', () => { ['promised','actual','rent','preEmi'].forEach(f => $(f).value = ''); $('tranches').innerHTML = ''; addTranche(); localStorage.removeItem('pp-input'); run(); });
$('copyLetter').addEventListener('click', async () => { let ok = false; try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText($('letterText').value); ok = true; } } catch {} if (!ok) { $('letterText').focus(); $('letterText').select(); try { ok = document.execCommand('copy'); } catch {} } $('copyStatus').textContent = ok ? T[lang].copied : T[lang].copy; });
$('downloadLetter').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('letterText').value], { type: 'text/plain' })); a.download = 'rera-delay-letter.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
try {
  const s = JSON.parse(localStorage.getItem('pp-input') || 'null');
  if (s) { $('state').value = s.state || 'karnataka'; $('mclr').value = s.mclr || '8.95'; $('promised').value = s.promised || ''; $('actual').value = s.actual || ''; $('rent').value = s.rent || ''; $('preEmi').value = s.preEmi || ''; (Array.isArray(s.tranches) ? s.tranches.slice(0, 50) : []).forEach(addTranche); }
} catch {}
if (!document.querySelector('.tranche-row')) addTranche();
applyLang();

/* Original procedural 3D tower: drag to rotate, scroll lifts the camera, floors light with delay. */
const canvas = $('stage'), ctx = canvas.getContext('2d');
let angle = -0.6, tilt = 0.52, dragging = false, lastX = 0, lastY = 0, scrollLift = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (!dragging) return; angle += (e.clientX - lastX) * 0.008; tilt = Math.min(1.1, Math.max(0.25, tilt + (e.clientY - lastY) * 0.004)); lastX = e.clientX; lastY = e.clientY; if (reduced) requestAnimationFrame(draw); });
canvas.addEventListener('pointerup', () => dragging = false);
addEventListener('scroll', () => { scrollLift = Math.min(1, scrollY / 900); }, { passive: true });
function project(x, y, z) {
  const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
  const rx = x * ca - z * sa, rz = x * sa + z * ca, ry = y * ct - rz * st, depth = y * st + rz * ct;
  const scale = 620 / (620 + depth);
  return [360 + rx * scale, 480 - scrollLift * 40 - ry * scale, depth];
}
function poly(pts, fill) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = 'rgba(18,42,58,.25)'; ctx.stroke(); }
function box(x, y, z, w, h, d, faces) {
  const c = [[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z+d],[x,y+h,z+d]].map(p => project(...p));
  const quads = [[0,1,5,4,faces[0]],[1,2,6,5,faces[1]],[2,3,7,6,faces[0]],[3,0,4,7,faces[1]],[4,5,6,7,faces[2]]];
  quads.sort((a, b) => (c[b[0]][2] + c[b[2]][2]) - (c[a[0]][2] + c[a[2]][2]));
  quads.forEach(q => poly([c[q[0]], c[q[1]], c[q[2]], c[q[3]]], q[4]));
}
function draw(t) {
  ctx.clearRect(0, 0, 720, 560);
  const dark = document.documentElement.dataset.theme === 'dark';
  ctx.beginPath(); ctx.ellipse(360, 500 - scrollLift * 40, 250, 44, 0, 0, Math.PI * 2);
  ctx.fillStyle = dark ? 'rgba(47,212,174,.14)' : 'rgba(14,124,102,.14)'; ctx.fill();
  const bob = reduced ? 0 : Math.sin(t / 1400) * 4, floors = 8, fh = 46;
  for (let i = 0; i < floors; i++) {
    const lit = i < litFloors;
    box(-92, bob + i * fh, -70, 184, fh - 5, 140,
      lit ? ['#d94f3d', '#b83a2c', '#ff7a66'] : (dark ? ['#1d4258', '#16303f', '#2a5a75'] : ['#f7e8c9', '#ecd9ae', '#fff6df']));
    for (let w = 0; w < 3; w++) {
      const wx = -74 + w * 54, wy = bob + i * fh + 11;
      poly([project(wx, wy, 71), project(wx + 32, wy, 71), project(wx + 32, wy + 24, 71), project(wx, wy + 24, 71)],
        lit ? '#ffe9b8' : (dark ? '#ffb454' : '#7ee0c3'));
    }
  }
  box(-104, bob + floors * fh, -82, 208, 15, 164, dark ? ['#0e7c66', '#0a5c4c', '#2fd4ae'] : ['#122a3a', '#0c1f2b', '#1d4258']);
  // crane arm, the unfinished-tower motif
  const top = project(0, bob + floors * fh + 15, 0);
  ctx.strokeStyle = dark ? '#ffb454' : '#c47f1e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(top[0], top[1] - 64); ctx.lineTo(top[0] + 150, top[1] - 64); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(top[0] + 132, top[1] - 64); ctx.lineTo(top[0] + 132, top[1] - 18); ctx.stroke();
  ctx.fillStyle = '#ffb454'; ctx.fillRect(top[0] + 118, top[1] - 18, 28, 16);
  for (let i = 0; i < 5; i++) {
    const a = t / 1600 + i * (Math.PI * 2 / 5), cx = 360 + Math.cos(a) * 225, cy = 215 + Math.sin(a) * 72 - scrollLift * 30;
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fillStyle = '#ffb454'; ctx.fill(); ctx.strokeStyle = '#c47f1e'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#7a4d08'; ctx.font = 'bold 17px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', cx, cy + 1);
  }
  if (!reduced || dragging) requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
