// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — bank.js (вкладка «Банк»)
//  Подключается в index.html ПОСЛЕ app.js:  <script src="bank.js"></script>
//  Работает через Edge Function site-bank. Деньги в €.
// ═══════════════════════════════════════════════
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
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
        admin_add: ['➕', 'Начисление банка'], admin_remove: ['➖', 'Списание банка'], bonus: ['🎁', 'Бонус']
    };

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
    function cardHtml(c, owner, staff) {
        var blocked = c.status === 'blocked';
        var btns = staff
            ? '<button class="bk-mini" data-act="s-card" data-op="' + (blocked ? 'unblock' : 'block') + '" data-id="' + c.id + '">' + (blocked ? '🔓 Разблокировать' : '🔒 Заблокировать') + '</button><button class="bk-mini red" data-act="s-card" data-op="delete" data-id="' + c.id + '">🗑</button>'
            : '<button class="bk-mini" data-act="card-toggle" data-id="' + c.id + '">' + (blocked ? '🔓 Разблокировать' : '🔒 Заблокировать') + '</button>';
        return '<div class="bk-card-wrap"><div class="bk-card tier-' + esc(c.tier) + (blocked ? ' blocked' : '') + '">' +
            '<div class="bk-card-top"><span>NOVOSIBIRSK BANK</span><span class="bk-chip"></span></div>' +
            '<div class="bk-card-num">' + cardNum(c.number) + '</div>' +
            '<div class="bk-card-bot"><span>' + esc(String(owner || '').toUpperCase()) + '</span><span>' + esc(c.tier.toUpperCase()) + '</span></div>' +
            (blocked ? '<div class="bk-card-lock">🔒 ЗАБЛОКИРОВАНА' + (c.blocked_by === 'staff' ? ' БАНКОМ' : '') + '</div>' : '') +
            '</div><div class="bk-card-btns">' + btns + '</div></div>';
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
                : '<button class="bk-mini" data-act="sell" data-id="' + p.id + '" data-price="' + p.price + '">Продать за ' + fmt(p.price * sell / 100) + '</button>';
            return '<div class="bk-prop owned"><div class="bk-prop-e">' + esc(p.emoji) + '</div><div class="bk-prop-b"><b>' + esc(p.title) + '</b><small>' + esc(p.description) + '</small></div><div class="bk-prop-a"><span>' + fmt(p.price) + '</span>' + act + '</div></div>';
        }).join('') : '<div class="bk-empty">У вас пока нет недвижимости</div>';
        var list = (s.listings || []).filter(function (p) { return staff ? true : !p.owner_id; }).map(function (p) {
            var act;
            if (staff) act = (p.owner_id ? '<span class="bk-tag mute">занято</span>' : '<button class="bk-mini" data-act="s-assign" data-id="' + p.id + '">Выдать игроку</button><button class="bk-mini red" data-act="s-prop" data-op="remove" data-id="' + p.id + '">Удалить</button>');
            else act = '<button class="bk-mini go" data-act="buy" data-id="' + p.id + '" data-title="' + esc(p.title) + '" data-price="' + p.price + '">Купить</button>';
            return '<div class="bk-prop"><div class="bk-prop-e">' + esc(p.emoji) + '</div><div class="bk-prop-b"><b>' + esc(p.title) + '</b><small>' + esc(p.description) + '</small></div><div class="bk-prop-a"><span>' + fmt(p.price) + '</span>' + act + '</div></div>';
        }).join('') || '<div class="bk-empty">Сейчас нет объектов в продаже</div>';
        return '<h4 class="bk-h">Моё имущество</h4>' + mine + '<h4 class="bk-h">В продаже</h4>' + list;
    }

    // ── рендер: вкладка игрока ─────────────────────────────────────────────
    function renderMe() {
        var s = S, a = s.account, frozen = a.status === 'frozen';
        var debt = s.loans.filter(function (l) { return l.status === 'active' || l.status === 'defaulted'; }).reduce(function (t, l) { return t + Number(l.remaining); }, 0);
        var tabs = [['history', '📄 История'], ['loans', '💳 Кредиты'], ['props', '🏠 Недвижимость'], ['discord', '🤖 Discord']];
        var body = panel === 'history' ? historyHtml(s) : panel === 'loans' ? ('<div class="bk-note">Ставка ' + s.config.loan_rate + '% · до ' + fmt(s.config.loan_max) + ' · не более ' + s.config.loan_max_active + ' активных. Деньги приходят мгновенно, платежи списываются автоматически раз в ' + (s.config.loan_interval_hours === 24 ? 'сутки' : s.config.loan_interval_hours + ' ч') + '.</div>' + loansHtml(s, false)) :
            panel === 'props' ? propsHtml(s, false) :
            '<div class="bk-discord"><div class="bk-d-ico">🤖</div><div><b>Discord подключён автоматически</b><p>Ваш Discord-юзернейм: <code>' + esc(s.discord.username) + '</code> — он ставится при регистрации, вводить ничего не нужно.</p>' +
            '<p>В Discord-сервере доступны команды бота: <code>/balance</code> — баланс, <code>/statement</code> — операции, <code>/loans</code> — кредиты, <code>/transfer</code> — перевод. Баланс там тот же, что и на сайте.</p></div></div>';
        $('bank-me').innerHTML =
            (frozen ? '<div class="bk-alert">🔒 Ваш счёт заблокирован банком' + (a.frozen_reason ? ': ' + esc(a.frozen_reason) : '') + '. Операции недоступны.</div>' : '') +
            '<div class="bk-hero"><div class="bk-balance"><span class="bk-lbl">Баланс</span><div class="bk-amount">' + fmt(a.balance) + '</div>' +
            '<div class="bk-sub"><span>Счёт <code>' + esc(a.iban) + '</code></span><button class="bk-mini" data-act="copy" data-v="' + esc(a.iban) + '">копировать</button></div>' +
            '<div class="bk-stats"><div><small>Долг</small><b>' + fmt(debt) + '</b></div><div><small>Зарплата</small><b>' + fmt(s.salary.amount) + '</b></div><div><small>Следующая выплата</small><b>' + dt(s.salary.next) + '</b></div></div>' +
            '<div class="bk-actions"><button class="bk-btn" data-act="transfer">💸 Перевод</button><button class="bk-btn" data-act="loan">💳 Взять кредит</button><button class="bk-btn ghost" data-act="card-new">➕ Новая карта</button></div></div>' +
            '<div class="bk-cards">' + s.cards.map(function (c) { return cardHtml(c, s.user.username, false); }).join('') + '</div></div>' +
            '<div class="bk-tabs">' + tabs.map(function (t) { return '<button class="' + (panel === t[0] ? 'on' : '') + '" data-act="panel" data-p="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
            '<div class="bk-panel">' + body + '</div>';
    }

    // ── рендер: панель банка (для сотрудников) ─────────────────────────────
    function renderStaffShell() {
        if (!S || !S.staff) { $('bank-staff').innerHTML = ''; return; }
        $('bank-staff').innerHTML = '<div class="bk-staff"><div class="bk-staff-h"><span>🛡️ Панель банка</span><small>для сотрудников банка и администрации</small></div>' +
            '<div class="bk-search"><input id="bk-q" placeholder="🔍 Ник игрока…" autocomplete="off"><button class="bk-btn ghost" data-act="s-feed">📜 Все операции</button>' + (S.admin ? '<button class="bk-btn ghost" data-act="s-config">⚙️ Настройки банка</button>' : '') + '<button class="bk-btn ghost" data-act="s-newprop">🏗️ Новый объект</button></div>' +
            '<div id="bk-results"></div><div id="bk-manage"></div></div>';
        var t; $('bk-q').addEventListener('input', function () {
            clearTimeout(t); var q = this.value.trim();
            if (!q) { $('bk-results').innerHTML = ''; return; }
            t = setTimeout(async function () {
                var d = await run(function () { return api('staffSearch', { q: q }); }); if (!d) return;
                $('bk-results').innerHTML = d.users.map(function (u) {
                    return '<div class="bk-user" data-act="s-open" data-id="' + u.id + '"><b>' + esc(u.username) + '</b><small>' + esc(u.faction || u.role || '') + '</small><span>' + (u.account ? fmt(u.account.balance) + (u.account.status === 'frozen' ? ' 🔒' : '') : 'нет счёта') + '</span></div>';
                }).join('') || '<div class="bk-empty">Не найдено</div>';
            }, 250);
        });
    }

    function renderManage() {
        var s = staffView, el = $('bank-staff') && $('bk-manage'); if (!el || !s) return;
        var a = s.account, frozen = a.status === 'frozen';
        $('bk-manage').innerHTML = '<div class="bk-manage"><div class="bk-row"><h3>' + esc(s.user.username) + ' <small>' + esc(s.user.faction || s.user.role) + ' · Discord: ' + esc(s.discord.username) + '</small></h3><button class="bk-x" data-act="s-close">✕</button></div>' +
            '<div class="bk-balance mini"><div class="bk-amount">' + fmt(a.balance) + '</div><span class="bk-tag ' + (frozen ? 'bad' : 'ok') + '">' + (frozen ? 'Заблокирован' : 'Активен') + '</span><code>' + esc(a.iban) + '</code></div>' +
            '<div class="bk-actions wrap"><button class="bk-btn go" data-act="s-add">➕ Начислить</button><button class="bk-btn red" data-act="s-remove">➖ Списать</button>' +
            '<button class="bk-btn ghost" data-act="s-freeze" data-f="' + (frozen ? 0 : 1) + '">' + (frozen ? '🔓 Разблокировать счёт' : '🔒 Заблокировать счёт') + '</button>' +
            '<button class="bk-btn ghost" data-act="s-salary">💼 Зарплата: ' + (s.salary.custom ? fmt(s.salary.amount) : 'авто ' + fmt(s.salary.amount)) + '</button><button class="bk-btn ghost" data-act="s-issue">💳 Выпустить карту</button></div>' +
            '<div class="bk-cards">' + s.cards.map(function (c) { return cardHtml(c, s.user.username, true); }).join('') + '</div>' +
            '<h4 class="bk-h">Кредиты</h4>' + loansHtml(s, true) + '<h4 class="bk-h">Недвижимость</h4>' + propsHtml(s, true) + '<h4 class="bk-h">Операции</h4>' + historyHtml(s) + '</div>';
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
        } catch (e) { if (!silent) $('bank-me').innerHTML = '<div class="bk-alert">Не удалось загрузить банк: ' + esc(e.message) + '<br><small>Проверьте, что функция site-bank задеплоена и SQL 05_bank.sql выполнен.</small></div>'; }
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
        else if (act === 'card-new') { run(function () { return api('cardNew'); }, 'Новая карта выпущена').then(after); }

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
            modal('💳 Выпустить карту', '<label>Тип</label><select id="bk-f-tier"><option value="classic">Classic</option><option value="gold">Gold</option><option value="platinum">Platinum</option></select>',
                async function () { var r = await run(function () { return api('staffCardIssue', { userId: staffView.user.id, tier: val('bk-f-tier') }); }, 'Карта выпущена'); if (!r) return false; await after(); }, 'Выпустить');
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
                    '<label>Зарплата по фракциям, € (по строке: Фракция=сумма)</label><textarea id="cfg-fac" rows="7">' + Object.keys(fac).map(function (k) { return k + '=' + fac[k]; }).join('\n') + '</textarea>',
                    async function () {
                        var cfg = {}; ['start_balance', 'salary_base', 'salary_interval_hours', 'loan_rate', 'loan_max', 'loan_max_active', 'loan_interval_hours', 'loan_max_missed', 'sell_back_percent'].forEach(function (k) { cfg[k] = val('cfg-' + k); });
                        cfg.salary_by_faction = {}; $('cfg-fac').value.split('\n').forEach(function (ln) { var i = ln.lastIndexOf('='); if (i > 0 && ln.slice(i + 1).trim() !== '' && !isNaN(Number(ln.slice(i + 1)))) cfg.salary_by_faction[ln.slice(0, i).trim()] = Number(ln.slice(i + 1)); });
                        var r = await run(function () { return api('staffConfig', { config: cfg }); }, 'Настройки сохранены'); if (!r) return false; await after();
                    }, 'Сохранить');
            });
        }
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
