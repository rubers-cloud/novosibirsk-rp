(function () {
  var N = 'html[data-theme=newyear] ', s = document.createElement('style');
  s.textContent = '.bk-card{aspect-ratio:1.586;max-width:400px;border-radius:18px!important;box-shadow:0 18px 40px #0009,inset 0 1px 0 #fff6!important;transition:transform .25s;position:relative;overflow:hidden}.bk-card:hover{transform:translateY(-6px) rotate(-.6deg)}.bk-card::after{content:")))";position:absolute;right:22px;top:40%;font:700 20px monospace;color:#fffb}.bk-card::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,#ffffff2e 48%,transparent 60%);pointer-events:none}.bk-chip{background:repeating-linear-gradient(90deg,#0003 0 1px,transparent 1px 12px),linear-gradient(135deg,#fde68a,#b45309)!important}.ui-acc{margin:8px 0;font-size:13px;color:#cbd5e1}.ui-acc b{color:#fff;font-size:18px;display:block}[class*=bk-card-wrap]:has(.ui-main){order:-1}.ui-main{color:#facc15}' +
  '#news .nw-card{transition:transform .2s;cursor:pointer;border-radius:8px}#news .nw-card:hover{transform:translateY(-3px)}#news .nw-card h3{font:800 22px/1.25 Georgia,serif}#news .nw-card .tx{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}#news .nw-card.open .tx{display:block;font-size:17px;line-height:1.75}#news .nw-card .tg{background:#d62839;color:#fff;border-radius:3px}#news .nw-card:first-of-type{border-top:4px solid #d62839}#news .nw-card:first-of-type h3{font-size:clamp(26px,4vw,38px)}#news .nw-card:first-of-type img{max-height:440px;aspect-ratio:16/9}@media(min-width:760px){#news .nw-card:not(:first-of-type):not(.open):has(img){display:grid;grid-template-columns:240px 1fr}#news .nw-card:not(:first-of-type):not(.open) img{height:100%}}' +
  N + ':is(.profile-card,.nw-card,.bk-loan,.portal-card){border-top:3px solid #f8fafc!important;box-shadow:0 -4px 14px #ffffff30,0 0 24px #d6283933!important}' + N + 'nav{border-bottom:6px solid transparent;border-image:repeating-linear-gradient(45deg,#d62839 0 14px,#fff 14px 28px) 6}' + N + ':is(h2,.bk-brand b)::before{content:"🎅 "}#ui-toys{display:none;position:fixed;top:0;left:0;right:0;justify-content:space-between;pointer-events:none;z-index:9997;font-size:28px}' + N + '#ui-toys{display:flex}#ui-toys span{transform-origin:top;animation:sw 2.6s ease-in-out infinite alternate;padding-top:14px}@keyframes sw{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}';
  document.head.appendChild(s);
  var t = document.createElement('div'); t.id = 'ui-toys'; t.innerHTML = '<span>🎄</span><span>🔴</span><span>⭐</span><span>🔔</span><span>🎁</span><span>⛄</span>'; document.body.appendChild(t);
  document.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-ui]');
    if (!b) { var n = e.target.closest('#news .nw-card'); if (n && !e.target.closest('button,a')) n.classList.toggle('open'); return; }
    var data = { action: b.dataset.ui, token: window._siteToken, cardId: +b.dataset.id };
    if (data.action === 'cardMove') { var v = prompt('Сумма с главной карты на эту (с минусом — обратно):'); if (!v) return; data.amount = Number(v.replace(',', '.')); }
    var r = await fetch(SUPABASE_URL + '/functions/v1/site-bank', { method: 'POST', headers: H, body: JSON.stringify(data) });
    if (!r.ok) return alert((await r.json()).error);
    location.reload();
  });
})();
