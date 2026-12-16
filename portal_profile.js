// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — portal_profile.js
//  Новый дизайн вкладок «Портал» и «Профиль».
//  Все существующие элементы (id, обработчики) сохраняются — скрипт их только
//  раскладывает по новым блокам, поэтому вся логика сайта работает как раньше.
//  Подключается в index.html ПОСЛЕ app.js.
// ═══════════════════════════════════════════════
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var store = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} };
    var mk = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

    // ───────────────────────── ПОРТАЛ ─────────────────────────
    var pend = { at: 0, uid: null, n: null, total: null };

    function portalMe() {
        var box = $('pt-me'); if (!box) return;
        var u = window.currentUser, html;
        if (u) {
            var letter = esc((u.username || '?')[0].toUpperCase());
            var av = $('profile-avatar-img'), hasAv = av && av.getAttribute('src') && av.style.display !== 'none';
            html = '<div class="pt-me-top"><div class="pt-av">' + (hasAv ? '<img src="' + esc(av.getAttribute('src')) + '" alt="">' : letter) + '</div>' +
                '<div><div class="pt-hi">Здравствуйте, ' + esc(u.username) + '!</div><div class="pt-role">' + esc(u.role || 'Игрок') + (u.faction ? ' · ' + esc(u.faction) : '') + '</div></div></div>' +
                '<div class="pt-stats"><div><b>' + (pend.n == null ? '…' : pend.n) + '</b><small>на рассмотрении</small></div><div><b>' + (pend.total == null ? '…' : pend.total) + '</b><small>всего заявок</small></div></div>' +
                '<div class="pt-me-btns"><button onclick="switchPortal(\'mydocs\')">📄 Мои документы</button><button onclick="navigateTo(\'profile\')">👤 Профиль</button></div>';
        } else {
            html = '<div class="pt-me-top"><div class="pt-av">🔒</div><div><div class="pt-hi">Вы не вошли</div><div class="pt-role">Войдите, чтобы подавать заявки</div></div></div>' +
                '<div class="pt-me-btns"><button class="on" onclick="openModal(\'auth\')">🔑 Войти / Регистрация</button></div>';
        }
        if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
        if (u && typeof db === 'function' && (pend.uid !== u.id || Date.now() - pend.at > 60000)) {
            pend.uid = u.id; pend.at = Date.now();
            db('requests?user_id=eq.' + u.id + '&select=status').then(function (r) {
                pend.total = r.length; pend.n = r.filter(function (x) { return x.status === 'pending'; }).length; box.dataset.h = '';
            }).catch(function () {});
        }
        if (!u) { pend.uid = null; pend.n = pend.total = null; }
    }

    function portalSearchInit() {
        var inp = $('pt-search'); if (!inp || inp.dataset.b) return; inp.dataset.b = '1';
        inp.addEventListener('input', function () {
            var q = inp.value.trim().toLowerCase(), any = false;
            document.querySelectorAll('#portal-services .pt-sec').forEach(function (sec) {
                var vis = 0;
                sec.querySelectorAll('.pt-tile').forEach(function (t) {
                    var ok = !q || t.textContent.toLowerCase().indexOf(q) >= 0;
                    t.style.display = ok ? '' : 'none'; if (ok) vis++;
                });
                sec.style.display = vis ? '' : 'none'; if (vis) any = true;
            });
            var qk = document.querySelector('#portal-services .pt-quick'); if (qk) qk.style.display = q ? 'none' : '';
            var em = $('pt-empty'); if (em) em.style.display = any || !q ? 'none' : '';
        });
    }

    // ───────────────────────── ПРОФИЛЬ ─────────────────────────
    var PANES = [['overview', '📋', 'Обзор'], ['data', '🪪', 'Мои данные'], ['actions', '⚡', 'Быстрые действия'], ['settings', '🎨', 'Оформление и безопасность']];
    var OWNER_LABELS = [['никнейм пользователю', '✏️ Смена ника'], ['Запросить смену', '📨 Запрос ника'], ['Состав администрации', '👥 Команда'], ['Управление ОПГ', '💀 ОПГ / Мафия'], ['Управление разделами', '🧯 Управление разделами'], ['Полная остановка', '🚨 Стоп сайта'], ['Опросник', '🗳️ Опрос']];
    var mgItems = [], active = null, activePane = null, built = false;

    function find(root, pred) { return Array.prototype.filter.call(root.children, pred)[0]; }
    var txt = function (n, len) { return (n.textContent || '').slice(0, len || 120); };

    function build() {
        var pu = $('profile-user'); if (!pu || $('pf-shell')) return;
        var main = find(pu, function (c) { return c.classList.contains('profile-card') && c.querySelector('.profile-avatar-big'); });
        if (!main) return;
        var theme = find(pu, function (c) { return c.classList.contains('profile-card') && txt(c).indexOf('Цвет темы') >= 0; });
        var quick = find(pu, function (c) { return c.classList.contains('profile-card') && txt(c).indexOf('Быстрые действия') >= 0; });
        var pass = find(pu, function (c) { return c.classList.contains('profile-card') && txt(c).indexOf('Сменить пароль') >= 0; });
        var logout = find(pu, function (c) { return c.tagName === 'BUTTON' && txt(c).indexOf('Выйти') >= 0; });
        var stats = find(pu, function (c) { return c.classList.contains('profile-stats-grid'); });
        var notif = $('profile-notifications');
        var idBlock = main.firstElementChild;                 // аватар + ник + бейджи (id сохраняются)

        var shell = mk('div', 'pf-shell'); shell.id = 'pf-shell';

        // обложка
        var cover = mk('div', 'pf-cover', '<div class="pf-banner"></div><div class="pf-cover-body"><div class="pf-id"></div><div class="pf-stats"></div></div>');
        cover.querySelector('.pf-id').appendChild(idBlock);
        if (stats) cover.querySelector('.pf-stats').appendChild(stats);
        shell.appendChild(cover);

        // раскладка: меню + содержимое
        var layout = mk('div', 'pf-layout');
        var side = mk('aside', 'pf-side'), nav = mk('nav', 'pf-nav'), main2 = mk('div', 'pf-main');
        side.appendChild(nav);
        var foot = mk('div', 'pf-side-foot'); side.appendChild(foot);
        if (logout) { logout.classList.add('pf-logout'); foot.appendChild(logout); }
        layout.appendChild(side); layout.appendChild(main2); shell.appendChild(layout);

        var panes = {};
        PANES.concat([['manage', '🛡️', 'Управление сайтом']]).forEach(function (p) {
            var pane = mk('section', 'pf-pane'); pane.dataset.pane = p[0]; panes[p[0]] = pane; main2.appendChild(pane);
        });

        // Обзор: заполненность + уведомления + быстрые ссылки
        panes.overview.appendChild(mk('div', 'pf-sec-h', '<h3>Добро пожаловать</h3><p>Короткая сводка по вашему аккаунту</p>'));
        panes.overview.appendChild(mk('div', 'pf-done', '')); panes.overview.lastChild.id = 'pf-done';
        panes.overview.appendChild(mk('div', 'pf-tiles',
            '<button onclick="navigateTo(\'bank\')"><i>🏦</i><b>Банк</b><small>Счёт и карты</small></button>' +
            '<button onclick="navigateTo(\'portal\');switchPortal(\'mydocs\')"><i>📄</i><b>Документы</b><small>Мои заявки</small></button>' +
            '<button onclick="navigateTo(\'chat\')"><i>💬</i><b>Чаты</b><small>Сообщения</small></button>' +
            '<button onclick="navigateTo(\'rules\')"><i>📋</i><b>Правила</b><small>Сервер</small></button>'));
        panes.overview.appendChild(mk('div', 'pf-sec-h', '<h3>🔔 Уведомления</h3><p>Ответы на заявки, платежи, объявления администрации</p>'));
        if (notif) panes.overview.appendChild(notif);

        // Мои данные
        panes.data.appendChild(mk('div', 'pf-sec-h', '<h3>Мои данные</h3><p>О себе, Discord и сведения об аккаунте</p>'));
        panes.data.appendChild(main);

        // Быстрые действия
        if (quick) { quick.classList.add('pf-quick'); panes.actions.appendChild(mk('div', 'pf-sec-h', '<h3>Быстрые действия</h3><p>Оформление документов и услуг в один клик</p>')); panes.actions.appendChild(quick); }

        // Оформление и безопасность
        panes.settings.appendChild(mk('div', 'pf-sec-h', '<h3>Оформление и безопасность</h3><p>Цвет сайта и смена пароля</p>'));
        if (theme) panes.settings.appendChild(theme);
        if (pass) panes.settings.appendChild(pass);

        // Управление сайтом: панели администрации
        var owner = $('owner-panel');
        panes.manage.appendChild(mk('div', 'pf-sec-h', '<h3>🛡️ Управление сайтом</h3><p>Инструменты администрации — выберите раздел</p>'));
        var sub = mk('div', 'pf-sub'); sub.id = 'pf-sub'; panes.manage.appendChild(sub);
        var simple = [['admin-users-panel', '👥 Игроки'], ['admin-discord-request-panel', '💬 Discord'], ['admin-banner-panel', '🎨 Баннер'], ['admin-server-banner-panel', '🟢 Сервер запущен']];
        simple.forEach(function (s) { var n = $(s[0]); if (n) { panes.manage.appendChild(n); mgItems.push({ label: s[1], node: n, owner: false }); } });
        if (owner) {
            panes.manage.appendChild(owner);
            Array.prototype.forEach.call(owner.children, function (c) {
                if (!c.classList.contains('profile-card')) return;
                var t = txt(c, 140), lab = null;
                OWNER_LABELS.forEach(function (o) { if (!lab && t.indexOf(o[0]) >= 0) lab = o[1]; });
                mgItems.push({ label: lab || '⚙️ Ещё', node: c, owner: true });
            });
        }

        pu.insertBefore(shell, pu.firstChild);
        // всё лишнее, что осталось вне оболочки (пустые разделители и т.п.), прячем
        Array.prototype.forEach.call(pu.children, function (c) { if (c !== shell) c.style.display = c.id && /^(admin-|owner-)/.test(c.id) ? c.style.display : 'none'; });

        activePane = store('nrp_pf2') || 'overview';
        built = true;
    }

    function pfTick() {
        var pu = $('profile-user'); if (!pu) return;
        if (!built) build();
        if (!built) return;

        // доступные панели управления (приложение само показывает их по ролям)
        var avail = mgItems.filter(function (it) { return (it.owner ? $('owner-panel') : it.node).style.display !== 'none'; });
        var hasManage = avail.length > 0;

        // меню слева
        var nav = document.querySelector('#pf-shell .pf-nav');
        var tabs = PANES.slice(); if (hasManage) tabs.push(['manage', '🛡️', 'Управление сайтом']);
        if (activePane === 'manage' && !hasManage) activePane = 'overview';
        var key = tabs.map(function (t) { return t[0]; }).join() + '|' + activePane;
        if (nav.dataset.k !== key) {
            nav.dataset.k = key;
            nav.innerHTML = tabs.map(function (t) { return '<button data-p="' + t[0] + '" class="' + (t[0] === activePane ? 'on' : '') + (t[0] === 'manage' ? ' admin' : '') + '"><i>' + t[1] + '</i><span>' + t[2] + '</span></button>'; }).join('');
            nav.querySelectorAll('button').forEach(function (b) { b.onclick = function () { activePane = b.dataset.p; store('nrp_pf2', activePane); pfTick(); }; });
        }
        document.querySelectorAll('#pf-shell .pf-pane').forEach(function (p) { p.classList.toggle('on', p.dataset.pane === activePane); });

        // подменю «Управление сайтом»
        if (hasManage) {
            if (!active || avail.indexOf(active) < 0) { var saved = store('nrp_pf2_mg'); active = avail.filter(function (i) { return i.label === saved; })[0] || avail[0]; }
            var sub = $('pf-sub'), sk = avail.map(function (i) { return i.label; }).join() + '|' + active.label;
            if (sub.dataset.k !== sk) {
                sub.dataset.k = sk; sub.innerHTML = '';
                avail.forEach(function (it) {
                    var b = mk('button', 'pf-chip' + (it === active ? ' on' : ''), esc(it.label));
                    b.onclick = function () { active = it; store('nrp_pf2_mg', it.label); pfTick(); }; sub.appendChild(b);
                });
            }
            mgItems.forEach(function (it) { if (!it.owner) it.node.classList.toggle('pf-off', it !== active); else it.node.classList.toggle('pf-off', it !== active); });
            var ow = $('owner-panel'); if (ow) ow.classList.toggle('pf-off', !active.owner);
        }

        // заполненность профиля
        var done = $('pf-done');
        if (done) {
            var img = $('profile-avatar-img'), bio = $('profile-bio-input'), ds = $('profile-discord-id');
            var steps = [[!!(img && img.getAttribute('src') && img.style.display !== 'none'), 'добавьте фото'], [!!(bio && bio.value.trim()), 'расскажите о себе'], [!!(ds && ds.value.trim()), 'укажите Discord']];
            var n = steps.filter(function (s) { return s[0]; }).length, pct = Math.round((n + 1) / (steps.length + 1) * 100);
            var left = steps.filter(function (s) { return !s[0]; }).map(function (s) { return s[1]; });
            var html = '<div class="pf-done-t"><span>Профиль заполнен</span><b>' + pct + '%</b></div><div class="pf-bar"><i style="width:' + pct + '%"></i></div><div class="pf-done-h">' + (left.length ? 'Осталось: ' + left.join(', ') : 'Всё заполнено 🎉') + '</div>';
            if (done.dataset.h !== html) { done.dataset.h = html; done.innerHTML = html; }
        }
    }

    function tick() { try { portalMe(); portalSearchInit(); pfTick(); } catch (e) { /* дизайн не должен ломать сайт */ } }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
    setInterval(tick, 1200);
})();
