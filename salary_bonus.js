(function () {
  var st = document.createElement('style');
  st.textContent = 'html[data-theme=winter] body::after,html[data-theme=newyear] body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9998;opacity:.55;background-image:radial-gradient(2px 2px at 20px 30px,#fff,transparent),radial-gradient(3px 3px at 110px 90px,#dbeafe,transparent),radial-gradient(1.5px 1.5px at 70px 160px,#fff,transparent);background-size:190px 210px;animation:snow 14s linear infinite}@keyframes snow{to{background-position:0 420px}}html[data-theme=newyear] body::before{content:"🎄 ✨ 🎁 ✨ ".repeat(1)"";position:fixed;top:0;left:0;right:0;height:5px;z-index:9999;background:repeating-linear-gradient(90deg,#ef4444 0 24px,#facc15 24px 48px,#22c55e 48px 72px)}@media(prefers-reduced-motion:reduce){body::after{animation:none!important}}';
  st.textContent = st.textContent.replace('content:"🎄 ✨ 🎁 ✨ ".repeat(1)""', 'content:""');
  document.head.appendChild(st);
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9999;max-width:290px;font-size:13px;background:#111827;color:#fff;border-radius:10px;padding:8px 12px;display:none';
  document.body.appendChild(box);
  var base = [].map.call(document.querySelectorAll('#portal-salary .salary-amount'), function (c) { return { c: c, v: parseInt(c.textContent.replace(/\D/g, ''), 10) }; });
  var bonus = null, shown;
  async function call(action, data) {
    var res = await fetch(SUPABASE_URL + '/functions/v1/site-bank', { method: 'POST', headers: H, body: JSON.stringify(Object.assign({ action: action, token: window._siteToken }, data)) });
    var d = await res.json(); if (!res.ok) return alert(d.error); await load(); shown = null; draw();
  }
  async function load() {
    try {
      var t = await db('site_theme?select=theme'); document.documentElement.dataset.theme = t[0].theme;
      var now = new Date().toISOString();
      bonus = (await db('salary_bonuses?active=is.true&ends_at=gt.' + now + '&order=id.desc&limit=1'))[0] || null;
    } catch (e) { console.warn(e); }
  }
  function draw() {
    var now = Date.now(), live = bonus && now >= Date.parse(bonus.starts_at) && now < Date.parse(bonus.ends_at);
    base.forEach(function (x) { x.c.textContent = Math.round(x.v * (100 + (live ? +bonus.percent : 0))) / 100 + '€'; });
    var u = window.currentUser, owner = !!u && /^(Главный Владелец|Заместитель Главного Владельца)$/.test(u.role);
    var key = [live, owner, bonus && bonus.id].join();
    if (key === shown) return; shown = key;
    box.style.display = live || owner ? 'block' : 'none';
    box.innerHTML = (live ? '💰 Бонус к зарплате +' + Number(bonus.percent) + '% до ' + new Date(bonus.ends_at).toLocaleString('ru-RU') : '') +
      (owner ? '<details><summary>⚙️ Бонус и тема</summary>Процент <input id="sbP" type="number" min="1" max="500"><br>Начало <input id="sbS" type="datetime-local"><br>Конец <input id="sbE" type="datetime-local"><br><button id="sbOn">Включить</button> <button id="sbOff">Отключить</button><br>Тема <select id="sbT"><option value="">выбрать…</option><option value="default">Обычная</option><option value="newyear">Новогодняя</option><option value="winter">Зимняя</option></select></details>' : '');
    if (!owner) return;
    var v = function (id) { return document.getElementById(id).value; };
    document.getElementById('sbOn').onclick = function () { if (!+v('sbP') || !v('sbS') || !v('sbE')) return alert('Заполните все поля'); call('staffBonus', { percent: +v('sbP'), starts: new Date(v('sbS')).toISOString(), ends: new Date(v('sbE')).toISOString() }); };
    document.getElementById('sbOff').onclick = function () { call('staffBonus', { off: true }); };
    document.getElementById('sbT').onchange = function () { call('staffTheme', { theme: v('sbT') }); };
  }
  load().then(draw); setInterval(draw, 2000); setInterval(load, 60000);
})();
