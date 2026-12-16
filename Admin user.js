// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — admin_user.js
//  Клик по игроку в таблице «Все пользователи» открывает его профиль «глазами администратора»:
//  вся информация об аккаунте (данные, заявки, банк) + управление (роль, фракция, Discord, о себе,
//  ник, пароль, бан, сообщение, удаление). Права проверяет сервер: нельзя менять тех, кто равен вам
//  или выше по рангу. Подключается в index.html ПОСЛЕ app.js.
// ═══════════════════════════════════════════════
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var fmtDate = function (s) { return s ? new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'; };
    var eur = function (n) { return Number(n || 0).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; };
    var TYPES = { passport: '🪪 Паспорт', medbook: '🏥 Мед. книжка', license: '🔫 Лицензия', driving_license: '🚗 Права', 'driving-license': '🚗 Права', faction_join: '🏛️ Вступление во фракцию', 'faction-join': '🏛️ Вступление во фракцию', court: '⚖️ Суд', government: '📋 Правительство', lawyer: '👨‍⚖️ Адвокат', appeal: '🗳️ Обращение', home_purchase: '🏠 Дом', home: '🏠 Дом', credit: '💳 Кредит', opg_create: '💀 Создание ОПГ', opg_join: '💀 Вступление в ОПГ', mafia_create: '🤵 Создание Мафии', mafia_join: '🤵 Вступление в Мафию' };
    var STATUS = { pending: ['На рассмотрении', 'wait'], approved: ['Одобрено', 'ok'], rejected: ['Отклонено', 'bad'] };

    var cur = null;   // {user, requests, bank, temp}

    function rights(u) {
        var v = window.currentUser; if (!v || !u) return 'none';
        if (v.id === u.id) return 'self';
        var vr = rankIndex(v.role), tr = rankIndex(u.role);
        if (vr > tr) return 'full';
        if (v.role === 'Главный Владелец' && u.role !== 'Главный Владелец') return 'full';
        return 'view';
    }

    async function fetchUser(id) {
        var r = await db('users?id=eq.' + id + '&select=id,username,discord_id,role,faction,bio,banned,ban_reason,last_login,created_at');
        return Array.isArray(r) ? r[0] : null;
    }
    async function fetchRequests(id) {
        try { var r = await db('requests?user_id=eq.' + id + '&select=id,type,status,created_at&order=created_at.desc&limit=12'); return Array.isArray(r) ? r : []; } catch (e) { return []; }
    }
    async function fetchBank(id) {
        try {
            var res = await fetch(SUPABASE_URL + '/functions/v1/site-bank', { method: 'POST', headers: H, body: JSON.stringify({ action: 'staffAccount', token: window._siteToken, userId: id }) });
            var d = await res.json().catch(function () { return {}; });
            return res.ok ? d : { error: d.error || 'недоступно' };
        } catch (e) { return { error: 'нет связи с банком' }; }
    }

    // ── разметка ────────────────────────────────────────────────────────────
    function bankHtml(b) {
        if (!b) return '<div class="au-muted">Загрузка…</div>';
        if (b.error) return '<div class="au-muted">Банк недоступен: ' + esc(b.error) + '</div>';
        if (!b.account) return '<div class="au-muted">Банк недоступен: нет данных по счёту</div>';
        var a = b.account, debt = (b.loans || []).filter(function (l) { return l.status === 'active' || l.status === 'defaulted'; }).reduce(function (t, l) { return t + Number(l.remaining); }, 0);
        var ct = (b.contracts || []).filter(function (c) { return c.status === 'active'; }).length;
        return '<div class="au-bank"><div class="au-bal">' + eur(a.balance) + '<span class="au-tag ' + (a.status === 'frozen' ? 'bad' : 'ok') + '">' + (a.status === 'frozen' ? 'Заблокирован' : 'Активен') + '</span></div>' +
            '<div class="au-kv"><span>Счёт</span><b>' + esc(a.iban) + '</b></div><div class="au-kv"><span>Карты</span><b>' + (b.cards || []).length + ' (' + (b.cards || []).filter(function (c) { return c.status === 'active'; }).length + ' активных)</b></div>' +
            '<div class="au-kv"><span>Долг по кредитам</span><b>' + eur(debt) + '</b></div><div class="au-kv"><span>Недвижимость</span><b>' + (b.owned || []).length + '</b></div><div class="au-kv"><span>Действующих договоров</span><b>' + ct + '</b></div>' +
            '<button class="au-btn" data-au="bank">🏦 Открыть в панели банка</button></div>';
    }

    function reqHtml(list) {
        if (!list.length) return '<div class="au-muted">Заявок нет</div>';
        return list.map(function (r) {
            var st = STATUS[r.status] || [r.status, 'wait'];
            return '<div class="au-req"><span>' + esc(TYPES[r.type] || r.type) + '</span><span class="au-tag ' + st[1] + '">' + st[0] + '</span><small>' + fmtDate(r.created_at) + '</small></div>';
        }).join('');
    }

    function render() {
        var ov = $('au-ov'); if (!ov || !cur) return;
        var u = cur.user, rt = rights(u), edit = rt === 'full' || rt === 'self', full = rt === 'full';
        var roleOpts = ADMIN_RANKS.map(function (r) { return '<option value="' + esc(r) + '"' + (u.role === r ? ' selected' : '') + '>' + esc(r) + '</option>'; }).join('');
        var facOpts = ALL_FACTIONS.map(function (f) { var v = f === '—' ? '' : f; return '<option value="' + esc(v) + '"' + ((u.faction || '') === v ? ' selected' : '') + '>' + esc(f) + '</option>'; }).join('');
        var letter = esc((u.username || '?')[0].toUpperCase());
        ov.querySelector('.au-box').innerHTML =
            '<button class="au-x" data-au="close">✕</button>' +
            '<div class="au-head"><div class="au-av">' + letter + '</div><div class="au-hd"><h2>' + esc(u.username) + (u.banned ? ' <span class="au-tag bad">ЗАБАНЕН</span>' : '') + '</h2>' +
            '<div class="au-badges"><span class="au-tag role">' + esc(u.role || 'Пользователь') + '</span>' + (u.faction ? '<span class="au-tag fac">' + esc(u.faction) + '</span>' : '') + '<span class="au-muted">ID ' + u.id + (rt === 'self' ? ' · это вы' : '') + '</span></div>' +
            (u.banned && u.ban_reason ? '<div class="au-ban">Причина бана: ' + esc(u.ban_reason) + '</div>' : '') + '</div></div>' +
            (rt === 'view' ? '<div class="au-note">👁 Просмотр: изменять данные игрока того же или более высокого ранга нельзя.</div>' : '') +
            (cur.temp ? '<div class="au-temp">🔑 Новый временный пароль: <code>' + esc(cur.temp) + '</code> <button class="au-mini" data-au="copy">копировать</button><small>Сообщите его игроку лично — он больше нигде не показывается.</small></div>' : '') +
            '<div class="au-grid">' +
            '<section><h4>📋 Аккаунт</h4>' +
            '<label>Роль</label><select id="au-role"' + (full ? '' : ' disabled') + '>' + roleOpts + '</select>' +
            '<label>Фракция</label><select id="au-faction"' + (full ? '' : ' disabled') + '>' + facOpts + '</select>' +
            '<label>Discord юзернейм</label><div class="au-row"><input id="au-discord" value="' + esc(u.discord_id || '') + '" placeholder="не указан"' + (edit ? '' : ' disabled') + '><button class="au-mini" data-au="chk">Проверить</button></div><div id="au-chk" class="au-muted"></div>' +
            '<label>О себе</label><textarea id="au-bio" rows="3" maxlength="300"' + (edit ? '' : ' disabled') + '>' + esc(u.bio || '') + '</textarea>' +
            (edit ? '<button class="au-btn go" data-au="save">💾 Сохранить изменения</button>' : '') +
            '<div class="au-kv"><span>Аккаунт создан</span><b>' + fmtDate(u.created_at) + '</b></div><div class="au-kv"><span>Последний вход</span><b>' + fmtDate(u.last_login) + '</b></div><div class="au-kv"><span>Пароль</span><b>🔒 хэш (не показывается)</b></div></section>' +
            '<section><h4>🏦 Банк</h4>' + bankHtml(cur.bank) + '<h4 style="margin-top:18px">📄 Последние заявки</h4><div class="au-reqs">' + reqHtml(cur.requests) + '</div></section></div>' +
            (full ? '<div class="au-actions"><h4>⚙️ Действия администратора</h4>' +
                '<button class="au-btn" data-au="rename">✏️ Сменить ник</button><button class="au-btn" data-au="reset">🔑 Сбросить пароль</button><button class="au-btn" data-au="msg">📢 Отправить сообщение</button>' +
                '<button class="au-btn warn" data-au="ban">' + (u.banned ? '♻️ Разбанить' : '🔨 Забанить') + '</button><button class="au-btn bad" data-au="del">🗑 Удалить аккаунт</button></div>' : '');
    }

    async function load(id) {
        var ov = $('au-ov');
        if (!ov) { ov = document.createElement('div'); ov.id = 'au-ov'; ov.className = 'au-ov'; ov.innerHTML = '<div class="au-box"><div class="au-muted" style="padding:40px;text-align:center">Загрузка профиля…</div></div>'; document.body.appendChild(ov); ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); }); ov.addEventListener('click', onClick); }
        var u = await fetchUser(id);
        if (!u) { close(); return notify('Игрок не найден', false); }
        cur = { user: u, requests: [], bank: null, temp: cur && cur.user && cur.user.id === id ? cur.temp : null };
        render();
        Promise.all([fetchRequests(id), fetchBank(id)]).then(function (r) { if (!cur || cur.user.id !== id) return; cur.requests = r[0]; cur.bank = r[1]; render(); });
    }
    function close() { var ov = $('au-ov'); if (ov) ov.remove(); cur = null; }
    function reloadTable() { if (typeof window.loadUsersTable === 'function') window.loadUsersTable(); }

    // ── действия ────────────────────────────────────────────────────────────
    async function act(a) {
        if (!cur) return; var u = cur.user, id = u.id;
        try {
            if (a === 'close') return close();
            if (a === 'copy') { try { await navigator.clipboard.writeText(cur.temp); notify('Пароль скопирован'); } catch (e) {} return; }
            if (a === 'bank') { close(); if (window.NRPBank && NRPBank.openStaffUser) NRPBank.openStaffUser(id); else navigateTo('bank'); return; }
            if (a === 'chk') {
                var name = ($('au-discord').value || '').trim(); var box = $('au-chk');
                if (!name) { box.textContent = '⚠️ Юзернейм не указан'; return; } box.textContent = 'Проверка…';
                var res = await fetch(SUPABASE_URL + '/functions/v1/assign-discord-role', { method: 'POST', headers: H, body: JSON.stringify({ discordUsername: name, checkOnly: true }) });
                var d = await res.json().catch(function () { return {}; });
                box.innerHTML = res.ok && d.found ? '<span style="color:#4ade80">✅ Есть на Discord-сервере</span>' : '<span style="color:#f87171">❌ Не найден на сервере' + (d.error ? ' — ' + esc(d.error) : '') + '</span>';
                return;
            }
            if (a === 'save') {
                var role = $('au-role').value, fac = $('au-faction').value, ds = $('au-discord').value.trim().replace(/^@/, ''), bio = $('au-bio').value, n = 0;
                if (!$('au-role').disabled && role !== u.role) { await callSiteApi('changeRole', { id: id, role: role }); n++; }
                if (!$('au-faction').disabled && fac !== (u.faction || '')) { await callSiteApi('changeFaction', { id: id, faction: fac }); n++; }
                if (ds !== (u.discord_id || '') || bio !== (u.bio || '')) { await callSiteApi('adminUpdateUser', { id: id, discord_id: ds, bio: bio }); n++; }
                notify(n ? 'Изменения сохранены' : 'Ничего не изменилось'); if (n) { reloadTable(); await load(id); } return;
            }
            if (a === 'rename') {
                var next = prompt('Новый ник для «' + u.username + '»:', u.username); if (!next || next.trim() === u.username) return;
                await callSiteApi('renameUser', { current: u.username, next: next.trim() }); notify('Ник изменён'); reloadTable(); await load(id); return;
            }
            if (a === 'reset') {
                if (!confirm('Сбросить пароль «' + u.username + '»? Все его текущие входы будут завершены.')) return;
                var r = await callSiteApi('resetPassword', { id: id }); cur.temp = r.tempPassword; render(); return;
            }
            if (a === 'msg') {
                var text = prompt('Сообщение для «' + u.username + '» (придёт уведомлением в профиле):', ''); if (!text || !text.trim()) return;
                await callSiteApi('broadcast', { username: u.username, text: text.trim() }); notify('Сообщение отправлено'); return;
            }
            if (a === 'ban') {
                var ban = !u.banned, reason = '';
                if (ban) { reason = prompt('Причина бана «' + u.username + '»:', ''); if (reason === null) return; } else if (!confirm('Разбанить «' + u.username + '»?')) return;
                await callSiteApi('banUser', { id: id, ban: ban, reason: reason }); notify(ban ? 'Игрок забанен' : 'Игрок разбанен'); reloadTable(); await load(id); return;
            }
            if (a === 'del') {
                if (!confirm('Удалить аккаунт «' + u.username + '» НАВСЕГДА? Это нельзя отменить.')) return;
                await callSiteApi('deleteUser', { id: id }); notify('Аккаунт удалён'); close(); reloadTable(); return;
            }
        } catch (e) { notify('Не удалось: ' + (e.message || 'ошибка'), false); }
    }
    function onClick(e) { var b = e.target.closest('[data-au]'); if (b) act(b.dataset.au); }

    // клик по строке таблицы игроков
    document.addEventListener('click', function (e) {
        var tr = e.target.closest && e.target.closest('#users-table-body tr[data-uid]'); if (!tr) return;
        if (e.target.closest('button, select, a, input, option, label')) return;
        load(Number(tr.dataset.uid));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.openAdminUser = load;
})();
