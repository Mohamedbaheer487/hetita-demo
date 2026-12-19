/* Shared demo store (browser localStorage). Website requests land in the CRM instantly. */
const DB = (() => {
 const K = 'ht1_', day = 864e5;
 const iso = d => new Date(d).toISOString().slice(0, 10);
 const off = n => iso(Date.now() + n * day);
 const uid = p => p + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5);
 const get = k => { try { return JSON.parse(localStorage.getItem(K + k)) || []; } catch (e) { return []; } };
 const put = (k, v) => localStorage.setItem(K + k, JSON.stringify(v));
 // seed: [name, phone, city, make, model, year, color, services, branch, dayOffset, time, status, quote, paid, source, tech, note]
 const S = [
  ['أحمد سمير', '01001234561', 'الفيوم', 'Kia', 'Sportage', 2025, 'أسود', ['ppf', 'piano'], 'nk', 0, '11:00', 'workshop', 95000, 50000, 'tiktok', 'م. حسن', 'حماية كاملة لامع + بيانو بلاك للواجهة'],
  ['محمود عبد الرحمن', '01112345672', 'أسوان', 'Hyundai', 'Tucson', 2024, 'أبيض', ['ppf', 'mats', 'dashcam'], 'nk', -1, '13:00', 'ready', 88000, 88000, 'tiktok', 'م. كريم', 'جاي من أسوان على ونش. يستلم بكرة الصبح'],
  ['د. مصطفى علي', '01223456783', 'القاهرة', 'Mercedes-Benz', 'C180', 2023, 'رمادي', ['ppf'], 'nk', -6, '10:00', 'delivered', 120000, 120000, 'facebook', 'م. حسن', 'عايز فيديو التسليم على الصفحة'],
  ['إسلام فتحي', '01034567894', 'الفيوم', 'Toyota', 'Fortuner', 2024, 'رمادي', ['piano', 'matte'], 'nk', 1, '12:00', 'booked', 105000, 30000, 'instagram', '', 'دفع عربون. مطفي كامل'],
  ['حاج نجاح عبد الله', '01145678905', 'كفر الشيخ', 'Kia', 'Sportage', 2025, 'رمادي', ['ppf', 'seats'], 'nk', -12, '11:00', 'delivered', 98000, 98000, 'tiktok', 'م. كريم', 'سجّل رأيه بعد الاستلام'],
  ['محمد وليد', '01556789016', 'البحيرة', 'Chery', 'Tiggo 7', 2025, 'أبيض', ['piano', 'ppf'], 'nk', 2, '14:00', 'quoted', 72000, 0, 'tiktok', '', 'بعتنا السعر على واتساب، مستني رده'],
  ['شريف قدري', '01067890127', 'الفيوم', 'Toyota', 'Corolla', 2022, 'أبيض', ['screens', 'dashcam'], 'dt', 0, '18:00', 'booked', 14500, 2000, 'walkin', '', ''],
  ['م. أحمد الخطيب', '01178901238', 'الشرقية', 'Kia', 'Sorento', 2024, 'أسود', ['ppf', 'ambient'], 'nk', 3, '11:00', 'new', 0, 0, 'website', '', 'طلب من الموقع: عايز يعرف السعر قبل ما يسافر'],
  ['كريم سامي', '01289012349', 'الفيوم', 'Mitsubishi', 'Eclipse Cross', 2021, 'أبيض', ['body', 'seats', 'trunk'], 'nk', -3, '10:00', 'workshop', 135000, 60000, 'referral', 'م. حسن', 'سمكرة ودهان + فرش + شنطة كهرباء'],
  ['أم يوسف', '01090123450', 'الفيوم', 'Hyundai', 'Elantra CN7', 2024, 'أحمر', ['massage', 'ambient'], 'dt', 0, '20:00', 'new', 0, 0, 'website', '', 'عايزة كراسي تبريد للسواق والراكب'],
  ['محمد غباشي', '01101234562', 'الفيوم', 'Skoda', 'Kodiaq', 2025, 'أسود', ['seats', 'piano', 'mats'], 'nk', -20, '12:00', 'delivered', 64000, 64000, 'google', 'م. كريم', ''],
  ['حسام عادل', '01512345673', 'بورسعيد', 'Range Rover', 'Velar', 2023, 'أبيض', ['ppf'], 'nk', 5, '10:00', 'quoted', 160000, 0, 'tiktok', '', 'تاني عربية لنفس العميل'],
  ['مينا فايق', '01023456784', 'الفيوم', 'Peugeot', '408', 2025, 'أبيض', ['matte'], 'nk', -30, '11:00', 'delivered', 78000, 78000, 'instagram', 'م. حسن', 'من لامع لمطفي'],
  ['يوسف عادل', '01134567895', 'بني سويف', 'Hyundai', 'i30', 2023, 'أزرق', ['led', 'dashcam'], 'dt', -2, '17:00', 'lost', 9000, 0, 'facebook', '', 'لقى سعر أرخص قريب منه']
 ];
 // orders: [name, phone, gov, address, items[[productId, qty]], dayOffset, status, amount, courier, note]
 const O = [
  ['علي حرحش', '01245678906', 'أسيوط', 'منفلوط، شارع الجمهورية', [['p-seat', 1]], 0, 'new', 1850, '', 'لون أسود في أحمر'],
  ['هبة محمود', '01056789017', 'القاهرة', 'مدينة نصر، الحي العاشر', [['p-wash', 1], ['p-cover', 1]], -1, 'confirmed', 3200, '', ''],
  ['سامح عزت', '01167890128', 'الإسكندرية', 'سموحة', [['p-mats', 1]], -3, 'shipped', 2400, 'بوسطة', 'رقم الشحنة 88231'],
  ['عمرو جمال', '01278901239', 'خارج مصر', 'الرياض، السعودية', [['p-dash', 2]], -6, 'shipped', 5600, 'DHL', 'شحن دولي'],
  ['نادر صبحي', '01089012340', 'المنيا', 'ملوي', [['p-seat', 1], ['p-mats', 1]], -9, 'delivered', 4250, 'بوسطة', '']
 ];
 function seed() {
  if (localStorage.getItem(K + 'seeded')) return;
  const jobs = S.map((r, i) => ({ id: 'J' + (1040 + i), created: off(r[9] - 3), name: r[0], phone: r[1], city: r[2], make: r[3], model: r[4], year: r[5], color: r[6], services: r[7], branch: r[8], date: off(r[9]), time: r[10], status: r[11], quote: r[12], paid: r[13], source: r[14], tech: r[15], notes: r[16], delivered: r[11] === 'delivered' ? off(r[9] + 1) : '' }));
  const orders = O.map((r, i) => ({ id: 'S' + (520 + i), created: off(r[5]), name: r[0], phone: r[1], gov: r[2], address: r[3], items: r[4], status: r[6], amount: r[7], courier: r[8], notes: r[9] }));
  put('jobs', jobs); put('orders', orders); localStorage.setItem(K + 'seeded', '1');
 }
 seed();
 return {
  iso, off, uid,
  jobs: () => get('jobs'), orders: () => get('orders'),
  saveJobs: v => put('jobs', v), saveOrders: v => put('orders', v),
  addJob(j) { const a = get('jobs'); const n = Object.assign({ id: 'J' + (1040 + a.length + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: 'new', quote: 0, paid: 0, tech: '', notes: '', delivered: '' }, j); a.unshift(n); put('jobs', a); return n; },
  addOrder(o) { const a = get('orders'); const n = Object.assign({ id: 'S' + (520 + a.length + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: 'new', amount: 0, courier: '', notes: '' }, o); a.unshift(n); put('orders', a); return n; },
  reset() { Object.keys(localStorage).filter(k => k.startsWith(K)).forEach(k => localStorage.removeItem(k)); seed(); }
 };
})();
