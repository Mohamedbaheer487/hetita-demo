(() => {
const T = {
 ar: {
  brand: 'حتيتة', brandSub: 'لرفاهية السيارات', slogan: 'لأن رفاهية عربيتك مسؤوليتنا',
  navServices: 'الخدمات', navWorks: 'أعمالنا', navShop: 'المتجر', navReviews: 'آراء العملاء', navBranches: 'الفروع', navBook: 'احجز معاينة',
  heroKick: 'بيت حماية الوحوش · الفيوم',
  heroTitle: 'سيارتك تستحق <em>أعلى حماية</em> وأفخم تفاصيل.',
  heroSub: 'أفلام حماية، تحويل إلى مطفي، بيانو بلاك، فرش جلد، شاشات وداش كام. عملاء يأتون إلينا من أسوان والإسكندرية وخارج مصر، لأن النتيجة تستحق المشوار.',
  heroCta: 'احجز معاينة مجانية', heroCta2: 'شاهد أعمالنا',
  h1: 'تحويل إلى مطفي', h2: 'إضاءة داخلية', h3: 'حماية كاملة',
  svKick: 'خدماتنا', svTitle: 'كل ما تحتاجه سيارتك، <em>في مكان واحد.</em>', svSub: 'اختر الخدمة وشاهد فيديو حقيقيًا من شغلنا عليها.',
  inc: 'تشمل', svBook: 'احجز هذه الخدمة', svAsk: 'اسأل على واتساب', svWatch: 'الفيديو كامل',
  wkKick: 'أعمالنا', wkTitle: 'قبل وبعد. <em>النتيجة تتكلم.</em>', fromTxt: 'جاءنا عملاء من:', watchFull: 'شاهد كامل',
  whyKick: 'لماذا حتيتة', whyTitle: 'ثقة تُبنى <em>بالتفاصيل.</em>',
  w1t: 'استوديو مغلق ونظيف', w1d: 'تركيب أفلام الحماية داخل استوديو مجهز بإضاءة كاملة، لنتيجة بلا أتربة ولا فقاعات.',
  w2t: 'فرعين في الفيوم', w2d: 'فرع وسط البلد للإكسسوارات، ومركز الدائري للحماية والتحويلات الكبيرة.',
  w3t: 'شحن لكل مصر وخارجها', w3d: 'إكسسوارات ومنتجات تصلك أينما كنت، داخل مصر وخارجها.',
  w4t: 'العميل يختار وإحنا ننفّذ', w4d: 'نسمع طلبك بالتفصيل، ونقترح عليك الأنسب لسيارتك، ونصوّر لك النتيجة عند التسليم.',
  shKick: 'متجر حتيتة', shTitle: 'إكسسوارات <em>تصلك بالشحن.</em>', shSub: 'اطلب من بيتك ونتواصل معك لتأكيد المقاس والسعر قبل الشحن.', shOrder: 'اطلب بالشحن',
  rvKick: 'آراء العملاء', rvTitle: 'من تقييمات <em>جوجل.</em>', rvCount: '47 مراجعة على جوجل',
  bkKick: 'احجز معاينة', bkTitle: 'قل لنا عن سيارتك، <em>ونحن نكمل.</em>', bkSub: 'المعاينة والاستشارة مجانًا. نرد عليك بالسعر والميعاد في نفس اليوم.',
  st1: 'اختر الخدمات وموعدًا يناسبك', st2: 'نتواصل معك بالسعر وتأكيد الميعاد', st3: 'تستلم سيارتك ومعها فيديو التسليم',
  fName: 'الاسم', fPhone: 'رقم الموبايل', fMake: 'ماركة السيارة', fModel: 'الموديل', fYear: 'سنة الصنع', fServices: 'الخدمات المطلوبة', svErr: 'اختر خدمة واحدة على الأقل.',
  fBranch: 'الفرع', fCity: 'المدينة', fDate: 'اليوم المفضل', fTime: 'الوقت', fNotes: 'ملاحظات', fNotesPh: 'مثال: عايز مطفي كامل + بيانو بلاك للواجهة',
  fSubmit: 'أرسل الطلب', fFine: 'بالضغط على إرسال نتواصل معك على رقمك. لا يوجد دفع أونلاين.',
  okTitle: 'وصلنا طلبك.', okSub: 'هنكلمك قريبًا بالسعر وتأكيد الميعاد. تقدر كمان تبعت الطلب على واتساب علشان يوصل أسرع.', okWa: 'أرسل على واتساب', okAgain: 'طلب جديد', refTxt: 'رقم الطلب',
  brKick: 'الفروع', brTitle: 'تعالى <em>زورنا.</em>', brMap: 'الاتجاهات على الخريطة', brHours: 'مفتوح حتى 1 صباحًا (حسب خرائط جوجل)', brCall: 'اتصل',
  odKick: 'طلب بالشحن', fGov: 'المحافظة', fQty: 'الكمية', fAddr: 'العنوان بالتفصيل', odNotesPh: 'اللون، موديل السيارة...', odSend: 'أرسل الطلب', odOk: 'وصلنا طلبك. هنكلمك لتأكيد التفاصيل والسعر قبل الشحن.',
  anyTime: 'أي وقت', other: 'من خارج الفيوم',
  demoNote: 'نموذج تجريبي مقدم من Nova Digital Foundry. الفيديوهات والصور من حسابات حتيتة الرسمية على تيك توك وإنستجرام، والتقييمات من جوجل.',
  waMsg: 'السلام عليكم، طلب جديد من الموقع'
 },
 en: {
  brand: 'Hetita', brandSub: 'Car Luxury', slogan: 'Your car\'s luxury is our responsibility',
  navServices: 'Services', navWorks: 'Our work', navShop: 'Shop', navReviews: 'Reviews', navBranches: 'Branches', navBook: 'Book a visit',
  heroKick: 'The house of beast protection · Fayoum',
  heroTitle: 'Your car deserves <em>top protection</em> and the finest details.',
  heroSub: 'Paint protection film, matte conversions, piano black, leather seats, screens and dash cams. Drivers come to us from Aswan, Alexandria and abroad, because the result is worth the trip.',
  heroCta: 'Book a free inspection', heroCta2: 'See our work',
  h1: 'Matte conversion', h2: 'Ambient light', h3: 'Full protection',
  svKick: 'Services', svTitle: 'Everything your car needs, <em>in one place.</em>', svSub: 'Pick a service and watch a real video of our work on it.',
  inc: 'Includes', svBook: 'Book this service', svAsk: 'Ask on WhatsApp', svWatch: 'Full video',
  wkKick: 'Our work', wkTitle: 'Before and after. <em>The result speaks.</em>', fromTxt: 'Drivers came to us from:', watchFull: 'Watch full',
  whyKick: 'Why Hetita', whyTitle: 'Trust built <em>on details.</em>',
  w1t: 'A closed, clean studio', w1d: 'Protection film is fitted in a fully lit studio, for a finish with no dust and no bubbles.',
  w2t: 'Two branches in Fayoum', w2d: 'Downtown for accessories, and the Ring Road studio for protection and big makeovers.',
  w3t: 'Shipping across Egypt and abroad', w3d: 'Accessories and products delivered wherever you are.',
  w4t: 'You choose, we deliver', w4d: 'We listen to every detail, suggest what suits your car, and film the result at handover.',
  shKick: 'Hetita shop', shTitle: 'Accessories <em>shipped to you.</em>', shSub: 'Order from home. We call you to confirm the fit and price before shipping.', shOrder: 'Order with shipping',
  rvKick: 'Reviews', rvTitle: 'From <em>Google</em> reviews.', rvCount: '47 reviews on Google',
  bkKick: 'Book a visit', bkTitle: 'Tell us about your car, <em>we take it from there.</em>', bkSub: 'Inspection and advice are free. We reply with a price and a time the same day.',
  st1: 'Pick the services and a time that suits you', st2: 'We call you with the price and confirm', st3: 'Collect your car with a handover video',
  fName: 'Name', fPhone: 'Mobile number', fMake: 'Car make', fModel: 'Model', fYear: 'Year', fServices: 'Services you want', svErr: 'Pick at least one service.',
  fBranch: 'Branch', fCity: 'City', fDate: 'Preferred day', fTime: 'Time', fNotes: 'Notes', fNotesPh: 'e.g. full matte + piano black front',
  fSubmit: 'Send request', fFine: 'We will contact you on your number. No online payment.',
  okTitle: 'Request received.', okSub: 'We will call you soon with the price and to confirm the time. You can also send it on WhatsApp for a faster reply.', okWa: 'Send on WhatsApp', okAgain: 'New request', refTxt: 'Request no.',
  brKick: 'Branches', brTitle: 'Come <em>visit us.</em>', brMap: 'Directions on the map', brHours: 'Open until 1 AM (per Google Maps)', brCall: 'Call',
  odKick: 'Order with shipping', fGov: 'Governorate', fQty: 'Quantity', fAddr: 'Full address', odNotesPh: 'Colour, car model...', odSend: 'Send order', odOk: 'Order received. We will call you to confirm details and price before shipping.',
  anyTime: 'Any time', other: 'Outside Fayoum',
  demoNote: 'A demo by Nova Digital Foundry. Videos and photos are from Hetita\'s official TikTok and Instagram accounts; reviews are from Google.',
  waMsg: 'Hello, a new request from the website'
 }
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
let lang = qs.get('lang') || localStorage.getItem('ht_lang') || 'ar';
if (!T[lang]) lang = 'ar';
const t = k => T[lang][k] ?? k;
const L = o => o[lang] ?? o.ar;
const nm = s => lang === 'ar' ? s.ar : s.en;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const src = x => x.tt ? 'https://www.tiktok.com/@saydhetita/video/' + x.tt : 'https://www.instagram.com/reel/' + x.ig + '/';
const wa = msg => 'https://wa.me/' + HT.wa + '?text=' + encodeURIComponent(msg);
let cur = HT.services[0].id;

/* lazy play videos only when on screen */
const io = new IntersectionObserver(es => es.forEach(e => {
 const v = e.target;
 if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '120px' });
const watch = root => $$('video', root).forEach(v => io.observe(v));

function render() {
 document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = lang === 'ar' ? 'حتيتة لرفاهية السيارات | الفيوم' : 'Hetita Car Luxury | Fayoum';
 $$('[data-t]').forEach(e => e.innerHTML = t(e.dataset.t));
 $$('[data-tph]').forEach(e => e.placeholder = t(e.dataset.tph));
 $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
 $('#stats').innerHTML = HT.stats.map(s => `<li><b dir="ltr">${s.v}</b><span>${nm(s)}</span></li>`).join('');
 const mq = HT.cars.map(c => `<span>${c}</span>`).join('<i>◆</i>');
 $('#mq').innerHTML = `<div>${mq}<i>◆</i></div><div>${mq}<i>◆</i></div>`;
 // services explorer
 $('#svList').innerHTML = HT.cats.map(c => `<div class="cat"><p>${nm(c)}</p>${HT.services.filter(s => s.cat === c.id).map(s => `<button type="button" data-sv="${s.id}" class="${s.id === cur ? 'on' : ''}"><img src="media/v/${s.v}.jpg" alt="" loading="lazy"><span>${nm(s)}</span></button>`).join('')}</div>`).join('');
 panel();
 // works
 $('#works-row').innerHTML = HT.works.map(w => `<figure class="work"><div class="vf"><video muted loop playsinline preload="none" poster="media/v/${w.v}.jpg" data-src="media/v/${w.v}.mp4"></video></div><figcaption><b>${lang === 'ar' ? w.ar : w.en}</b><span>${lang === 'ar' ? w.sAr : w.sEn}</span><a href="${src(w)}" target="_blank" rel="noopener">${t('watchFull')} ↗</a></figcaption></figure>`).join('');
 $('#cities').textContent = HT.cities[lang].join(' · ');
 $('#why').innerHTML = [1, 2, 3, 4].map(i => `<div class="why-c"><span class="n">0${i}</span><h3>${t('w' + i + 't')}</h3><p>${t('w' + i + 'd')}</p></div>`).join('');
 $('#shopGrid').innerHTML = HT.products.map(p => `<article class="prod"><div class="pi">${p.vid ? `<video muted loop playsinline preload="none" poster="${p.img}" data-src="media/v/${p.vid}.mp4"></video>` : `<img src="${p.img}" alt="" loading="lazy">`}</div><div class="pt"><h3>${nm(p)}</h3><p>${lang === 'ar' ? p.dAr : p.dEn}</p><button type="button" class="btn ghost sm" data-order="${p.id}">${t('shOrder')}</button></div></article>`).join('');
 $('#rvGrid').innerHTML = HT.reviews.map(r => `<blockquote class="rv"><span class="stars">★★★★★</span><p dir="rtl">${esc(r.t)}</p><cite>${esc(r.n)} · Google</cite></blockquote>`).join('');
 $('#brGrid').innerHTML = HT.branches.map(b => `<div class="br"><h3>${nm(b)}</h3><p>${lang === 'ar' ? b.aAr : b.aEn}</p><p class="mut">${t('brHours')}</p><div class="br-a"><a class="btn ghost sm" href="${HT.links.map}" target="_blank" rel="noopener">${t('brMap')}</a><a class="btn ghost sm" href="tel:${HT.phone}">${t('brCall')} <bdi dir="ltr">${HT.phoneShow}</bdi></a></div></div>`).join('');
 $('#soc').innerHTML = [['TikTok', HT.links.tiktok], ['Facebook', HT.links.fb], ['Instagram', HT.links.ig], [lang === 'ar' ? 'جروب العملاء' : 'Customer group', HT.links.fbGroup]].map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('');
 $('#callFoot').href = 'tel:' + HT.phone; $('#callFoot').innerHTML = `<bdi dir="ltr">${HT.phoneShow}</bdi>`;
 $('#fab').href = wa(t('waMsg')); $('#mwa').href = wa(t('waMsg')); $('#mcall').href = 'tel:' + HT.phone;
 $('#waLine').href = wa(t('waMsg')); $('#waLine').innerHTML = `WhatsApp · <bdi dir="ltr">${HT.phoneShow}</bdi>`;
 form();
 watch(document);
}

function panel() {
 const s = HT.services.find(x => x.id === cur);
 $('#svPanel').innerHTML = `<div class="sv-vid"><video muted loop playsinline autoplay preload="auto" poster="media/v/${s.v}.jpg" src="media/v/${s.v}.mp4"></video><a class="tag" href="${src(s)}" target="_blank" rel="noopener">${t('svWatch')} ↗</a></div>
 <div class="sv-txt"><p class="kick">${nm(HT.cats.find(c => c.id === s.cat))}</p><h3>${nm(s)}</h3><p class="lead">${lang === 'ar' ? s.dAr : s.dEn}</p>
 <p class="inc">${t('inc')}</p><ul>${(lang === 'ar' ? s.incAr : s.incEn).map(i => `<li>${i}</li>`).join('')}</ul>
 <div class="cta"><button type="button" class="btn gold" data-bookfor="${s.id}">${t('svBook')}</button><a class="btn ghost" target="_blank" rel="noopener" href="${wa((lang === 'ar' ? 'السلام عليكم، عايز أسأل عن: ' : 'Hello, I want to ask about: ') + nm(s))}">${t('svAsk')}</a></div></div>`;
 const v = $('#svPanel video'); v.play().catch(() => {});
}

/* booking form */
const picked = new Set();
function form() {
 $('#svChips').innerHTML = HT.services.map(s => `<button type="button" class="chip ${picked.has(s.id) ? 'on' : ''}" data-chip="${s.id}">${nm(s)}</button>`).join('');
 $('#makes').innerHTML = HT.cars.map(c => `<option value="${c}">`).join('');
 const bv = $('#brSel').value;
 $('#brSel').innerHTML = HT.branches.map(b => `<option value="${b.id}">${nm(b)}</option>`).join('');
 if (bv) $('#brSel').value = bv; else $('#brSel').value = 'nk';
 const tv = $('#timeSel').value;
 const times = ['', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
 $('#timeSel').innerHTML = times.map(x => `<option value="${x}">${x || t('anyTime')}</option>`).join('');
 $('#timeSel').value = tv || '';
 $('#cityIn').placeholder = lang === 'ar' ? 'الفيوم' : 'Fayoum';
 const d = $('#dateIn'); d.min = DB.off(0); if (!d.value) d.value = DB.off(1);
 $('#govSel').innerHTML = HT.govs.ar.map(g => `<option>${g}</option>`).join('');
}

document.addEventListener('click', e => {
 const b = e.target.closest('[data-sv]');
 if (b) { cur = b.dataset.sv; $$('[data-sv]').forEach(x => x.classList.toggle('on', x === b)); panel(); if (innerWidth < 900) { b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); setTimeout(() => $('#svPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); } return; }
 const c = e.target.closest('[data-chip]');
 if (c) { const id = c.dataset.chip; picked.has(id) ? picked.delete(id) : picked.add(id); c.classList.toggle('on'); $('#svErr').hidden = true; return; }
 const bf = e.target.closest('[data-bookfor]');
 if (bf) { picked.add(bf.dataset.bookfor); form(); $('#book').scrollIntoView({ behavior: 'smooth' }); return; }
 const o = e.target.closest('[data-order]');
 if (o) { openOrder(o.dataset.order); }
});
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('ht_lang', lang); render(); };

$('#bookForm').addEventListener('submit', e => {
 e.preventDefault();
 const f = e.target, fd = Object.fromEntries(new FormData(f));
 let bad = false;
 ['name', 'phone', 'make'].forEach(k => { const i = f.elements[k]; const ok = k === 'phone' ? /^0?1[0125]\d{8}$/.test(fd.phone.replace(/\D/g, '').replace(/^20/, '')) : fd[k].trim().length > 1; i.classList.toggle('bad', !ok); if (!ok) bad = true; });
 if (!picked.size) { $('#svErr').hidden = false; bad = true; }
 if (bad) return;
 const mk = fd.make.trim().split(' ');
 const job = DB.addJob({ name: fd.name.trim(), phone: fd.phone.replace(/\D/g, ''), city: fd.city.trim() || (lang === 'ar' ? 'الفيوم' : 'Fayoum'), make: mk[0], model: (fd.model || mk.slice(1).join(' ')).trim(), year: fd.year, color: '', services: [...picked], branch: fd.branch, date: fd.date, time: fd.time, source: 'website', notes: fd.notes.trim() });
 const sv = [...picked].map(id => nm(HT.services.find(s => s.id === id))).join('، ');
 const msg = `${t('waMsg')} (${job.id})\n${t('fName')}: ${job.name}\n${t('fMake')}: ${fd.make} ${fd.model} ${fd.year}\n${t('fServices')}: ${sv}\n${t('fBranch')}: ${nm(HT.branches.find(b => b.id === fd.branch))}\n${t('fDate')}: ${fd.date} ${fd.time}`;
 $('#okWa').href = wa(msg); $('#okRef').textContent = t('refTxt') + ': ' + job.id;
 f.hidden = true; $('#bookDone').hidden = false; $('#bookDone').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('#okAgain').onclick = () => { const f = $('#bookForm'); f.reset(); picked.clear(); form(); $('#brSel').value = 'nk'; f.hidden = false; $('#bookDone').hidden = true; };

/* shop order */
let prodId = null;
function openOrder(id) {
 prodId = id; const p = HT.products.find(x => x.id === id);
 $('#odTitle').textContent = nm(p); $('#odDone').hidden = true; $('#odSend').hidden = false;
 $('#orderForm').reset(); $('#orderDlg').showModal();
}
$('#odSend').onclick = () => {
 const f = $('#orderForm'), fd = Object.fromEntries(new FormData(f)); let bad = false;
 ['name', 'phone', 'address'].forEach(k => { const ok = k === 'phone' ? /^0?1[0125]\d{8}$/.test(fd.phone.replace(/\D/g, '').replace(/^20/, '')) || fd.gov === 'خارج مصر' && fd.phone.replace(/\D/g, '').length > 7 : fd[k].trim().length > 1; f.elements[k].classList.toggle('bad', !ok); if (!ok) bad = true; });
 if (bad) return;
 const o = DB.addOrder({ name: fd.name.trim(), phone: fd.phone.replace(/\D/g, ''), gov: fd.gov, address: fd.address.trim(), items: [[prodId, +fd.qty || 1]], notes: fd.notes.trim() });
 const p = HT.products.find(x => x.id === prodId);
 $('#odWa').href = wa(`${t('waMsg')} (${o.id})\n${nm(p)} × ${fd.qty}\n${fd.gov}، ${fd.address}`);
 $('#odSend').hidden = true; $('#odDone').hidden = false;
};

/* works arrows */
const row = $('#works-row');
const step = dir => row.scrollBy({ left: dir * (row.querySelector('.work')?.offsetWidth + 18 || 300), behavior: 'smooth' });
$('#wkNext').onclick = () => step(lang === 'ar' ? -1 : 1);
$('#wkPrev').onclick = () => step(lang === 'ar' ? 1 : -1);

/* header shade on scroll + reveal */
addEventListener('scroll', () => $('#top').classList.toggle('solid', scrollY > 40), { passive: true });
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
render();
$$('.head, .explorer, .why-c, .prod, .rv, .br, .book-wrap').forEach(x => { x.classList.add('rv-up'); rv.observe(x); });
})();
