// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — bank.js (вкладка «Банк»)
//  Подключается в index.html ПОСЛЕ app.js:  <script src="bank.js"></script>
//  Работает через Edge Function site-bank. Деньги в €.
// ═══════════════════════════════════════════════
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var bkStyle = document.createElement('style'); bkStyle.textContent = '.bk-hero{display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px;align-items:start}@media(max-width:820px){.bk-hero{grid-template-columns:1fr}}.bk-hero>.bk-balance{background:linear-gradient(150deg,#0e7490,#1e3a8a 55%,#111827)!important;border:0!important;border-radius:28px!important;padding:30px!important;box-shadow:0 24px 60px #0008}.bk-hero .bk-amount{font-size:clamp(38px,5vw,60px)!important;color:#fff}.bk-hero .bk-lbl,.bk-hero .bk-sub,.bk-hero small{color:#cffafe!important}.bk-hero .bk-stats>div{background:#ffffff1a!important;border-radius:16px!important;border:1px solid #ffffff22}.bk-hero .bk-actions{display:grid!important;grid-template-columns:repeat(3,1fr);gap:10px}.bk-hero .bk-btn{background:#fff!important;color:#0f172a!important;border-radius:16px!important;padding:14px 8px!important}.bk-accs{margin-top:22px;background:#0006;border-radius:20px;padding:6px 16px}.bk-accs div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #ffffff1c;color:#fff}.bk-accs div:last-child{border:0}.bk-accs small{display:block;opacity:.7}.bk-accs b{font-size:18px;white-space:nowrap}.bk-card-wrap{background:#0f172acc;border:1px solid #ffffff1c;border-radius:24px;padding:14px;margin-bottom:16px}.bk-card-wrap .bk-card{margin:0 auto}.ui-acc{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0 4px;color:#cbd5e1;font-size:13px}.ui-acc b{display:block;width:100%;font-size:22px;color:#fff}.ui-main{color:#facc15;font-weight:700}.bk-tabs{background:#0f172acc;border-radius:99px;padding:6px;display:flex;flex-wrap:wrap;gap:4px;margin:20px 0}.bk-tabs button{border:0!important;border-radius:99px!important;flex:1}.bk-tabs button.on{background:#fff!important;color:#0f172a!important}.bk-tx,.bk-loan{background:#0f172acc!important;border-radius:18px!important;padding:14px 18px!important;margin-bottom:8px!important}'; document.head.appendChild(bkStyle);
    function accountsHtml(s) {
        if (!s.cards.length) return '';
        var total = Number(s.account.balance);
        var rows = s.cards.map(function (c) {
            var v = c.is_main ? Number(s.account.balance) : Number(c.balance || 0);
            if (!c.is_main) total += v;
            return '<div><span>' + (c.is_main ? '★ ' : '') + esc(BANKS[c.bank] || BANKS.sber) + ' ··' + esc(String(c.number).slice(-4)) + '<small>' + (c.is_main ? 'главная' : 'дополнительная') + '</small></span><b>' + fmt(v) + '</b></div>';
        }).join('');
        return '<div class="bk-accs">' + rows + '<div><span>Всего на картах</span><b>' + fmt(total) + '</b></div></div>';
    }
    document.addEventListener('click', async function (e) {
        var b = e.target.closest('[data-cact]');
        if (!b || b.disabled) return;
        var p = { cardId: Number(b.dataset.id) };
        if (b.dataset.cact === 'cardMove') {
            var v = prompt('Сумма с главной карты на эту (с минусом — обратно):');
            if (!v) return;
            p.amount = Number(v.replace(',', '.'));
        }
        b.disabled = true;
        try { await api(b.dataset.cact, p); location.reload(); } catch (err) { alert(err.message); b.disabled = false; }
    });
    var fmt = function (n) { return Number(n || 0).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; };
    var dt = function (s) { return s ? new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—'; };
    var cardNum = function (n) { return String(n).replace(/(.{4})/g, '$1 ').trim(); };

    try { if (VALID_TABS.indexOf('bank') < 0) VALID_TABS.push('bank'); } catch (e) {}

    var S = null;            // состояние моего счёта
    var staffView = null;    // состояние счёта, открытого сотрудником
    var busy = false, timer = null, panel = 'history';

    var KIND = {
        transfer_in: ['📥', 'Перевод'], transfer_out: ['📤', 'Перевод'], salary: ['💼', 'Зарплата'], loan: ['💳', 'Кредит'],
        loan_payment: ['🧾', 'Платёж по кредиту'], purchase: ['🏠', 'Покупка'], sale: ['🏷️', 'Продажа'],
        card_fee: ['💳', 'Выпуск карты'], contract_out: ['🏠', 'Договор / аренда'], contract_in: ['🏠', 'Доход по договору'], admin_add: ['➕', 'Начисление банка'], admin_remove: ['➖', 'Списание банка'], bonus: ['🎁', 'Бонус']
    };

    // Проверка «функция включена в Управлении разделами» (владелец обходит)
    function gate(key) { return typeof window.canUseFeature === 'function' ? window.canUseFeature(key) : true; }

    // ── запросы ────────────────────────────────────────────────────────────
    async function api(action, payload) {
        var res = await fetch(SUPABASE_URL + '/functions/v1/site-bank', {
            method: 'POST', headers: H,
            body: JSON.stringify(Object.assign({ action: action, token: window._siteToken }, payload || {}))
        });
        var d = await res.json().catch(function () { return {}; });
        if (res.status === 401 && window._siteToken) {
            localStorage.removeItem('nrp_user'); localStorage.removeItem('nrp_token');
            window.currentUser = null; window._siteToken = null;
            try { updateAuthZone(); } catch (e) {} try { openModal('auth'); } catch (e) {}
        }
        if (!res.ok) throw new Error(d.error || ('Ошибка (' + res.status + ')'));
        return d;
    }
    function toast(m, ok) { try { notify(m, ok !== false); } catch (e) { alert(m); } }
    async function run(fn, okMsg) {
        try { var r = await fn(); if (okMsg) toast(okMsg); return r; }
        catch (e) { toast(e.message || 'Ошибка', false); return null; }
    }

    // ── модальное окно ─────────────────────────────────────────────────────
    function modal(title, bodyHtml, onOk, okText) {
        var old = $('bk-modal'); if (old) old.remove();
        var el = document.createElement('div'); el.id = 'bk-modal'; el.className = 'bk-modal';
        el.innerHTML = '<div class="bk-modal-box"><div class="bk-modal-h"><b>' + title + '</b><button class="bk-x" data-x="1">✕</button></div><div class="bk-modal-b">' + bodyHtml + '</div>' +
            '<div class="bk-modal-f"><button class="bk-btn ghost" data-x="1">Отмена</button><button class="bk-btn" id="bk-ok">' + (okText || 'Готово') + '</button></div></div>';
        document.body.appendChild(el);
        el.addEventListener('click', function (e) { if (e.target === el || e.target.dataset.x) el.remove(); });
        $('bk-ok').onclick = async function () {
            var b = this; b.disabled = true;
            var done = await onOk(el); b.disabled = false;
            if (done !== false) el.remove();
        };
        var f = el.querySelector('input,select,textarea'); if (f) f.focus();
    }
    var val = function (id) { var e = $(id); return e ? e.value.trim() : ''; };

    // ── рендер: карта и шапка ──────────────────────────────────────────────
    var BANKS = { sber: 'СБЕРБАНК', tbank: 'Т-БАНК', alfa: 'АЛЬФА-БАНК' };
    var BANK_LOGO = { sber: '✓', tbank: 'Т', alfa: 'А' };
    var TIER = { classic: ['CLASSIC', '', 'Classic'], gold: ['GOLD', '★ ', 'Gold'], platinum: ['PLATINUM', '◆ ', 'Platinum'] };
    function tierCfg(t) { var ct = (S && S.config && S.config.card_tiers) || (staffView && staffView.config && staffView.config.card_tiers) || {}; return ct[t] || {}; }
    function perks(t) {
        var c = tierCfg(t);
        return 'Лимит перевода ' + fmt(c.transfer_limit || 0) + (Number(c.salary_bonus) > 0 ? ' · +' + c.salary_bonus + '% к зарплате' : '');
    }
    function cardHtml(c, owner, staff) {
        var blocked = c.status === 'blocked', t = TIER[c.tier] || TIER.classic;
        var btns = staff
            ? '<button class="bk-mini" data-act="s-card" data-op="' + (blocked ? 'unblock' : 'block') + '" data-id="' + c.id + '">' + (blocked ? '🔓 Разблокировать' : '🔒 Заблокировать') + '</button><button class="bk-mini red" data-act="s-card" data-op="delete" data-id="' + c.id + '">🗑 Удалить</button>'
            : '<button class="bk-mini" data-act="card-toggle" data-id="' + c.id + '">' + (blocked ? '🔓 Разблокировать' : '🔒 Заблокировать') + '</button>';
        return '<div class="bk-card-wrap"><div class="bk-card bank-' + esc(c.bank || 'sber') + ' tier-' + esc(c.tier) + (blocked ? ' blocked' : '') + '">' +
            '<div class="bk-card-top"><div class="bk-brand"><i class="bk-logo">' + (BANK_LOGO[c.bank] || '✓') + '</i><span><b>' + (BANKS[c.bank] || BANKS.sber) + '</b><small>Новосибирск Банк</small></span></div><span class="bk-tier-badge">' + t[1] + t[0] + '</span></div>' +
            '<div class="bk-chip"></div>' +
            '<div class="bk-card-num">' + cardNum(c.number) + '</div>' +
            '<div class="bk-card-bot"><span>' + esc(String(owner || '').toUpperCase()) + '</span><span>•••• ' + esc(String(c.number).slice(-4)) + '</span></div>' +
            (blocked ? '<div class="bk-card-lock">🔒 ЗАБЛОКИРОВАНА' + (c.blocked_by === 'staff' ? ' БАНКОМ' : '') + '</div>' : '') +
            '</div><div class="ui-acc">' + (c.is_main ? '<span class="ui-main">★ Главная карта</span> · ' : '') + 'Счёт ' + esc(c.is_main ? (c.mainIban || '') : c.account_no || '') + (c.is_main ? '<b>сюда приходят деньги</b>' : '<b>' + fmt(c.balance || 0) + '</b>' + (blocked ? '' : '<button class="bk-mini" data-cact="cardMain" data-id="' + c.id + '">★ Сделать главной</button> <button class="bk-mini" data-cact="cardMove" data-id="' + c.id + '">⇄ Перевести</button>')) + '</div><div class="bk-card-perks">' + perks(c.tier) + '</div><div class="bk-card-btns">' + btns + '</div></div>';
    }

    function loansHtml(s, staff) {
        if (!s.loans.length) return '<div class="bk-empty">Кредитов нет</div>';
        return s.loans.map(function (l) {
            var paid = Math.max(0, Math.min(100, 100 - (Number(l.remaining) / Number(l.total_due)) * 100));
            var st = { active: ['Активен', 'ok'], paid: ['Погашен', 'mute'], defaulted: ['Просрочен', 'bad'], forgiven: ['Списан банком', 'mute'] }[l.status] || [l.status, 'mute'];
            var open = l.status === 'active' || l.status === 'defaulted';
            var acts = '';
            if (!staff && open) acts = '<button class="bk-mini" data-act="repay" data-id="' + l.id + '" data-rem="' + l.remaining + '">Погасить</button>';
            if (staff && open) acts = '<button class="bk-mini" data-act="s-loan" data-op="forgive" data-id="' + l.id + '">Списать долг</button>';
            if (staff && l.status === 'defaulted') acts += '<button class="bk-mini" data-act="s-loan" data-op="restore" data-id="' + l.id + '">Снять просрочку</button>';
            return '<div class="bk-loan"><div class="bk-row"><b>Кредит № ' + l.id + '</b><span class="bk-tag ' + st[1] + '">' + st[0] + '</span></div>' +
                '<div class="bk-bar"><i style="width:' + paid + '%"></i></div>' +
                '<div class="bk-row sm"><span>Осталось: <b>' + fmt(l.remaining) + '</b> из ' + fmt(l.total_due) + '</span><span>' + (open ? 'Платёж ' + fmt(l.installment) + ' · ' + dt(l.next_payment_at) : '') + '</span></div>' +
                (acts ? '<div class="bk-row" style="justify-content:flex-end;gap:6px">' + acts + '</div>' : '') + '</div>';
        }).join('');
    }

    function historyHtml(s) {
        if (!s.transactions.length) return '<div class="bk-empty">Операций пока нет</div>';
        return s.transactions.map(function (t) {
            var k = KIND[t.kind] || ['💶', t.kind]; var pos = Number(t.amount) >= 0;
            return '<div class="bk-tx"><div class="bk-tx-i">' + k[0] + '</div><div class="bk-tx-b"><b>' + esc(t.note || k[1]) + '</b><small>' + esc(k[1]) + (t.counterparty ? ' · ' + esc(t.counterparty) : '') + (t.created_by ? ' · ' + esc(t.created_by) : '') + ' · ' + dt(t.created_at) + '</small></div>' +
                '<div class="bk-tx-a ' + (pos ? 'pos' : 'neg') + '">' + (pos ? '+' : '') + fmt(t.amount) + '</div></div>';
        }).join('');
    }

    function propsHtml(s, staff) {
        var sell = s.config.sell_back_percent;
        var mine = s.owned.length ? s.owned.map(function (p) {
            var act = staff ? '<button class="bk-mini" data-act="s-prop" data-op="revoke" data-id="' + p.id + '">Забрать</button>'
                : '<button class="bk-mini" data-act="sell" data-id="' + p.id + '" data-price="' + p.price + '">Продать за ' + fmt(p.price * sell / 100) + '</button><button class="bk-mini go" data-act="contract-new" data-prop="' + p.id + '">📑 Сдать в аренду</button>';
            return '<div class="bk-prop owned"><div class="bk-prop-e">' + esc(p.emoji) + '</div><div class="bk-prop-b"><b>' + esc(p.title) + '</b><small>' + esc(p.description) + '</small></div><div class="bk-prop-a"><span>' + fmt(p.price) + '</span>' + act + '</div></div>';
        }).join('') : '<div class="bk-empty">У вас пока нет недвижимости</div>';
        var list = (s.listings || []).filter(function (p) { return staff ? true : !p.owner_id; }).map(function (p) {
            var act;
            if (staff) act = (p.owner_id ? '<span class="bk-tag mute">занято</span>' : '<button class="bk-mini" data-act="s-assign" data-id="' + p.id + '">Выдать игроку</button><button class="bk-mini red" data-act="s-prop" data-op="remove" data-id="' + p.id + '">Удалить</button>');
            else act = '<button class="bk-mini go" data-act="buy" data-id="' + p.id + '" data-title="' + esc(p.title) + '" data-price="' + p.price + '">Купить</button>';
            return '<div class="bk-prop"><div class="bk-prop-e">' + esc(p.emoji) + '</div><div class="bk-prop-b"><b>' + esc(p.title) + '</b><small>' + esc(p.description) + '</small></div><div class="bk-prop-a"><span>' + fmt(p.price) + '</span>' + act + '</div></div>';
        }).join('') || '<div class="bk-empty">Сейчас нет объектов в продаже</div>';
        if (!staff) return '<h4 class="bk-h">Моё имущество</h4>' + mine + '<div class="bk-note">Хотите приобрести дом — оставьте заявку в Портале → «Дома». Свой дом можно сдать в аренду во вкладке «Договоры».</div>';
        return '<h4 class="bk-h">Имущество игрока</h4>' + mine + '<h4 class="bk-h">Каталог объектов</h4>' + list;
    }

    // ── договоры аренды и счета за дом ─────────────────────────────────────
    function ctStatus(st) { return { pending: ['Ждёт подписи', 'mute'], active: ['Действует', 'ok'], declined: ['Отклонён', 'mute'], cancelled: ['Расторгнут', 'mute'], terminated: ['Расторгнут за долги', 'bad'] }[st] || [st, 'mute']; }
    function pendingSign(s) { return (s.contracts || []).filter(function (c) { return c.status === 'pending' && c.signer_id === s.user.id; }); }
    function autopayHtml(s) {
        var act = (s.contracts || []).filter(function (c) { return c.status === 'active' && c.payer_id === s.user.id; });
        if (!act.length) return '';
        return '<div class="bk-autopay"><b>🔁 Автоплатежи с вашей карты</b>' + act.map(function (c) {
            return '<div class="bk-ap"><span>' + (c.kind === 'bill' ? '🧾' : '🏠') + ' ' + esc(c.title) + '</span><span>' + fmt(c.amount) + ' · ' + dt(c.next_due_at) + '</span></div>';
        }).join('') + '</div>';
    }
    function contractsHtml(s, staff) {
        var me = s.user.id, list = s.contracts || [];
        var head = staff ? '' : '<div class="bk-note">Аренда или счёт за дом: одна сторона предлагает договор, другая <b>подписывает</b> его — и деньги дальше списываются с карты сами. Первый платёж проходит в момент подписания.</div>' +
            '<div class="bk-actions wrap"><button class="bk-btn go" data-act="contract-new">➕ Новый договор</button><button class="bk-btn" data-act="utility-new">🏙️ Коммуналка (договор с городом)</button>' + (S && S.gov ? '<button class="bk-btn ghost" data-act="contract-gov">🏛️ Выставить счёт игроку</button>' : '') + '</div>';
        if (!list.length) return head + '<div class="bk-empty">Договоров пока нет</div>';
        return head + list.map(function (c) {
            var st = ctStatus(c.status), days = Math.round(c.interval_hours / 24 * 10) / 10, acts = '';
            if (c.status === 'pending' && c.needs_owner) st = ['Ждёт решения владельца', 'mute'];
            var role = staff ? '' : (c.payer_id === me ? '<span class="bk-tag mute">Вы платите</span>' : (c.payee_id === me ? '<span class="bk-tag ok">Вам платят</span>' : ''));
            if (staff) { if (c.status === 'pending' || c.status === 'active') acts = '<button class="bk-mini red" data-act="s-ct-cancel" data-id="' + c.id + '">Расторгнуть</button>'; }
            else if (c.status === 'pending' && c.signer_id === me) acts = '<button class="bk-mini go" data-act="ct-sign" data-id="' + c.id + '">✍️ Подписать</button><button class="bk-mini red" data-act="ct-decline" data-id="' + c.id + '">Отклонить</button>';
            else if (c.status === 'pending' && c.created_by === me) acts = '<button class="bk-mini" data-act="ct-decline" data-id="' + c.id + '">Отозвать</button>';
            else if (c.status === 'active' && !c.mandatory) acts = '<button class="bk-mini red" data-act="ct-cancel" data-id="' + c.id + '">Расторгнуть</button>';
            return '<div class="bk-ct"><div class="bk-row"><b>' + (c.kind === 'bill' ? '🧾' : '🏠') + ' ' + esc(c.title) + '</b><span>' + role + ' <span class="bk-tag ' + st[1] + '">' + st[0] + '</span>' + (c.mandatory ? ' <span class="bk-tag bad">Обязательный</span>' : '') + '</span></div>' +
                '<div class="bk-row sm"><span>' + esc(c.payer) + ' → ' + esc(c.payee || 'Государство') + (c.property ? ' · ' + esc(c.property.emoji + ' ' + c.property.title) : '') + '</span><span><b>' + fmt(c.amount) + '</b> раз в ' + days + ' дн.</span></div>' +
                '<div class="bk-row sm"><span>' + (c.status === 'active' ? 'Следующий платёж: ' + dt(c.next_due_at) : (c.status === 'pending' ? 'Предложен: ' + dt(c.created_at) : 'Подписан: ' + dt(c.signed_at))) + (c.missed ? ' · пропусков: ' + c.missed : '') + '</span><span>Оплачено всего: ' + fmt(c.paid_total) + '</span></div>' +
                (acts ? '<div class="bk-row" style="justify-content:flex-end;gap:6px;margin-top:6px">' + acts + '</div>' : '') + '</div>';
        }).join('');
    }

    // ── рендер: вкладка игрока ─────────────────────────────────────────────
    function renderMe() {
        var s = S, a = s.account, frozen = a.status === 'frozen';
        var debt = s.loans.filter(function (l) { return l.status === 'active' || l.status === 'defaulted'; }).reduce(function (t, l) { return t + Number(l.remaining); }, 0);
        var toSign = pendingSign(s);
        var tabs = [['history', '📄 История'], ['loans', '💳 Кредиты'], ['props', '🏠 Недвижимость'], ['contracts', '📑 Договоры' + (toSign.length ? ' (' + toSign.length + ')' : '')], ['discord', '🤖 Discord']];
        var body = panel === 'history' ? historyHtml(s) : panel === 'loans' ? ('<div class="bk-note">Ставка ' + s.config.loan_rate + '% · до ' + fmt(s.config.loan_max) + ' · не более ' + s.config.loan_max_active + ' активных. Деньги приходят мгновенно, платежи списываются автоматически раз в ' + (s.config.loan_interval_hours === 24 ? 'сутки' : s.config.loan_interval_hours + ' ч') + '.</div>' + loansHtml(s, false)) :
            panel === 'props' ? propsHtml(s, false) : panel === 'contracts' ? contractsHtml(s, false) :
            '<div class="bk-discord"><div class="bk-d-ico">🤖</div><div><b>Discord подключён автоматически</b><p>Ваш Discord-юзернейм: <code>' + esc(s.discord.username) + '</code> — он ставится при регистрации, вводить ничего не нужно.</p>' +
            '<p>В Discord-сервере доступны команды бота: <code>/balance</code> — баланс, <code>/statement</code> — операции, <code>/loans</code> — кредиты, <code>/transfer</code> — перевод. Баланс там тот же, что и на сайте.</p></div></div>';
        $('bank-me').innerHTML =
            (toSign.length ? '<div class="bk-note bk-sign-alert">📑 Договоров на вашу подпись: <b>' + toSign.length + '</b> <button class="bk-mini go" data-act="panel" data-p="contracts">Открыть</button></div>' : '') +
            (frozen ? '<div class="bk-alert">🔒 Ваш счёт заблокирован банком' + (a.frozen_reason ? ': ' + esc(a.frozen_reason) : '') + '. Операции недоступны.</div>' : '') +
            '<div class="bk-hero"><div class="bk-balance"><span class="bk-lbl">Баланс главной карты</span><div class="bk-amount">' + fmt(a.balance) + '</div>' +
            '<div class="bk-sub"><span>Счёт <code>' + esc(a.iban) + '</code></span><button class="bk-mini" data-act="copy" data-v="' + esc(a.iban) + '">копировать</button></div>' +
            '<div class="bk-stats"><div><small>Долг</small><b>' + fmt(debt) + '</b></div><div><small>Зарплата</small><b>' + fmt(s.salary.amount) + '</b></div><div><small>Следующая выплата</small><b>' + dt(s.salary.next) + '</b></div></div>' +
            '<div class="bk-actions"><button class="bk-btn" data-act="transfer">💸 Перевод</button><button class="bk-btn" data-act="loan">💳 Взять кредит</button><button class="bk-btn ghost" data-act="card-buy">💳 Заказать карту</button></div>' + accountsHtml(s) + '</div>' +
            '<div class="bk-cards">' + s.cards.map(function (c) { c.mainIban = a.iban; return cardHtml(c, s.user.username, false); }).join('') + autopayHtml(s) + '</div></div>' +
            '<div class="bk-tabs">' + tabs.map(function (t) { return '<button class="' + (panel === t[0] ? 'on' : '') + '" data-act="panel" data-p="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
            '<div class="bk-panel">' + body + '</div>';
    }

    // ── рендер: панель банка (для сотрудников) ─────────────────────────────
    function renderStaffShell() {
        if (!S || !S.staff) { $('bank-staff').innerHTML = ''; return; }
        $('bank-staff').innerHTML = '<div class="bk-staff"><div class="bk-staff-h"><span>🛡️ Панель банка</span><small>найдите игрока — и управляйте его счётом</small></div>' +
            '<div id="bk-uq-wrap">' + utilityQueueHtml() + '</div>' +
            '<div class="bk-search"><input id="bk-q" placeholder="🔍 Ник игрока (или нажмите, чтобы увидеть список)" autocomplete="off"></div>' +
            '<div id="bk-results"></div><div id="bk-manage"></div>' +
            '<details class="bk-tools"><summary>🧰 Инструменты банка</summary><div class="bk-tools-row">' +
            '<button class="bk-btn ghost" data-act="s-feed">📜 Все операции</button>' +
            '<button class="bk-btn ghost" data-act="s-newprop">🏗️ Добавить недвижимость</button>' +
            (S.admin ? '<button class="bk-btn ghost" data-act="s-config">⚙️ Цены и настройки</button>' : '') + '</div></details></div>';
        var doSearch = async function (q) {
            var d = await run(function () { return api('staffSearch', { q: q }); }); if (!d) return;
            $('bk-results').innerHTML = d.users.map(function (u) {
                return '<div class="bk-user" data-act="s-open" data-id="' + u.id + '"><b>' + esc(u.username) + '</b><small>' + esc(u.faction || u.role || '') + '</small><span>' + (u.account ? fmt(u.account.balance) + (u.account.status === 'frozen' ? ' 🔒' : '') : 'нет счёта') + '</span></div>';
            }).join('') || '<div class="bk-empty">Не найдено</div>';
        };
        var t;
        $('bk-q').addEventListener('input', function () { clearTimeout(t); var q = this.value.trim(); t = setTimeout(function () { doSearch(q); }, 250); });
        $('bk-q').addEventListener('focus', function () { if (!this.value.trim() && !$('bk-results').innerHTML) doSearch(''); });
    }

    function renderManage() {
        var s = staffView; if (!s || !$('bk-manage')) return;
        var openSecs = {}; document.querySelectorAll('#bk-manage details[data-k][open]').forEach(function (d) { openSecs[d.dataset.k] = 1; });
        var a = s.account, frozen = a.status === 'frozen';
        var sec = function (k, title, body, dflt) { return '<details class="bk-sec" data-k="' + k + '"' + ((openSecs[k] || (dflt && !Object.keys(openSecs).length)) ? ' open' : '') + '><summary>' + title + '</summary><div class="bk-sec-b">' + body + '</div></details>'; };
        $('bk-manage').innerHTML = '<div class="bk-manage"><div class="bk-row"><h3>' + esc(s.user.username) + ' <small>' + esc(s.user.faction || s.user.role) + ' · Discord: ' + esc(s.discord.username) + '</small></h3><button class="bk-x" data-act="s-close" title="Закрыть">✕</button></div>' +
            '<div class="bk-balance mini"><div class="bk-amount">' + fmt(a.balance) + '</div><span class="bk-tag ' + (frozen ? 'bad' : 'ok') + '">' + (frozen ? 'Заблокирован' : 'Активен') + '</span></div>' +
            '<div class="bk-actions wrap"><button class="bk-btn go" data-act="s-add">➕ Начислить</button><button class="bk-btn red" data-act="s-remove">➖ Списать</button>' +
            '<button class="bk-btn ghost" data-act="s-freeze" data-f="' + (frozen ? 0 : 1) + '">' + (frozen ? '🔓 Разблокировать счёт' : '🔒 Заблокировать счёт') + '</button></div>' +
            sec('cards', '💳 Карты (' + s.cards.length + ')', '<div class="bk-cards">' + s.cards.map(function (c) { return cardHtml(c, s.user.username, true); }).join('') + '</div><div class="bk-actions" style="margin-top:10px"><button class="bk-btn ghost" data-act="s-issue">➕ Выдать карту бесплатно</button></div>', true) +
            sec('salary', '💼 Зарплата', '<p style="margin-bottom:10px">Сейчас: <b>' + (s.salary.custom ? fmt(s.salary.amount) + ' (задана вручную)' : fmt(s.salary.amount) + ' (автоматически)') + '</b></p><button class="bk-btn ghost" data-act="s-salary">Изменить</button>') +
            sec('loans', '🧾 Кредиты', loansHtml(s, true)) +
            sec('props', '🏠 Недвижимость', propsHtml(s, true)) +
            sec('ct', '📑 Договоры и счета (' + (s.contracts || []).length + ')', '<div class="bk-actions wrap"><button class="bk-btn ghost" data-act="contract-gov">🏛️ Выставить счёт этому игроку</button></div>' + contractsHtml(s, true)) +
            sec('hist', '📄 Операции', historyHtml(s)) + '</div>';
    }

    async function openStaff(id) {
        var d = await run(function () { return api('staffAccount', { userId: id }); }); if (!d) return;
        staffView = d; renderManage(); $('bk-manage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    async function refreshStaff() { if (staffView) { var d = await run(function () { return api('staffAccount', { userId: staffView.user.id }); }); if (d) { staffView = d; renderManage(); } } }

    // ── загрузка ───────────────────────────────────────────────────────────
    async function load(silent) {
        if (busy) return; busy = true;
        try {
            S = await api('me');
            renderMe();
            if (!$('bk-q')) renderStaffShell();
            else if ($('bk-uq-wrap')) $('bk-uq-wrap').innerHTML = utilityQueueHtml();
        } catch (e) { if (!silent) $('bank-me').innerHTML = '<div class="bk-alert">Не удалось загрузить банк: ' + esc(e.message) + '<br><small>Проверьте, что функция site-bank задеплоена и в Supabase по порядку выполнены SQL 05, 06, 07, 08 и 09 (09_utility.sql добавляет колонку needs_owner).</small></div>'; }
        busy = false;
    }
    function applyAuth() {
        var user = window.currentUser;
        $('bank-guest').style.display = user ? 'none' : '';
        $('bank-app').style.display = user ? '' : 'none';
        return !!(user && window._siteToken);
    }
    function open() {
        if (!applyAuth()) return;
        load(false);
        clearInterval(timer);
        timer = setInterval(function () {
            var tab = $('tab-bank');
            if (!tab || !tab.classList.contains('active')) { clearInterval(timer); return; }
            if (document.hidden || document.querySelector('.bk-modal')) return;
            load(true);
        }, 20000);
    }

    // ── обработчики кнопок ─────────────────────────────────────────────────
    function onClick(e) {
        var t = e.target.closest('[data-act]'); if (!t) return;
        var act = t.dataset.act, id = t.dataset.id;
        var after = async function () { await load(true); await refreshStaff(); };

        var GATES = { transfer: 'bank-transfer', loan: 'bank-loan', 'card-buy': 'bank-card', buy: 'bank-property', 'contract-new': 'bank-contract', 'utility-new': 'utility' };
        if (GATES[act] && !gate(GATES[act])) return;
        if (act === 'panel') { panel = t.dataset.p; renderMe(); }
        else if (act === 'copy') { try { navigator.clipboard.writeText(t.dataset.v); toast('Номер счёта скопирован'); } catch (x) {} }
        else if (act === 'transfer') {
            modal('💸 Перевод игроку', '<label>Ник игрока</label><input id="bk-f-to" placeholder="Ivan_Ivanov"><label>Сумма, €</label><input id="bk-f-amt" type="number" min="0.01" step="0.01"><label>Комментарий</label><input id="bk-f-note" maxlength="120">',
                async function () { var r = await run(function () { return api('transfer', { to: val('bk-f-to'), amount: val('bk-f-amt'), note: val('bk-f-note') }); }, 'Перевод выполнен'); if (!r) return false; await after(); }, 'Отправить');
        }
        else if (act === 'loan') {
            var c = S.config;
            modal('💳 Взять кредит', '<div class="bk-note">Ставка ' + c.loan_rate + '% · лимит ' + fmt(c.loan_max) + '. Решение — мгновенно, деньги придут сразу.</div><label>Сумма, €</label><input id="bk-f-amt" type="number" min="100" step="1"><label>Срок, дней (3–60)</label><input id="bk-f-days" type="number" min="3" max="60" value="14"><div class="bk-note" id="bk-calc"></div>',
                async function () { var r = await run(function () { return api('loanTake', { amount: val('bk-f-amt'), days: val('bk-f-days') }); }, 'Кредит одобрен — деньги на счёте!'); if (!r) return false; await after(); }, 'Оформить');
            var calc = function () { var a = Number(val('bk-f-amt')), d = Number(val('bk-f-days')); if (a > 0 && d > 0) { var tot = a * (1 + c.loan_rate / 100); $('bk-calc').innerHTML = 'К возврату: <b>' + fmt(tot) + '</b> · платёж ≈ <b>' + fmt(tot / d) + '</b> каждые ' + (c.loan_interval_hours === 24 ? 'сутки' : c.loan_interval_hours + ' ч'); } };
            $('bk-f-amt').oninput = calc; $('bk-f-days').oninput = calc;
        }
        else if (act === 'repay') {
            modal('🧾 Погашение кредита № ' + id, '<label>Сумма, € (осталось ' + fmt(t.dataset.rem) + ')</label><input id="bk-f-amt" type="number" step="0.01" value="' + Number(t.dataset.rem).toFixed(2) + '">',
                async function () { var r = await run(function () { return api('loanRepay', { loanId: id, amount: val('bk-f-amt') }); }, 'Платёж принят'); if (!r) return false; await after(); }, 'Оплатить');
        }
        else if (act === 'buy') {
            modal('🏠 Покупка', '<p>Купить <b>' + esc(t.dataset.title) + '</b> за <b>' + fmt(t.dataset.price) + '</b>?</p><div class="bk-note">Деньги спишутся с вашего счёта.</div>',
                async function () { var r = await run(function () { return api('buy', { propertyId: id }); }, 'Поздравляем с покупкой!'); if (!r) return false; await after(); }, 'Купить');
        }
        else if (act === 'sell') {
            if (!confirm('Продать объект? Вы получите ' + S.config.sell_back_percent + '% от цены.')) return;
            run(function () { return api('sell', { propertyId: id }); }, 'Объект продан').then(after);
        }
        else if (act === 'card-toggle') { run(function () { return api('cardToggle', { cardId: id }); }, 'Готово').then(after); }
        else if (act === 'card-buy') {
            var ct = S.config.card_tiers || {}, tierHtml = ['classic', 'gold', 'platinum'].map(function (k) {
                var c = ct[k] || {}; var price = Number(c.price) > 0 ? fmt(c.price) : 'Бесплатно';
                return '<div class="bk-tier-opt tier-' + k + '" data-tier="' + k + '"><div class="bk-tier-mini"></div><div class="bk-tier-i"><b>' + TIER[k][2] + '</b><small>' + perks(k) + '</small></div><span class="bk-tier-p">' + price + '</span></div>';
            }).join('');
            var bankHtml = '<label>Банк</label><div class="bk-bank-pick">' + ['sber', 'tbank', 'alfa'].map(function (k, i) { return '<div class="bk-bank-opt bank-' + k + (i === 0 ? ' on' : '') + '" data-bank="' + k + '"><i class="bk-logo">' + BANK_LOGO[k] + '</i><b>' + BANKS[k] + '</b></div>'; }).join('') + '</div><label>Тип карты</label>';
            modal('💳 Заказать карту', '<div class="bk-note">У вас ' + S.cards.length + ' из 3 карт. Стоимость выпуска спишется с вашего счёта.</div>' + bankHtml + tierHtml,
                async function () {
                    var sel = document.querySelector('.bk-tier-opt.on'); if (!sel) { toast('Выберите тип карты', false); return false; }
                    var r = await run(function () { return api('cardBuy', { tier: sel.dataset.tier, bank: (document.querySelector('.bk-bank-opt.on') || { dataset: {} }).dataset.bank || 'sber' }); }, 'Карта выпущена'); if (!r) return false; await after();
                }, 'Заказать');
            document.querySelectorAll('.bk-bank-opt').forEach(function (el) { el.onclick = function () { document.querySelectorAll('.bk-bank-opt').forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on'); }; });
            document.querySelectorAll('.bk-tier-opt').forEach(function (el) { el.onclick = function () { document.querySelectorAll('.bk-tier-opt').forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on'); }; });
        }

        else if (act === 'utility-new') openUtility();
        else if (act === 'u-approve') { if (confirm('Одобрить договор? С игрока сразу спишется первый платёж.')) run(function () { return api('utilityApprove', { id: id }); }, 'Договор одобрен').then(refreshAll); }
        else if (act === 'u-decline') { var why = prompt('Причина отказа (необязательно):', ''); if (why !== null) run(function () { return api('utilityDecline', { id: id, reason: why }); }, 'Заявка отклонена').then(refreshAll); }
        else if (act === 'contract-new') openContractNew(t.dataset.prop);
        else if (act === 'contract-gov') openContractGov(staffView && $('bk-manage') && $('bk-manage').contains(t) ? staffView.user.username : '');
        else if (act === 'ct-sign') openContractSign(id);
        else if (act === 'ct-decline') { run(function () { return api('contractDecline', { id: id }); }, 'Готово').then(refreshAll); }
        else if (act === 'ct-cancel') { if (confirm('Расторгнуть договор? Автосписания прекратятся.')) run(function () { return api('contractCancel', { id: id }); }, 'Договор расторгнут').then(refreshAll); }
        else if (act === 's-ct-cancel') { if (confirm('Расторгнуть договор?')) run(function () { return api('staffContractCancel', { id: id }); }, 'Договор расторгнут').then(refreshAll); }

        // — панель банка —
        else if (act === 's-open') openStaff(Number(id));
        else if (act === 's-close') { staffView = null; $('bk-manage').innerHTML = ''; }
        else if (act === 's-add' || act === 's-remove') {
            var add = act === 's-add';
            modal(add ? '➕ Начислить' : '➖ Списать', '<label>Сумма, €</label><input id="bk-f-amt" type="number" min="0.01" step="0.01"><label>Причина / комментарий</label><input id="bk-f-note" maxlength="120">',
                async function () { var r = await run(function () { return api('staffAdjust', { userId: staffView.user.id, mode: add ? 'add' : 'remove', amount: val('bk-f-amt'), note: val('bk-f-note') }); }, add ? 'Начислено' : 'Списано'); if (!r) return false; await after(); }, add ? 'Начислить' : 'Списать');
        }
        else if (act === 's-freeze') {
            var fr = t.dataset.f === '1';
            modal(fr ? '🔒 Заблокировать счёт' : '🔓 Разблокировать счёт', fr ? '<label>Причина</label><input id="bk-f-note" maxlength="160" placeholder="Например: подозрительные операции">' : '<p>Разблокировать счёт игрока?</p>',
                async function () { var r = await run(function () { return api('staffFreeze', { userId: staffView.user.id, freeze: fr, reason: val('bk-f-note') }); }, fr ? 'Счёт заблокирован' : 'Счёт разблокирован'); if (!r) return false; await after(); }, 'Подтвердить');
        }
        else if (act === 's-card') {
            var op = t.dataset.op;
            if (op === 'delete' && !confirm('Удалить карту навсегда?')) return;
            if (op === 'block') { modal('🔒 Блокировка карты', '<label>Причина</label><input id="bk-f-note" maxlength="160">', async function () { var r = await run(function () { return api('staffCard', { cardId: id, op: 'block', reason: val('bk-f-note') }); }, 'Карта заблокирована'); if (!r) return false; await after(); }, 'Заблокировать'); }
            else run(function () { return api('staffCard', { cardId: id, op: op }); }, 'Готово').then(after);
        }
        else if (act === 's-issue') {
            modal('💳 Выпустить карту', '<label>Банк</label><select id="bk-f-bank"><option value="sber">Сбербанк</option><option value="tbank">Т-Банк</option><option value="alfa">Альфа-Банк</option></select><label>Тип</label><select id="bk-f-tier"><option value="classic">Classic</option><option value="gold">Gold</option><option value="platinum">Platinum</option></select>',
                async function () { var r = await run(function () { return api('staffCardIssue', { userId: staffView.user.id, tier: val('bk-f-tier'), bank: val('bk-f-bank') }); }, 'Карта выпущена'); if (!r) return false; await after(); }, 'Выпустить');
        }
        else if (act === 's-salary') {
            modal('💼 Зарплата игрока', '<div class="bk-note">Пусто — зарплата считается автоматически по фракции.</div><label>Сумма за период, €</label><input id="bk-f-amt" type="number" min="0" step="0.01" placeholder="авто">',
                async function () { var r = await run(function () { return api('staffSalary', { userId: staffView.user.id, salary: val('bk-f-amt') === '' ? null : val('bk-f-amt') }); }, 'Сохранено'); if (!r) return false; await after(); }, 'Сохранить');
        }
        else if (act === 's-loan') {
            if (!confirm(t.dataset.op === 'forgive' ? 'Списать долг по кредиту?' : 'Вернуть кредит в статус «Активен»?')) return;
            run(function () { return api('staffLoan', { loanId: id, op: t.dataset.op }); }, 'Готово').then(after);
        }
        else if (act === 's-prop') {
            if (t.dataset.op === 'remove' && !confirm('Удалить объект из каталога?')) return;
            run(function () { return api('staffProperty', { op: t.dataset.op, id: id }); }, 'Готово').then(after);
        }
        else if (act === 's-assign') {
            if (!staffView) return toast('Сначала откройте счёт игрока', false);
            if (!confirm('Выдать объект игроку ' + staffView.user.username + ' бесплатно?')) return;
            run(function () { return api('staffProperty', { op: 'assign', id: id, userId: staffView.user.id }); }, 'Объект выдан').then(after);
        }
        else if (act === 's-newprop') {
            modal('🏗️ Новый объект недвижимости', '<label>Название</label><input id="bk-f-title" maxlength="80"><label>Эмодзи</label><input id="bk-f-emoji" value="🏠" maxlength="4"><label>Тип</label><select id="bk-f-kind"><option value="apartment">Квартира</option><option value="house">Дом</option><option value="garage">Гараж</option><option value="business">Бизнес</option><option value="other">Другое</option></select><label>Цена, €</label><input id="bk-f-amt" type="number" min="0" step="1"><label>Описание</label><input id="bk-f-note" maxlength="300">',
                async function () { var r = await run(function () { return api('staffProperty', { op: 'add', title: val('bk-f-title'), emoji: val('bk-f-emoji'), kind: val('bk-f-kind'), price: val('bk-f-amt'), description: val('bk-f-note') }); }, 'Объект добавлен'); if (!r) return false; await after(); }, 'Добавить');
        }
        else if (act === 's-feed') {
            run(function () { return api('staffFeed'); }).then(function (d) {
                if (!d) return;
                modal('📜 Последние операции банка', '<div class="bk-feed">' + d.feed.map(function (t) { var pos = Number(t.amount) >= 0; return '<div class="bk-tx"><div class="bk-tx-b"><b>' + esc(t.username) + ' · ' + esc(t.note || t.kind) + '</b><small>' + esc(t.created_by || '') + ' · ' + dt(t.created_at) + '</small></div><div class="bk-tx-a ' + (pos ? 'pos' : 'neg') + '">' + (pos ? '+' : '') + fmt(t.amount) + '</div></div>'; }).join('') + '</div>', function () { }, 'Закрыть');
            });
        }
        else if (act === 's-config') {
            run(function () { return api('staffConfig', {}); }).then(function (d) {
                if (!d) return; var c = d.config, fac = c.salary_by_faction || {};
                var f = function (id, label, v) { return '<label>' + label + '</label><input id="cfg-' + id + '" type="number" step="0.01" value="' + (v == null ? '' : v) + '">'; };
                modal('⚙️ Настройки банка',
                    f('start_balance', 'Стартовый баланс нового счёта, €', c.start_balance) + f('salary_base', 'Зарплата по умолчанию, €', c.salary_base) + f('salary_interval_hours', 'Зарплата — раз в N часов', c.salary_interval_hours) +
                    f('loan_rate', 'Ставка по кредиту, %', c.loan_rate) + f('loan_max', 'Максимум долга на игрока, €', c.loan_max) + f('loan_max_active', 'Активных кредитов, макс.', c.loan_max_active) + f('loan_interval_hours', 'Платёж по кредиту — раз в N часов', c.loan_interval_hours) + f('loan_max_missed', 'Пропусков до «просрочен»', c.loan_max_missed) + f('sell_back_percent', 'Выкуп недвижимости, %', c.sell_back_percent) +
                    '<label style="margin-top:12px;color:#fbbf24">Типы карт: цена, лимит перевода, надбавка к зарплате</label>' +
                    ['classic', 'gold', 'platinum'].map(function (k) { var t = (c.card_tiers || {})[k] || {}; return '<div class="bk-tier-cfg"><b>' + TIER[k][2] + '</b><input id="cfg-t-' + k + '-price" type="number" min="0" step="1" placeholder="цена €" value="' + (t.price == null ? '' : t.price) + '"><input id="cfg-t-' + k + '-lim" type="number" min="0" step="1" placeholder="лимит €" value="' + (t.transfer_limit == null ? '' : t.transfer_limit) + '"><input id="cfg-t-' + k + '-bon" type="number" min="0" step="1" placeholder="+% зарплата" value="' + (t.salary_bonus == null ? '' : t.salary_bonus) + '"></div>'; }).join('') +
                    '<label style="margin-top:12px;color:#fbbf24">Коммуналка (договор с городом)</label>' + f('utility_days', 'Период списания, дней', c.utility_days) +
                    '<label>Услуги и цены за период (по строке: Название=сумма)</label><textarea id="cfg-util" rows="5">' + (c.utilities || []).map(function (u) { return u.title + '=' + u.amount; }).join('\n') + '</textarea>' +
                    '<label>Зарплата по фракциям, € (по строке: Фракция=сумма)</label><textarea id="cfg-fac" rows="7">' + Object.keys(fac).map(function (k) { return k + '=' + fac[k]; }).join('\n') + '</textarea>',
                    async function () {
                        var cfg = {}; ['start_balance', 'salary_base', 'salary_interval_hours', 'loan_rate', 'loan_max', 'loan_max_active', 'loan_interval_hours', 'loan_max_missed', 'sell_back_percent'].forEach(function (k) { cfg[k] = val('cfg-' + k); });
                        cfg.card_tiers = {}; ['classic', 'gold', 'platinum'].forEach(function (k) { cfg.card_tiers[k] = { price: val('cfg-t-' + k + '-price'), transfer_limit: val('cfg-t-' + k + '-lim'), salary_bonus: val('cfg-t-' + k + '-bon') }; });
                        cfg.utility_days = val('cfg-utility_days');
                        cfg.utilities = []; $('cfg-util').value.split('\n').forEach(function (ln) { var i = ln.lastIndexOf('='); if (i > 0 && !isNaN(Number(ln.slice(i + 1))) && ln.slice(i + 1).trim() !== '') cfg.utilities.push({ title: ln.slice(0, i).trim(), amount: Number(ln.slice(i + 1)) }); });
                        cfg.salary_by_faction = {}; $('cfg-fac').value.split('\n').forEach(function (ln) { var i = ln.lastIndexOf('='); if (i > 0 && ln.slice(i + 1).trim() !== '' && !isNaN(Number(ln.slice(i + 1)))) cfg.salary_by_faction[ln.slice(0, i).trim()] = Number(ln.slice(i + 1)); });
                        var r = await run(function () { return api('staffConfig', { config: cfg }); }, 'Настройки сохранены'); if (!r) return false; await after();
                    }, 'Сохранить');
            });
        }
    }


    // ── окна договоров ─────────────────────────────────────────────────────
    var refreshAll = async function () { await load(true); await refreshStaff(); };
    function openContractNew(prop) {
        var propOpts = '<option value="">— без привязки к дому —</option>' + (S.owned || []).map(function (p) { return '<option value="' + p.id + '"' + (String(p.id) === String(prop) ? ' selected' : '') + '>' + esc(p.emoji + ' ' + p.title) + '</option>'; }).join('');
        modal('📑 Новый договор',
            '<label>Кто вы в договоре</label><select id="bk-f-role"><option value="payee"' + (prop ? ' selected' : '') + '>Мне платят (я сдаю дом)</option><option value="payer"' + (prop ? '' : ' selected') + '>Я плачу (я арендую)</option></select>' +
            '<label>Ник второй стороны</label><input id="bk-f-cp" placeholder="Ivan_Ivanov" autocomplete="off">' +
            '<label>Тип</label><select id="bk-f-kind"><option value="rent">Аренда дома</option><option value="bill">Счёт за дом (коммуналка и т.п.)</option></select>' +
            '<label>Название</label><input id="bk-f-title" maxlength="80" placeholder="Например: Аренда квартиры в центре">' +
            '<label>Сумма за период, €</label><input id="bk-f-amt" type="number" min="1" step="0.01">' +
            '<label>Период платежа, дней</label><input id="bk-f-days" type="number" min="1" max="365" value="7">' +
            '<div id="bk-prop-wrap"><label>Ваш дом (если сдаёте)</label><select id="bk-f-prop">' + propOpts + '</select></div>' +
            '<div class="bk-note">Вторая сторона получит предложение и должна подписать его во вкладке «Договоры». После подписания деньги списываются автоматически.</div>',
            async function () {
                var r = await run(function () { return api('contractCreate', { role: val('bk-f-role'), counterparty: val('bk-f-cp'), kind: val('bk-f-kind'), title: val('bk-f-title'), amount: val('bk-f-amt'), days: val('bk-f-days'), propertyId: val('bk-f-role') === 'payee' ? val('bk-f-prop') : '' }); }, 'Предложение отправлено — ждём подписи');
                if (!r) return false; panel = 'contracts'; await refreshAll();
            }, 'Предложить');
        var sync = function () { $('bk-prop-wrap').style.display = val('bk-f-role') === 'payee' ? '' : 'none'; };
        $('bk-f-role').onchange = sync; sync();
    }
    function openContractGov(payer) {
        modal('🏛️ Счёт от государства',
            '<label>Ник плательщика</label><input id="bk-f-cp" value="' + esc(payer || '') + '" placeholder="Ivan_Ivanov" autocomplete="off">' +
            '<label>Получатель (пусто = казна/государство)</label><input id="bk-f-payee" placeholder="необязательно: ник игрока" autocomplete="off">' +
            '<label>Тип</label><select id="bk-f-kind"><option value="bill">Счёт за дом (налог, коммуналка)</option><option value="rent">Аренда государственного жилья</option></select>' +
            '<label>Название</label><input id="bk-f-title" maxlength="80" placeholder="Например: Налог на недвижимость">' +
            '<label>Сумма за период, €</label><input id="bk-f-amt" type="number" min="1" step="0.01">' +
            '<label>Период платежа, дней</label><input id="bk-f-days" type="number" min="1" max="365" value="7">' +
            (S.staff ? '<label class="bk-check"><input type="checkbox" id="bk-f-man"> Обязательный счёт (без подписи игрока, списывается сразу)</label>' : '') +
            '<div class="bk-note">Если счёт не обязательный, игрок получит уведомление и должен подписать договор — только после этого начнутся списания.</div>',
            async function () {
                var man = $('bk-f-man') && $('bk-f-man').checked;
                var r = await run(function () { return api('contractGov', { payer: val('bk-f-cp'), payee: val('bk-f-payee'), kind: val('bk-f-kind'), title: val('bk-f-title'), amount: val('bk-f-amt'), days: val('bk-f-days'), mandatory: man }); }, man ? 'Обязательный счёт выставлен' : 'Счёт выставлен — ждём подписи игрока');
                if (!r) return false; await refreshAll();
            }, 'Выставить');
    }
    function openContractSign(id) {
        var c = (S.contracts || []).filter(function (x) { return String(x.id) === String(id); })[0]; if (!c) return;
        var days = Math.round(c.interval_hours / 24 * 10) / 10;
        modal('✍️ Подписание договора',
            '<div class="bk-ct-doc"><b>' + esc(c.title) + '</b><p>Плательщик: <b>' + esc(c.payer) + '</b><br>Получатель: <b>' + esc(c.payee || 'Государство') + '</b>' + (c.property ? '<br>Объект: ' + esc(c.property.emoji + ' ' + c.property.title) : '') + '<br>Платёж: <b>' + fmt(c.amount) + '</b> каждые <b>' + days + '</b> дн.<br>Первый платёж: <b>сразу при подписании</b>' + (c.note ? '<br>Примечание: ' + esc(c.note) : '') + '</p></div>' +
            '<label>Подпись — введите свой ник: ' + esc(S.user.username) + '</label><input id="bk-f-sign" placeholder="' + esc(S.user.username) + '" autocomplete="off">' +
            '<div class="bk-note">Подписывая, вы соглашаетесь на автоматическое списание суммы с карты. Расторгнуть договор можно в любой момент во вкладке «Договоры».</div>',
            async function () {
                var r = await run(function () { return api('contractSign', { id: id, signature: val('bk-f-sign') }); }, 'Договор подписан — автоплатёж включён'); if (!r) return false; await refreshAll();
            }, 'Подписать');
    }

    function openUtility() {
        if (!S) return;
        var cfg = S.config || {}, tariffs = cfg.utilities || [], days = cfg.utility_days || 7;
        if (!tariffs.length) return toast('Тарифы на коммуналку пока не заданы — обратитесь к Владельцу', false);
        var propOpts = '<option value="">— без привязки к дому —</option>' + (S.owned || []).map(function (p) { return '<option value="' + p.id + '">' + esc(p.emoji + ' ' + p.title) + '</option>'; }).join('');
        var list = tariffs.map(function (t, i) { return '<label class="bk-util"><input type="checkbox" class="bk-u-chk" data-t="' + esc(t.title) + '" data-a="' + Number(t.amount) + '" checked><span>' + esc(t.title) + '</span><b>' + fmt(t.amount) + '</b></label>'; }).join('');
        modal('🏙️ Договор с городом: коммуналка',
            '<div class="bk-note">Вы подаёте заявку, <b>Владелец города</b> её рассматривает. После одобрения сразу списывается первый платёж, дальше — автоматически раз в <b>' + days + '</b> дн. с вашей карты. Расторгнуть можно в любой момент.</div>' +
            '<label>Дом</label><select id="bk-f-prop">' + propOpts + '</select>' +
            '<label>Услуги</label><div class="bk-util-list">' + list + '</div>' +
            '<div class="bk-util-sum">Итого за ' + days + ' дн.: <b id="bk-u-sum"></b></div>' +
            '<label>Подпись — введите свой ник: ' + esc(S.user.username) + '</label><input id="bk-f-sign" placeholder="' + esc(S.user.username) + '" autocomplete="off">',
            async function () {
                var chosen = Array.prototype.map.call(document.querySelectorAll('.bk-u-chk:checked'), function (x) { return x.dataset.t; });
                var r = await run(function () { return api('utilityRequest', { services: chosen, propertyId: val('bk-f-prop'), signature: val('bk-f-sign') }); }, 'Заявка отправлена Владельцу — ждите решения');
                if (!r) return false; panel = 'contracts'; await refreshAll();
            }, 'Подписать и отправить');
        var sum = function () { var t = 0; document.querySelectorAll('.bk-u-chk:checked').forEach(function (x) { t += Number(x.dataset.a); }); $('bk-u-sum').textContent = fmt(t); };
        document.querySelectorAll('.bk-u-chk').forEach(function (x) { x.onchange = sum; }); sum();
    }
    window.NRPBank = {
        // открыть банковский профиль игрока в панели банка (вызывается из admin_user.js)
        openStaffUser: function (id) {
            if (!window.currentUser) return;
            try { navigateTo('bank'); } catch (e) {}
            var tries = 0;
            var go = function () {
                if (S && S.staff && $('bk-manage')) openStaff(Number(id));
                else if (++tries < 25) setTimeout(go, 400);
            };
            setTimeout(go, 300);
        },
        openUtility: function () { if (!window.currentUser) { try { openModal('auth'); } catch (e) {} return; } try { navigateTo('bank'); } catch (e) {} var go = function () { if (S) { panel = 'contracts'; renderMe(); if (gate('utility')) openUtility(); } else setTimeout(go, 400); }; setTimeout(go, 300); } };

    function utilityQueueHtml() {
        var q = (S && S.utilityQueue) || [];
        if (!q.length) return '';
        return '<div class="bk-uq"><div class="bk-uq-h">🏙️ Заявки на коммуналку (' + q.length + ')' + (S.owner ? '' : ' <small>— решает Владелец</small>') + '</div>' + q.map(function (c) {
            var days = Math.round(c.interval_hours / 24 * 10) / 10;
            return '<div class="bk-uq-r"><div><b>' + esc(c.payer) + '</b> · ' + esc(c.title) + '<small>' + fmt(c.amount) + ' раз в ' + days + ' дн. · подпись: ' + esc(c.signature || '—') + ' · ' + dt(c.created_at) + '</small></div>' +
                (S.owner ? '<div class="bk-uq-a"><button class="bk-mini go" data-act="u-approve" data-id="' + c.id + '">✅ Одобрить</button><button class="bk-mini red" data-act="u-decline" data-id="' + c.id + '">❌ Отклонить</button></div>' : '') + '</div>';
        }).join('') + '</div>';
    }

    // ── подключение к сайту ────────────────────────────────────────────────
    function init() {
        if (!$('tab-bank')) return;
        $('tab-bank').addEventListener('click', onClick);
        var orig = window.switchTab;
        window.switchTab = function (tab, h) { orig.apply(this, arguments); if (tab === 'bank') open(); };
        if (/^#bank/.test(location.hash)) { try { switchTab('bank', false); } catch (e) {} }
        // вход/выход пользователя — перерисовать
        setInterval(function () {
            var tab = $('tab-bank'); if (!tab) return;
            var was = $('bank-app').style.display !== 'none';
            var now = applyAuth();
            if (!now && was) { S = null; staffView = null; }
        }, 2000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
