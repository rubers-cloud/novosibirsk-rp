// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — flags_ui.js
//  «Управление разделами» (бывш. «Экстренное отключение»), только для Владельца/Зама.
//  • любой раздел / услуга / функцию банка можно: включить, «Скоро», «Техработы», скрыть
//  • отключение «на время»: 15 мин … неделя, либо свои даты «с» и «до» (по истечении раздел сам включается)
//  • массовые действия, поиск, сводка «что отключено сейчас» с обратным отсчётом
//  Подключается в index.html ПОСЛЕ app.js. Данные кладёт в siteFlags.tabs / siteFlags.services.
// ═══════════════════════════════════════════════
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

    var GROUPS = [
        { kind: 'tabs', title: '🧭 Разделы сайта (вкладки в меню)', items: [
            ['portal', '🏛️', 'Городской портал'], ['rules', '📋', 'Правила'], ['news', '📰', 'Новости'],
            ['chat', '💬', 'Чаты'], ['bank', '🏦', 'Банк'], ['profile', '👤', 'Профиль']] },
        { kind: 'services', title: '🏛️ Услуги портала', items: [
            ['passport', '🪪', 'Паспорт'], ['medbook', '🏥', 'Мед. книжка'], ['license', '🔫', 'Лицензия на оружие'],
            ['driving-license', '🚗', 'Права на вождение'], ['faction-join', '🏛️', 'Вступить во фракцию'], ['court', '⚖️', 'Подать в суд'],
            ['government', '📋', 'Обращение в Правительство'], ['lawyer', '👨‍⚖️', 'К адвокату'], ['home', '🏠', 'Дома'],
            ['credit', '💳', 'Кредиты (заявка)'], ['utility', '🏙️', 'Коммуналка (договор с городом)'], ['opg-mafia', '💀', 'ОПГ / Мафия']] },
        { kind: 'services', title: '🗳️ Обращения к администрации', items: [
            ['vote-no-confidence', '🔴', 'Вотум недоверия'], ['vote-confidence', '🟢', 'Вотум доверия'], ['complaint', '⚠️', 'Жалоба'], ['praise', '👍', 'Похвала']] },
        { kind: 'services', title: '🏦 Функции банка', items: [
            ['bank-transfer', '💸', 'Переводы'], ['bank-loan', '💳', 'Кредиты (в банке)'], ['bank-card', '🪪', 'Заказ карт'],
            ['bank-property', '🏠', 'Недвижимость'], ['bank-contract', '📑', 'Договоры и аренда']] },
        { kind: 'services', title: '🏠 Главная страница', items: [['team', '👥', 'Блок «Команда»']] }
    ];
    var STATES = [['on', '🟢 Включено'], ['soon', '🚧 Скоро'], ['maintenance', '🛠️ Техработы'], ['off', '⚫ Скрыто']];
    var DURS = [[0, 'Бессрочно'], [15, '15 минут'], [30, '30 минут'], [60, '1 час'], [180, '3 часа'], [360, '6 часов'], [720, '12 часов'], [1440, 'Сутки'], [4320, '3 дня'], [10080, 'Неделя'], ['custom', 'Свои даты…']];

    var edits = { tabs: {}, services: {} };   // key → {s, dur, from, until, orig}
    var selected = {};                         // 'kind:key' → true
    var filter = '';
    var inited = false;

    // ── вспомогательное ────────────────────────────────────────────────────
    function toLocalInput(iso) {
        if (!iso) return '';
        var d = new Date(iso); if (isNaN(d)) return '';
        var p = function (n) { return String(n).padStart(2, '0'); };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
    }
    function left(iso) {
        var ms = new Date(iso).getTime() - Date.now(); if (isNaN(ms)) return '';
        if (ms <= 0) return 'истекло';
        var m = Math.round(ms / 60000);
        if (m < 60) return 'ещё ' + m + ' мин';
        if (m < 1440) return 'ещё ' + Math.floor(m / 60) + ' ч ' + (m % 60) + ' мин';
        return 'ещё ' + Math.floor(m / 1440) + ' дн ' + Math.floor((m % 1440) / 60) + ' ч';
    }
    function fromSaved(v) {
        if (v === false) return { s: 'off', dur: 0 };
        if (v && typeof v === 'object') {
            return { s: v.s || 'on', dur: 'keep', from: v.from || '', until: v.until || '', orig: v };
        }
        return { s: (v === true || v === undefined || v === null) ? 'on' : v, dur: 0 };
    }
    function load() {
        var f = window.siteFlags || {};
        edits = { tabs: {}, services: {} };
        GROUPS.forEach(function (g) {
            g.items.forEach(function (it) { edits[g.kind][it[0]] = fromSaved((f[g.kind] || {})[it[0]]); });
        });
        // ключи, которых нет в списке (например добавленные позже) — не теряем
        ['tabs', 'services'].forEach(function (k) {
            Object.keys(f[k] || {}).forEach(function (key) { if (!edits[k][key]) edits[k][key] = fromSaved(f[k][key]); });
        });
    }

    // ── сборка значения для сохранения ─────────────────────────────────────
    window.collectFlagsUi = function () {
        var out = { tabs: {}, services: {} };
        ['tabs', 'services'].forEach(function (kind) {
            Object.keys(edits[kind]).forEach(function (key) {
                var e = edits[kind][key];
                if (e.s === 'on') { out[kind][key] = 'on'; return; }
                if (e.dur === 0 || e.dur === undefined) { out[kind][key] = e.s; return; }
                if (e.dur === 'keep') { out[kind][key] = e.orig ? Object.assign({}, e.orig, { s: e.s }) : e.s; return; }
                if (e.dur === 'custom') {
                    var fr = e.from ? new Date(e.from).toISOString() : null, un = e.until ? new Date(e.until).toISOString() : null;
                    out[kind][key] = (fr || un) ? { s: e.s, from: fr, until: un } : e.s; return;
                }
                out[kind][key] = { s: e.s, from: null, until: new Date(Date.now() + Number(e.dur) * 60000).toISOString() };
            });
        });
        return out;
    };

    // ── отрисовка ──────────────────────────────────────────────────────────
    function rowHtml(kind, it) {
        var key = it[0], e = edits[kind][key], sk = kind + ':' + key;
        if (filter && (it[2] + ' ' + key).toLowerCase().indexOf(filter) < 0) return '';
        var stateSel = STATES.map(function (s) { return '<option value="' + s[0] + '"' + (e.s === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('');
        var durs = (e.dur === 'keep' ? [['keep', 'Оставить: ' + (e.until ? 'до ' + new Date(e.until).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'по расписанию')]] : []).concat(DURS);
        var durSel = durs.map(function (d) { return '<option value="' + d[0] + '"' + (String(e.dur) === String(d[0]) ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('');
        var timeRow = e.s !== 'on' ? '<select class="fl-dur" data-k="' + sk + '">' + durSel + '</select>' : '';
        var custom = (e.s !== 'on' && e.dur === 'custom') ? '<div class="fl-custom"><label>с<input type="datetime-local" data-k="' + sk + '" data-f="from" value="' + toLocalInput(e.from) + '"></label><label>до<input type="datetime-local" data-k="' + sk + '" data-f="until" value="' + toLocalInput(e.until) + '"></label></div>' : '';
        var timer = (e.s !== 'on' && e.until) ? '<span class="fl-left" title="Когда раздел включится сам">⏱ ' + left(e.until) + '</span>' : '';
        return '<div class="fl-row st-' + e.s + '"><label class="fl-chk"><input type="checkbox" data-sel="' + sk + '"' + (selected[sk] ? ' checked' : '') + '></label>' +
            '<div class="fl-name"><i>' + it[1] + '</i><b>' + esc(it[2]) + '</b></div>' +
            '<div class="fl-ctl"><select class="fl-state" data-k="' + sk + '">' + stateSel + '</select>' + timeRow + timer + '</div>' + custom + '</div>';
    }

    function summaryHtml() {
        var f = window.siteFlags || {}, rows = [];
        GROUPS.forEach(function (g) {
            g.items.forEach(function (it) {
                var v = (f[g.kind] || {})[it[0]];
                var st = (typeof window.flagStatus === 'function') ? window.flagStatus(v) : 'on';
                if (st === 'on') return;
                var raw = (v && typeof v === 'object') ? v : null;
                rows.push('<span class="fl-pill st-' + st + '">' + it[1] + ' ' + esc(it[2]) + ' — ' + ({ soon: 'Скоро', maintenance: 'Техработы', off: 'Скрыто' }[st] || st) + (raw && raw.until ? ' · ' + left(raw.until) : '') + '</span>');
            });
        });
        var m = f.maintenance;
        if (m && m.active && !(m.until && Date.now() >= new Date(m.until).getTime())) rows.unshift('<span class="fl-pill st-off">🚨 ВЕСЬ САЙТ ОСТАНОВЛЕН' + (m.until ? ' · ' + left(m.until) : '') + '</span>');
        return rows.length ? '<div class="fl-sum"><b>Сейчас ограничено:</b> ' + rows.join('') + '</div>' : '<div class="fl-sum ok">✅ Сейчас всё работает в обычном режиме</div>';
    }

    function render() {
        var host = $('flags-ui'); if (!host) return;
        if (!inited) { load(); inited = true; }
        var bulkState = STATES.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('');
        var bulkDur = DURS.filter(function (d) { return d[0] !== 'custom'; }).map(function (d) { return '<option value="' + d[0] + '">' + d[1] + '</option>'; }).join('');
        var html = '<div id="fl-summary">' + summaryHtml() + '</div>' +
            '<div class="fl-bulk"><div class="fl-bulk-t">⚡ Массовые действия</div>' +
            '<div class="fl-bulk-r"><button type="button" class="fl-btn" data-a="all">Выбрать всё</button><button type="button" class="fl-btn" data-a="none">Снять выбор</button>' +
            '<select id="fl-b-state">' + bulkState.replace('value="on"', 'value="on"') + '</select><select id="fl-b-dur">' + bulkDur + '</select>' +
            '<button type="button" class="fl-btn go" data-a="apply">Применить к выбранным</button></div>' +
            '<div class="fl-bulk-r"><button type="button" class="fl-btn" data-a="open-all">🟢 Открыть всё</button><button type="button" class="fl-btn" data-a="svc-maint">🛠️ Все услуги → Техработы</button><button type="button" class="fl-btn" data-a="tabs-soon">🚧 Все вкладки → Скоро</button></div>' +
            '<input id="fl-filter" class="fl-search" placeholder="🔍 Найти раздел или услугу…" value="' + esc(filter) + '"></div>';
        GROUPS.forEach(function (g) {
            var rows = g.items.map(function (it) { return rowHtml(g.kind, it); }).join('');
            if (rows) html += '<div class="fl-group"><div class="fl-gt">' + g.title + '</div>' + rows + '</div>';
        });
        html += '<div class="fl-foot"><div class="fl-note">Изменения применяются после нажатия «Сохранить». Владелец и Зам. Владельца всегда видят сайт полностью — ограничения действуют на обычных игроков. Когда срок «на время» истекает, раздел включается сам.</div><button type="button" class="fl-save" data-a="save">💾 Сохранить</button></div>';
        var focus = document.activeElement && document.activeElement.id === 'fl-filter';
        host.innerHTML = html;
        if (focus) { var f2 = $('fl-filter'); f2.focus(); f2.setSelectionRange(f2.value.length, f2.value.length); }
    }
    window.renderFlagsUi = function () { inited = false; render(); };
    window.renderFlagsCountdown = function () { var s = $('fl-summary'); if (s) s.innerHTML = summaryHtml(); };

    // ── события ────────────────────────────────────────────────────────────
    function applyTo(keys, state, dur) {
        keys.forEach(function (sk) {
            var p = sk.split(':'), e = edits[p[0]] && edits[p[0]][p[1]]; if (!e) return;
            e.s = state; e.dur = state === 'on' ? 0 : (dur === 'custom' ? 'custom' : (isNaN(Number(dur)) ? dur : Number(dur)));
            if (state === 'on') { e.from = ''; e.until = ''; e.orig = null; }
        });
    }
    function allKeys() { var out = []; GROUPS.forEach(function (g) { g.items.forEach(function (it) { out.push(g.kind + ':' + it[0]); }); }); return out; }

    function onChange(ev) {
        var t = ev.target;
        if (t.dataset.sel) { selected[t.dataset.sel] = t.checked; return; }
        if (t.classList.contains('fl-state')) {
            var p = t.dataset.k.split(':'), e = edits[p[0]][p[1]]; e.s = t.value;
            if (e.s === 'on') { e.dur = 0; e.from = e.until = ''; e.orig = null; } else if (e.dur === undefined) e.dur = 0;
            render(); return;
        }
        if (t.classList.contains('fl-dur')) {
            var q = t.dataset.k.split(':'), e2 = edits[q[0]][q[1]];
            e2.dur = (t.value === 'custom' || t.value === 'keep') ? t.value : Number(t.value);
            if (t.value !== 'keep' && t.value !== 'custom') e2.orig = null;
            render(); return;
        }
        if (t.dataset.f) {
            var r = t.dataset.k.split(':'); edits[r[0]][r[1]][t.dataset.f] = t.value; return;
        }
    }
    function onClick(ev) {
        var b = ev.target.closest('[data-a]'); if (!b) return;
        var a = b.dataset.a;
        if (a === 'all') { allKeys().forEach(function (k) { selected[k] = true; }); render(); }
        else if (a === 'none') { selected = {}; render(); }
        else if (a === 'apply') {
            var keys = Object.keys(selected).filter(function (k) { return selected[k]; });
            if (!keys.length) return (typeof notify === 'function') && notify('Отметьте галочками, что изменить', false);
            applyTo(keys, $('fl-b-state').value, $('fl-b-dur').value); render();
            if (typeof notify === 'function') notify('Применено к ' + keys.length + ' — не забудьте нажать «Сохранить»');
        }
        else if (a === 'open-all') { applyTo(allKeys(), 'on', 0); render(); }
        else if (a === 'svc-maint') { applyTo(allKeys().filter(function (k) { return k.indexOf('services:') === 0 && k !== 'services:team'; }), 'maintenance', $('fl-b-dur') ? $('fl-b-dur').value : 0); render(); }
        else if (a === 'tabs-soon') { applyTo(allKeys().filter(function (k) { return k.indexOf('tabs:') === 0 && k !== 'tabs:profile'; }), 'soon', $('fl-b-dur') ? $('fl-b-dur').value : 0); render(); }
        else if (a === 'save') { if (typeof window.saveOwnerSettings === 'function') window.saveOwnerSettings().then(function () { inited = false; render(); }); }
    }

    function init() {
        var host = $('flags-ui'); if (!host || host.dataset.bound) return; host.dataset.bound = '1';
        host.addEventListener('change', onChange);
        host.addEventListener('click', onClick);
        host.addEventListener('input', function (ev) { if (ev.target.id === 'fl-filter') { filter = ev.target.value.trim().toLowerCase(); render(); } });
        render();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
    setInterval(init, 2000);
})();
