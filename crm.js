(() => {
const T = {
 ar: {
  bSub: 'لوحة التحكم', site: 'فتح الموقع ↗', reset: 'إعادة البيانات التجريبية', search: 'بحث بالاسم أو الموبايل أو العربية', newJob: '+ شغل جديد',
  v_dash: 'اليوم', v_jobs: 'الشغل', v_cust: 'العملاء', v_orders: 'الشحنات', v_follow: 'المتابعة',
  s_dash: 'نظرة سريعة على الورشة والطلبات', s_jobs: 'كل عربية من أول طلب لحد التسليم', s_cust: 'كل عميل وعربياته وإجمالي تعاملاته', s_orders: 'طلبات المتجر والشحن لكل المحافظات', s_follow: 'مكالمات بعد التسليم وطلب التقييم',
  k_new: 'طلبات جديدة', k_work: 'في الورشة', k_ready: 'جاهزة للتسليم', k_ship: 'شحنات مفتوحة', k_cash: 'المحصّل هذا الشهر',
  upcoming: 'المواعيد القادمة', needReply: 'طلبات جديدة تحتاج رد', bySource: 'العملاء جايين منين', bySvc: 'أكثر الخدمات طلبًا', none: 'لا يوجد شيء هنا الآن.',
  st_new: 'جديد', st_quoted: 'تم التسعير', st_booked: 'محجوز', st_workshop: 'في الورشة', st_ready: 'جاهزة للتسليم', st_delivered: 'تم التسليم', st_lost: 'لم يتم',
  os_new: 'جديد', os_confirmed: 'مؤكد', os_shipped: 'تم الشحن', os_delivered: 'تم التسليم', os_returned: 'مرتجع',
  src_tiktok: 'تيك توك', src_facebook: 'فيسبوك', src_instagram: 'إنستجرام', src_google: 'جوجل', src_website: 'الموقع', src_referral: 'ترشيح عميل', src_walkin: 'زيارة مباشرة',
  allBr: 'كل الفروع', showLost: 'إظهار اللي لم يتم', next: 'الخطوة التالية', today: 'اليوم', tomorrow: 'بكرة',
  c_name: 'العميل', c_phone: 'الموبايل', c_city: 'المدينة', c_cars: 'العربيات', c_jobs: 'عدد الشغل', c_paid: 'إجمالي المدفوع', c_last: 'آخر زيارة', c_src: 'المصدر',
  o_no: 'رقم', o_items: 'المنتجات', o_gov: 'المحافظة', o_amount: 'المبلغ', o_status: 'الحالة', o_courier: 'شركة الشحن', o_date: 'التاريخ',
  f_due: 'ميعاد المتابعة', f_overdue: 'متأخر', f_soon: 'قريب', f_done: 'تمت المتابعة', f_review: 'اطلب تقييم جوجل', f_call: 'اتصال متابعة', f_mark: 'تمّت',
  d_new: 'شغل جديد', d_cust: 'بيانات العميل', d_car: 'العربية', d_work: 'الشغل المطلوب', d_money: 'الحساب', d_status: 'الحالة',
  name: 'الاسم', phone: 'الموبايل', city: 'المدينة', source: 'جاي منين', make: 'الماركة', model: 'الموديل', year: 'السنة', color: 'اللون', plate: 'رقم اللوحة',
  services: 'الخدمات', branch: 'الفرع', date: 'الميعاد', time: 'الساعة', tech: 'الفني المسؤول', quote: 'السعر المتفق عليه', paid: 'المدفوع', left: 'الباقي', notes: 'ملاحظات',
  save: 'حفظ', saved: 'تم الحفظ', print: 'طباعة كارت الشغل', close: 'إغلاق', wa: 'واتساب', call: 'اتصال',
  w_quote: 'إرسال السعر', w_confirm: 'تأكيد الميعاد', w_ready: 'العربية جاهزة', w_review: 'طلب تقييم', w_ship: 'تأكيد الشحن',
  egp: 'ج.م', created: 'تاريخ الطلب', fromSite: 'من الموقع', jobCard: 'كارت شغل', sign: 'توقيع العميل عند الاستلام', resetQ: 'إرجاع البيانات التجريبية الأصلية؟',
  demo: 'بيانات تجريبية للعرض فقط'
 },
 en: {
  bSub: 'Dashboard', site: 'Open website ↗', reset: 'Reset demo data', search: 'Search name, phone or car', newJob: '+ New job',
  v_dash: 'Today', v_jobs: 'Jobs', v_cust: 'Customers', v_orders: 'Shipments', v_follow: 'Follow-ups',
  s_dash: 'A quick look at the workshop and orders', s_jobs: 'Every car from first request to handover', s_cust: 'Every customer, their cars and total spend', s_orders: 'Shop orders shipped to every governorate', s_follow: 'After-delivery calls and review requests',
  k_new: 'New requests', k_work: 'In workshop', k_ready: 'Ready for pickup', k_ship: 'Open shipments', k_cash: 'Collected this month',
  upcoming: 'Upcoming appointments', needReply: 'New requests to answer', bySource: 'Where customers come from', bySvc: 'Most requested services', none: 'Nothing here right now.',
  st_new: 'New', st_quoted: 'Quoted', st_booked: 'Booked', st_workshop: 'In workshop', st_ready: 'Ready', st_delivered: 'Delivered', st_lost: 'Lost',
  os_new: 'New', os_confirmed: 'Confirmed', os_shipped: 'Shipped', os_delivered: 'Delivered', os_returned: 'Returned',
  src_tiktok: 'TikTok', src_facebook: 'Facebook', src_instagram: 'Instagram', src_google: 'Google', src_website: 'Website', src_referral: 'Referral', src_walkin: 'Walk-in',
  allBr: 'All branches', showLost: 'Show lost', next: 'Next step', today: 'Today', tomorrow: 'Tomorrow',
  c_name: 'Customer', c_phone: 'Mobile', c_city: 'City', c_cars: 'Cars', c_jobs: 'Jobs', c_paid: 'Total paid', c_last: 'Last visit', c_src: 'Source',
  o_no: 'No.', o_items: 'Products', o_gov: 'Governorate', o_amount: 'Amount', o_status: 'Status', o_courier: 'Courier', o_date: 'Date',
  f_due: 'Follow-up date', f_overdue: 'Overdue', f_soon: 'Due soon', f_done: 'Followed up', f_review: 'Ask for a Google review', f_call: 'Follow-up call', f_mark: 'Done',
  d_new: 'New job', d_cust: 'Customer', d_car: 'Car', d_work: 'Work needed', d_money: 'Payment', d_status: 'Status',
  name: 'Name', phone: 'Mobile', city: 'City', source: 'Source', make: 'Make', model: 'Model', year: 'Year', color: 'Colour', plate: 'Plate no.',
  services: 'Services', branch: 'Branch', date: 'Date', time: 'Time', tech: 'Technician', quote: 'Agreed price', paid: 'Paid', left: 'Remaining', notes: 'Notes',
  save: 'Save', saved: 'Saved', print: 'Print job card', close: 'Close', wa: 'WhatsApp', call: 'Call',
  w_quote: 'Send price', w_confirm: 'Confirm time', w_ready: 'Car is ready', w_review: 'Ask for review', w_ship: 'Confirm shipping',
  egp: 'EGP', created: 'Requested', fromSite: 'From website', jobCard: 'Job card', sign: 'Customer signature on pickup', resetQ: 'Restore the original demo data?',
  demo: 'Demo data for presentation only'
 }
};
const FLOW = ['new', 'quoted', 'booked', 'workshop', 'ready', 'delivered'];
const OFLOW = ['new', 'confirmed', 'shipped', 'delivered', 'returned'];
const SRC = ['tiktok', 'facebook', 'instagram', 'google', 'website', 'referral', 'walkin'];
const VIEWS = ['dash', 'jobs', 'cust', 'orders', 'follow'];
const ICON = { dash: '◧', jobs: '▤', cust: '◉', orders: '⇪', follow: '↻' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('ht_crm_lang') || 'ar';
if (!T[lang]) lang = 'ar';
let view = (location.hash.slice(1) || 'dash'), brF = '', showLost = false, q = '', openId = null;
if (!VIEWS.includes(view)) view = 'dash';
const t = k => T[lang][k] ?? k;
const nm = o => o ? (lang === 'ar' ? o.ar : o.en) : '';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const money = n => (+n || 0).toLocaleString('en-US') + ' ' + t('egp');
const svc = id => HT.services.find(s => s.id === id);
const br = id => HT.branches.find(b => b.id === id);
const prod = id => HT.products.find(p => p.id === id);
const car = j => [j.make, j.model, j.year].filter(Boolean).join(' ');
const fmtD = d => { if (!d) return '—'; if (d === DB.off(0)) return t('today'); if (d === DB.off(1)) return t('tomorrow'); return new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
const waUrl = (ph, msg) => 'https://wa.me/' + (ph.startsWith('0') ? '2' + ph : ph) + '?text=' + encodeURIComponent(msg);
const toast = m => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, 1800); };
const match = j => !q || [j.name, j.phone, j.city, j.make, j.model, j.id].join(' ').toLowerCase().includes(q.toLowerCase());
const fupDate = j => j.delivered ? DB.iso(new Date(j.delivered + 'T12:00').getTime() + 7 * 864e5) : '';

function msgs(j) {
 const c = car(j), b = nm(br(j.branch)), s = j.services.map(x => nm(svc(x))).join(lang === 'ar' ? '، ' : ', ');
 return lang === 'ar' ? {
  quote: `أهلاً ${j.name}، معاك حتيتة لرفاهية السيارات. بخصوص ${s} لعربيتك ${c}: التكلفة ${money(j.quote)}. تحب نحجزلك ميعاد؟`,
  confirm: `أهلاً ${j.name}، ميعادك ${fmtD(j.date)}${j.time ? ' الساعة ' + j.time : ''} في ${b} لعربيتك ${c}. مستنيينك.`,
  ready: `أهلاً ${j.name}، عربيتك ${c} جاهزة للتسليم في ${b}. نورتنا.`,
  review: `أهلاً ${j.name}، نتمنى تكون مبسوط بعربيتك ${c}. لو عجبك الشغل يا ريت تكتب رأيك على جوجل، ده بيفرق معانا جدًا: ${HT.links.map}`
 } : {
  quote: `Hello ${j.name}, this is Hetita Car Luxury. For ${s} on your ${c}: the cost is ${money(j.quote)}. Shall we book you a time?`,
  confirm: `Hello ${j.name}, your appointment is ${fmtD(j.date)}${j.time ? ' at ' + j.time : ''} at our ${b} for your ${c}. See you then.`,
  ready: `Hello ${j.name}, your ${c} is ready for pickup at our ${b}.`,
  review: `Hello ${j.name}, we hope you love your ${c}. If you liked our work, a Google review would mean a lot: ${HT.links.map}`
 };
}

function shell() {
 document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = (lang === 'ar' ? 'حتيتة | ' : 'Hetita | ') + t('bSub');
 $('#bName').textContent = lang === 'ar' ? 'حتيتة' : 'Hetita'; $('#bSub').textContent = t('bSub');
 $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
 $('#siteLink').textContent = t('site'); $('#siteLink').href = 'index.html?lang=' + lang;
 $('#reset').textContent = t('reset');
 $('#q').placeholder = t('search'); $('#newJob').textContent = t('newJob');
 const jobs = DB.jobs(), orders = DB.orders();
 const badge = { jobs: jobs.filter(j => j.status === 'new').length, orders: orders.filter(o => o.status === 'new').length, follow: jobs.filter(j => j.status === 'delivered' && !j.followed && fupDate(j) <= DB.off(0)).length };
 $('#nav').innerHTML = VIEWS.map(v => `<a href="#${v}" class="${v === view ? 'on' : ''}"><i>${ICON[v]}</i>${t('v_' + v)}${badge[v] ? `<b>${badge[v]}</b>` : ''}</a>`).join('');
 $('#vTitle').textContent = t('v_' + view); $('#vSub').textContent = t('s_' + view);
}

function render() { shell(); ({ dash, jobs, cust, orders, follow })[view](); }

function kpi(k, v, cls = '') { return `<div class="kpi ${cls}"><span>${t(k)}</span><b>${v}</b></div>`; }
function bars(list) { const mx = Math.max(1, ...list.map(x => x[1])); return `<ul class="bars">${list.map(([l, n]) => `<li><span>${l}</span><div><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></li>`).join('')}</ul>`; }
function dash() {
 const J = DB.jobs(), O = DB.orders(), m = DB.off(0).slice(0, 7);
 const cash = J.filter(j => (j.date || '').startsWith(m)).reduce((a, j) => a + (+j.paid || 0), 0) + O.filter(o => o.status === 'delivered' && o.created.startsWith(m)).reduce((a, o) => a + (+o.amount || 0), 0);
 const up = J.filter(j => ['booked', 'workshop', 'ready'].includes(j.status) && j.date >= DB.off(0)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 6);
 const nw = J.filter(j => j.status === 'new');
 const src = SRC.map(s => [t('src_' + s), J.filter(j => j.source === s).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
 const sv = HT.services.map(s => [nm(s), J.filter(j => j.services.includes(s.id)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
 $('#view').innerHTML = `<div class="kpis">${kpi('k_new', J.filter(j => j.status === 'new').length, 'hot')}${kpi('k_work', J.filter(j => j.status === 'workshop').length)}${kpi('k_ready', J.filter(j => j.status === 'ready').length)}${kpi('k_ship', O.filter(o => ['new', 'confirmed', 'shipped'].includes(o.status)).length)}${kpi('k_cash', money(cash), 'wide')}</div>
 <div class="grid2">
  <div class="panel"><h2>${t('needReply')}</h2>${nw.length ? nw.map(j => row(j, true)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('upcoming')}</h2>${up.length ? up.map(j => row(j)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('bySource')}</h2>${bars(src)}</div>
  <div class="panel"><h2>${t('bySvc')}</h2>${bars(sv)}</div>
 </div><p class="demo">${t('demo')}</p>`;
}
function row(j, reply) {
 return `<button type="button" class="row" data-open="${j.id}"><span class="av">${esc(j.name.trim()[0])}</span><span class="rt"><b>${esc(j.name)}</b><small>${esc(car(j))} · ${esc(j.city)}</small></span><span class="rs">${reply ? `<em class="pill st-new">${j.source === 'website' ? t('fromSite') : t('src_' + j.source)}</em>` : `<em class="pill st-${j.status}">${t('st_' + j.status)}</em>`}<small>${fmtD(j.date)} ${j.time || ''}</small></span></button>`;
}

function card(j) {
 const left = (+j.quote || 0) - (+j.paid || 0), i = FLOW.indexOf(j.status);
 return `<article class="card" data-open="${j.id}" draggable="true" data-id="${j.id}">
  <div class="ct"><b>${esc(j.name)}</b><small>${j.id}</small></div>
  <p class="car">${esc(car(j))}${j.color ? ' · ' + esc(j.color) : ''}</p>
  <div class="tags">${j.services.map(s => `<span>${nm(svc(s))}</span>`).join('')}</div>
  <div class="cm"><span>📍 ${nm(br(j.branch))}</span><span>${fmtD(j.date)} ${j.time || ''}</span></div>
  ${j.quote ? `<div class="cm money"><span>${money(j.quote)}</span>${left > 0 ? `<span class="due">${t('left')}: ${money(left)}</span>` : '<span class="ok">✓</span>'}</div>` : ''}
  ${i > -1 && i < FLOW.length - 1 ? `<button type="button" class="adv" data-adv="${j.id}">${t('st_' + FLOW[i + 1])} ${lang === 'ar' ? '←' : '→'}</button>` : ''}
 </article>`;
}
function jobs() {
 const J = DB.jobs().filter(j => (!brF || j.branch === brF) && match(j));
 const cols = showLost ? [...FLOW, 'lost'] : FLOW;
 $('#view').innerHTML = `<div class="filters"><select id="brF"><option value="">${t('allBr')}</option>${HT.branches.map(b => `<option value="${b.id}" ${brF === b.id ? 'selected' : ''}>${nm(b)}</option>`).join('')}</select><label class="tg"><input type="checkbox" id="lostT" ${showLost ? 'checked' : ''}> ${t('showLost')}</label></div>
 <div class="board">${cols.map(s => { const L = J.filter(j => j.status === s); return `<section class="col" data-col="${s}"><header><em class="dot st-${s}"></em>${t('st_' + s)}<b>${L.length}</b></header><div class="cards">${L.map(card).join('')}</div></section>`; }).join('')}</div>`;
 $('#brF').onchange = e => { brF = e.target.value; jobs(); };
 $('#lostT').onchange = e => { showLost = e.target.checked; jobs(); };
 // drag & drop between columns
 $$('.card').forEach(c => c.addEventListener('dragstart', e => e.dataTransfer.setData('text', c.dataset.id)));
 $$('.col').forEach(c => { c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('over'); }); c.addEventListener('dragleave', () => c.classList.remove('over')); c.addEventListener('drop', e => { e.preventDefault(); c.classList.remove('over'); setStatus(e.dataTransfer.getData('text'), c.dataset.col); }); });
}
function setStatus(id, st) {
 const A = DB.jobs(), j = A.find(x => x.id === id); if (!j || j.status === st) return;
 j.status = st; if (st === 'delivered' && !j.delivered) j.delivered = DB.off(0);
 DB.saveJobs(A); toast(t('st_' + st)); render();
}

function cust() {
 const map = {};
 DB.jobs().forEach(j => { const k = j.phone; const c = map[k] ||= { name: j.name, phone: j.phone, city: j.city, cars: new Set(), n: 0, paid: 0, last: '', src: j.source }; c.cars.add(j.make + ' ' + j.model); c.n++; c.paid += +j.paid || 0; if ((j.date || '') > c.last) c.last = j.date; });
 const L = Object.values(map).filter(c => !q || [c.name, c.phone, c.city, ...c.cars].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.paid - a.paid);
 $('#view').innerHTML = `<div class="panel tbl"><table><thead><tr><th>${t('c_name')}</th><th>${t('c_phone')}</th><th>${t('c_city')}</th><th>${t('c_cars')}</th><th>${t('c_jobs')}</th><th>${t('c_paid')}</th><th>${t('c_last')}</th><th>${t('c_src')}</th><th></th></tr></thead><tbody>${L.map(c => `<tr><td><b>${esc(c.name)}</b></td><td dir="ltr">${c.phone}</td><td>${esc(c.city)}</td><td>${[...c.cars].map(esc).join('، ')}</td><td>${c.n}</td><td>${money(c.paid)}</td><td>${fmtD(c.last)}</td><td>${t('src_' + c.src)}</td><td class="act"><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(c.phone, '')}">${t('wa')}</a><a class="ib" href="tel:${c.phone}">${t('call')}</a></td></tr>`).join('')}</tbody></table></div>`;
}

function orders() {
 const L = DB.orders().filter(o => !q || [o.name, o.phone, o.gov, o.id].join(' ').toLowerCase().includes(q.toLowerCase()));
 $('#view').innerHTML = `<div class="panel tbl"><table><thead><tr><th>${t('o_no')}</th><th>${t('o_date')}</th><th>${t('c_name')}</th><th>${t('o_items')}</th><th>${t('o_gov')}</th><th>${t('o_amount')}</th><th>${t('o_courier')}</th><th>${t('o_status')}</th><th></th></tr></thead><tbody>${L.map(o => `<tr><td>${o.id}</td><td>${fmtD(o.created)}</td><td><b>${esc(o.name)}</b><small dir="ltr">${o.phone}</small></td><td>${o.items.map(([p, n]) => esc(nm(prod(p))) + ' × ' + n).join('<br>')}${o.notes ? `<small>${esc(o.notes)}</small>` : ''}</td><td>${esc(o.gov)}<small>${esc(o.address)}</small></td><td><input class="mini" data-oamt="${o.id}" value="${o.amount || ''}" inputmode="numeric" dir="ltr"></td><td><input class="mini" data-ocour="${o.id}" value="${esc(o.courier)}"></td><td><select class="mini st-${o.status}" data-ost="${o.id}">${OFLOW.map(s => `<option value="${s}" ${s === o.status ? 'selected' : ''}>${t('os_' + s)}</option>`).join('')}</select></td><td class="act"><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(o.phone, lang === 'ar' ? `أهلاً ${o.name}، طلبك (${o.items.map(([p, n]) => nm(prod(p)) + ' × ' + n).join('، ')}) اتأكد وهيتشحن على ${o.gov}. شكرًا لاختيارك حتيتة.` : `Hello ${o.name}, your order is confirmed and will ship to ${o.gov}. Thank you for choosing Hetita.`)}">${t('w_ship')}</a></td></tr>`).join('')}</tbody></table></div>`;
 const up = (id, f) => { const A = DB.orders(), o = A.find(x => x.id === id); f(o); DB.saveOrders(A); toast(t('saved')); };
 $$('[data-ost]').forEach(s => s.onchange = () => { up(s.dataset.ost, o => o.status = s.value); s.className = 'mini st-' + s.value; shell(); });
 $$('[data-oamt]').forEach(s => s.onchange = () => up(s.dataset.oamt, o => o.amount = +s.value.replace(/\D/g, '') || 0));
 $$('[data-ocour]').forEach(s => s.onchange = () => up(s.dataset.ocour, o => o.courier = s.value));
}

function follow() {
 const L = DB.jobs().filter(j => j.status === 'delivered' && match(j)).sort((a, b) => fupDate(a).localeCompare(fupDate(b)));
 $('#view').innerHTML = `<div class="flist">${L.length ? L.map(j => { const d = fupDate(j), late = !j.followed && d < DB.off(0), soon = !j.followed && d >= DB.off(0) && d <= DB.off(3); const m = msgs(j); return `<div class="fu ${j.followed ? 'done' : ''}"><div class="fl"><b>${esc(j.name)}</b><small>${esc(car(j))} · ${j.services.map(s => nm(svc(s))).join('، ')}</small></div><div class="fd"><span>${t('f_due')}</span><b>${fmtD(d)}</b>${j.followed ? `<em class="pill st-delivered">${t('f_done')}</em>` : late ? `<em class="pill st-lost">${t('f_overdue')}</em>` : soon ? `<em class="pill st-quoted">${t('f_soon')}</em>` : ''}</div><div class="act"><a class="ib" href="tel:${j.phone}">${t('f_call')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.review)}">${t('f_review')}</a>${j.followed ? '' : `<button type="button" class="ib gold" data-fdone="${j.id}">${t('f_mark')} ✓</button>`}</div></div>`; }).join('') : `<p class="empty">${t('none')}</p>`}</div>`;
 $$('[data-fdone]').forEach(b => b.onclick = () => { const A = DB.jobs(); A.find(x => x.id === b.dataset.fdone).followed = DB.off(0); DB.saveJobs(A); render(); });
}

/* job drawer */
function openJob(id) {
 const isNew = !id; openId = id;
 const j = isNew ? { id: '', name: '', phone: '', city: lang === 'ar' ? 'الفيوم' : 'Fayoum', source: 'walkin', make: '', model: '', year: '', color: '', plate: '', services: [], branch: 'nk', date: DB.off(0), time: '', tech: '', quote: 0, paid: 0, notes: '', status: 'new' } : DB.jobs().find(x => x.id === id);
 const m = msgs(j), i = FLOW.indexOf(j.status), left = (+j.quote || 0) - (+j.paid || 0);
 const inp = (k, type = 'text', extra = '') => `<label><span>${t(k)}</span><input name="${k}" type="${type}" value="${esc(j[k] ?? '')}" ${extra}></label>`;
 $('#drawer').innerHTML = `<form id="jf">
 <header class="dh"><div><small>${isNew ? '' : j.id + ' · ' + t('created') + ' ' + fmtD(j.created)}</small><h2>${isNew ? t('d_new') : esc(j.name)}</h2>${isNew ? '' : `<p>${esc(car(j))}</p>`}</div><button type="button" class="x" data-close aria-label="${t('close')}">×</button></header>
 ${isNew ? '' : `<div class="steps">${FLOW.map((s, k) => `<button type="button" data-st="${s}" class="${k <= i ? 'done' : ''} ${s === j.status ? 'cur' : ''}"><i></i><span>${t('st_' + s)}</span></button>`).join('')}</div>
 <div class="qa"><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.quote)}">${t('w_quote')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.confirm)}">${t('w_confirm')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.ready)}">${t('w_ready')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.review)}">${t('w_review')}</a><a class="ib" href="tel:${j.phone}">${t('call')}</a></div>`}
 <fieldset><legend>${t('d_cust')}</legend><div class="g2">${inp('name', 'text', 'required')}${inp('phone', 'tel', 'required dir="ltr"')}${inp('city')}<label><span>${t('source')}</span><select name="source">${SRC.map(s => `<option value="${s}" ${s === j.source ? 'selected' : ''}>${t('src_' + s)}</option>`).join('')}</select></label></div></fieldset>
 <fieldset><legend>${t('d_car')}</legend><div class="g3">${inp('make', 'text', 'list="mk"')}${inp('model')}${inp('year', 'text', 'inputmode="numeric" dir="ltr"')}${inp('color')}${inp('plate')}</div><datalist id="mk">${HT.cars.map(c => `<option value="${c.split(' ')[0]}">`).join('')}</datalist></fieldset>
 <fieldset><legend>${t('d_work')}</legend><div class="chips">${HT.services.map(s => `<label class="chip"><input type="checkbox" name="sv" value="${s.id}" ${j.services.includes(s.id) ? 'checked' : ''}><span>${nm(s)}</span></label>`).join('')}</div>
 <div class="g3"><label><span>${t('branch')}</span><select name="branch">${HT.branches.map(b => `<option value="${b.id}" ${b.id === j.branch ? 'selected' : ''}>${nm(b)}</option>`).join('')}</select></label>${inp('date', 'date')}${inp('time', 'time')}${inp('tech')}</div></fieldset>
 <fieldset><legend>${t('d_money')}</legend><div class="g3">${inp('quote', 'text', 'inputmode="numeric" dir="ltr"')}${inp('paid', 'text', 'inputmode="numeric" dir="ltr"')}<label><span>${t('left')}</span><output id="left" class="${left > 0 ? 'due' : ''}">${money(left)}</output></label></div></fieldset>
 <label class="full"><span>${t('notes')}</span><textarea name="notes" rows="3">${esc(j.notes)}</textarea></label>
 <footer class="df"><button type="submit" class="b gold">${t('save')}</button>${isNew ? '' : `<button type="button" class="b" id="prt">${t('print')}</button>`}<button type="button" class="b ghost" data-close>${t('close')}</button></footer>
 </form>`;
 $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').hidden = false;
 const f = $('#jf');
 f.oninput = () => { const l = (+f.quote.value.replace(/\D/g, '') || 0) - (+f.paid.value.replace(/\D/g, '') || 0); $('#left').textContent = money(l); $('#left').className = l > 0 ? 'due' : ''; };
 f.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f)); d.services = $$('[name=sv]:checked', f).map(x => x.value); delete d.sv;
  d.quote = +String(d.quote).replace(/\D/g, '') || 0; d.paid = +String(d.paid).replace(/\D/g, '') || 0; d.phone = d.phone.replace(/\D/g, '');
  if (!d.name.trim() || d.phone.length < 8) { f.name.classList.toggle('bad', !d.name.trim()); f.phone.classList.toggle('bad', d.phone.length < 8); return; }
  if (isNew) { const n = DB.addJob(d); openId = n.id; } else { const A = DB.jobs(); Object.assign(A.find(x => x.id === id), d); DB.saveJobs(A); }
  toast(t('saved')); closeD(); render();
 };
 $$('[data-st]', f).forEach(b => b.onclick = () => { setStatus(id, b.dataset.st); openJob(id); });
 const p = $('#prt'); if (p) p.onclick = () => printCard(DB.jobs().find(x => x.id === id));
}
function closeD() { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true; openId = null; }
function printCard(j) {
 $('#print').innerHTML = `<div class="pc"><header><img src="media/logo.svg" width="56" height="56" alt=""><div><h1>${lang === 'ar' ? 'حتيتة لرفاهية السيارات' : 'Hetita Car Luxury'}</h1><p>${t('jobCard')} ${j.id} · ${nm(br(j.branch))}</p></div></header>
 <table><tr><th>${t('name')}</th><td>${esc(j.name)}</td><th>${t('phone')}</th><td dir="ltr">${j.phone}</td></tr><tr><th>${t('make')}</th><td>${esc(car(j))}</td><th>${t('color')}</th><td>${esc(j.color)} ${esc(j.plate || '')}</td></tr><tr><th>${t('date')}</th><td>${fmtD(j.date)} ${j.time || ''}</td><th>${t('tech')}</th><td>${esc(j.tech)}</td></tr></table>
 <h2>${t('services')}</h2><ul>${j.services.map(s => `<li>☐ ${nm(svc(s))}</li>`).join('')}</ul>
 <table><tr><th>${t('quote')}</th><td>${money(j.quote)}</td><th>${t('paid')}</th><td>${money(j.paid)}</td><th>${t('left')}</th><td>${money(j.quote - j.paid)}</td></tr></table>
 <h2>${t('notes')}</h2><p class="nt">${esc(j.notes) || '&nbsp;'}</p><p class="sg">${t('sign')}: ________________________</p></div>`;
 window.print();
}

document.addEventListener('click', e => {
 const a = e.target.closest('[data-adv]');
 if (a) { e.stopPropagation(); const j = DB.jobs().find(x => x.id === a.dataset.adv); setStatus(j.id, FLOW[FLOW.indexOf(j.status) + 1]); return; }
 const o = e.target.closest('[data-open]'); if (o && !e.target.closest('a')) { openJob(o.dataset.open); return; }
 if (e.target.closest('[data-close]') || e.target.id === 'scrim') closeD();
 if (e.target.closest('#nav a')) $('#side').classList.remove('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });
addEventListener('hashchange', () => { view = location.hash.slice(1) || 'dash'; if (!VIEWS.includes(view)) view = 'dash'; render(); });
addEventListener('storage', () => render());
$('#newJob').onclick = () => openJob(null);
$('#q').oninput = e => { q = e.target.value.trim(); if (view === 'dash') { view = 'jobs'; location.hash = 'jobs'; } else render(); };
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('ht_crm_lang', lang); render(); if (openId) openJob(openId); };
$('#reset').onclick = () => { if (confirm(t('resetQ'))) { DB.reset(); render(); } };
$('#menu').onclick = () => $('#side').classList.toggle('open');
render();
})();
