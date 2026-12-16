// ═══════════════════════════════════════════════
//  NOVOSIBIRSK RP — app.js v6.0 (банк, управление разделами с таймерами, новый Портал/Профиль)
// ═══════════════════════════════════════════════

const SUPABASE_URL = "https://aygqlldisjyeljgmwmec.supabase.co";
const SUPABASE_KEY = "sb_publishable_fioN5iOmz3L-T8OurGPdYA_3IRN9K8n";
const H = {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
};

const WEBHOOK_PASSPORT_LICENSE  = "https://discord.com/api/webhooks/1512820632058986547/OniZFPqznfcU7vdI2vdRVWrpJ8k5JBL6v5BJZpLVLXYYa6p0TW5fs8TGuzklSAu18dlc";
const WEBHOOK_WEAPON_LICENSE    = "https://discord.com/api/webhooks/1528866353325539610/xIJdu9OOBBPPSuvFHTOVg3ngcleF_PBopE9z_b7POzsaWpsYl-iMIhpOx7h05VcMfbUc";
const WEBHOOK_DRIVING_LICENSE   = "https://discord.com/api/webhooks/1528866837515862066/FeZYEugNHW2axmpAa60Hn2sGZyApdxDG5giBr5uQvUCWwvFS4F39ekb7sb0TKA-tmqWA";
const WEBHOOK_MEDBOOK            = "https://discord.com/api/webhooks/1512820863924310270/8NT6tTfotF0iOlfavrKNVeSN4BF3Z1WgTDEa8EoVHZiVfgdrXdH8EfVqBc1qSrvTqZyQ";
const WEBHOOK_COURT              = "https://discord.com/api/webhooks/1528867564531486851/H4uDTOtXB-MT09zZbYtuj4MEUhOLoonBevimEMZHvTHBizfjvwud_Oupet9G0NSQupVA";

const WEBHOOK_BY_TYPE = {
    passport:        WEBHOOK_PASSPORT_LICENSE,
    license:         WEBHOOK_WEAPON_LICENSE,
    driving_license: WEBHOOK_DRIVING_LICENSE,
    medbook:         WEBHOOK_MEDBOOK,
    faction_join:    WEBHOOK_MEDBOOK,
    opg_create:      WEBHOOK_MEDBOOK,
    opg_join:        WEBHOOK_MEDBOOK,
    mafia_create:    WEBHOOK_MEDBOOK,
    mafia_join:      WEBHOOK_MEDBOOK,
    court:           WEBHOOK_COURT,
    government:      WEBHOOK_PASSPORT_LICENSE,
    lawyer:          WEBHOOK_MEDBOOK,
    appeal:          WEBHOOK_PASSPORT_LICENSE,
    home_purchase:   WEBHOOK_COURT,
    credit:          WEBHOOK_COURT,
};

const ADMIN_RANKS = [
    "Пользователь",
    "Вице Мэр","Мэр","Модерация","Администрация",
    "Команда технического администрирования","Секретарь",
    "Ассистент Главного Владельца","Заместитель Главного Владельца","Главный Владелец"
];

// FIX 1: Кто может публиковать новости — Администрация (от Ассистента) и ГТРК
const NEWS_ALLOWED_ROLES = [
    "Ассистент Главного Владельца",
    "Заместитель Главного Владельца",
    "Главный Владелец"
];
const NEWS_ALLOWED_FACTIONS = ["ГТРК"];

function canPublishNews(u) {
    if (!u) return false;
    if (NEWS_ALLOWED_ROLES.includes(u.role)) return true;
    if (u.role && ADMIN_STAFF_ROLES.includes(u.role)) return true; // вся администрация
    if (NEWS_ALLOWED_FACTIONS.includes(u.faction)) return true;
    return false;
}

const POLICE_FACTIONS  = ["ФСБ","ФСО","СОБР","Патрульная Полиция (ДПС)"];
const MEDIC_FACTIONS   = ["МЧС","Городская Больница"];
const SERVICE_FACTIONS = ["ХАРС"];

const ALL_FACTIONS = [
    '—',
    'ФСБ','ФСО','СОБР','Патрульная Полиция (ДПС)',
    'Прокуратура','Адвокатура','Верховный Суд','ГТРК',
    'МЧС','Городская Больница','ХАРС',
    'ОПГ','Мафия','Правительство','Банк'
];

// Сроки действия документов и оплата за их оформление отменены по решению администрации.
const OPG_MAX   = 2;
const MAFIA_MAX = 1;

window.currentUser = JSON.parse(localStorage.getItem('nrp_user') || 'null');
window._siteToken = localStorage.getItem('nrp_token') || null;

// ─── SITE-ADMIN EDGE FUNCTION ─────────────────
// Все чувствительные действия (логин/регистрация, смена роли/фракции, сброс пароля,
// одобрение заявок, публикация/удаление новостей, настройки владельца) теперь идут
// не напрямую в Supabase анонимным ключом, а через Edge Function site-admin,
// которая проверяет права на сервере и пишет в базу через service_role.
async function callSiteApi(action, payload = {}) {
    const res = await fetch(SUPABASE_URL + '/functions/v1/site-admin', {
        method: 'POST',
        headers: H,
        body: JSON.stringify({ action, token: window._siteToken, ...payload })
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && window._siteToken) {
        // Сессия протухла (7 дней) или удалена — выходим «тихо», чтобы не оставаться
        // в состоянии «выглядит как владелец, но права не работают».
        localStorage.removeItem('nrp_user');
        localStorage.removeItem('nrp_token');
        window.currentUser = null;
        window._siteToken = null;
        try { updateAuthZone(); } catch (e) {}
        try { openModal('auth'); } catch (e) {}
    }
    if (!res.ok) throw new Error(data.error || `Ошибка (${res.status})`);
    return data;
}

// ─── БЕЗОПАСНОСТЬ ПАРОЛЕЙ ─────────────────────
// Пароли больше не хранятся в открытом виде. Для каждого пароля генерируется
// случайная соль, и в базу пишется "соль$хэш" (SHA-256). Логин сравнивает хэши,
// а не сами пароли. Это не полноценный серверный bcrypt (сайт работает без
// собственного бэкенда, напрямую с Supabase), но пароли пользователей больше
// не читаются напрямую из базы — это уже совсем другой уровень защиты.
// Хеширование/проверка паролей больше не выполняются в браузере — это делает
// только Edge Function site-admin на сервере (через service_role), клиент
// присылает пароль только по HTTPS в момент логина/регистрации/смены пароля.

// Требования к паролю при регистрации: не даём выбрать слишком простой пароль.
const COMMON_WEAK_PASSWORDS = ['12345678','password','qwerty123','11111111','123456789','qwertyui','admin123','password1','1q2w3e4r','00000000'];
function checkPasswordStrength(p) {
    if (!p || p.length < 8) return { ok:false, reason:'Пароль должен быть не менее 8 символов' };
    if (!/[a-zа-я]/i.test(p) || !/[0-9]/.test(p)) return { ok:false, reason:'Пароль должен содержать и буквы, и цифры' };
    if (!/[A-ZА-Я]/.test(p) || !/[a-zа-я]/.test(p)) return { ok:false, reason:'Пароль должен содержать буквы разных регистров (заглавные и строчные)' };
    if (/^(.)\1+$/.test(p)) return { ok:false, reason:'Пароль не должен состоять из одного повторяющегося символа' };
    if (COMMON_WEAK_PASSWORDS.includes(p.toLowerCase())) return { ok:false, reason:'Этот пароль слишком распространён, выберите другой' };
    return { ok:true, reason:'' };
}

window.renderPasswordStrength = function() {
    const el = document.getElementById('reg-password-strength');
    if (!el) return;
    const p = document.getElementById('reg-password')?.value || '';
    if (!p) { el.textContent = 'Минимум 8 символов, буквы и цифры разных регистров'; el.style.color = 'var(--text)'; return; }
    const res = checkPasswordStrength(p);
    el.textContent = res.ok ? '✓ Пароль подходит' : '✕ ' + res.reason;
    el.style.color = res.ok ? '#4ade80' : '#f87171';
};

// ─── HELPERS ──────────────────────────────────

// FIX 7: Мэр/Вице Мэр — это городская власть (RP-роль), а не администрация сайта.
// Админ-доступ (заявки, документы, панель пользователей) — только у реального стаффа.
const ADMIN_STAFF_ROLES = [
    "Модерация",
    "Администрация",
    "Команда технического администрирования",
    "Секретарь",
    "Ассистент Главного Владельца",
    "Заместитель Главного Владельца",
    "Главный Владелец"
];
function isAdmin(u)      { return u && u.role && ADMIN_STAFF_ROLES.includes(u.role); }
function isPolice(u)     { return u && POLICE_FACTIONS.includes(u.faction); }
function isMedic(u)      { return u && MEDIC_FACTIONS.includes(u.faction); }
function isService(u)    { return u && SERVICE_FACTIONS.includes(u.faction); }
function canManageDocs(u){ return isAdmin(u) || isPolice(u); }

// FIX 5: Панель Владельца — доступна только Главному Владельцу и Заместителю
const OWNER_ROLES = ["Главный Владелец", "Заместитель Главного Владельца"];
function isOwner(u) { return u && OWNER_ROLES.includes(u.role); }

// ─── SITE SETTINGS (экстренное отключение разделов) ──
const DEFAULT_SITE_FLAGS = {
    tabs: { portal:true, rules:true },
    services: {
        passport:true, medbook:true, license:true, 'driving-license':true, 'faction-join':true,
        court:true, government:true, lawyer:true, home:true, credit:true, 'opg-mafia':true,
        // Блок «Команда» на главной странице (раньше был отдельной вкладкой — теперь встроен в Главную)
        team: true,
        // Обращения к администрации (вкладка Портал)
        'vote-no-confidence': true, 'vote-confidence': true, complaint: true, praise: true
    },
    // Собственные категории владельца — не привязаны к конкретной кнопке на сайте,
    // показываются как общее табло статуса на Главной странице
    customToggles: [], // [{ id, label, status, description }]
    // Опросник на Главной странице — полностью управляется владельцем
    poll: {
        active: false,
        question: '',
        options: [],   // [{ id, text }]
        votedBy: {}    // { userId: optionId } — по одному голосу на пользователя
    },
    // Тексты, которые видят обычные посетители на экране «Скоро»/«Техработы».
    // {name} автоматически заменяется на название раздела/категории.
    statusMessages: {
        soon: 'Раздел «{name}» скоро откроется — следите за новостями.',
        maintenance: 'Раздел «{name}» временно закрыт по техническим причинам. Пожалуйста, загляните позже.'
    },
    registration_open: true,
    // Отдельные, более точечные рубильники — каждый можно выключить сам по себе, не трогая остальное
    login_enabled: true,      // вход в аккаунт для обычных пользователей (Владелец/Зам всегда могут войти)
    webhooks_enabled: true,   // отправка уведомлений в Discord по вебхукам (заявки и т.д.)
    // Отдельный "большой рубильник" — полностью гасит сайт для всех, кроме Владельца/Зама.
    // Специально вынесен отдельно от разделов/услуг выше, чтобы не выключить всё случайно.
    maintenance: {
        active: false,
        message: 'Сайт временно на техническом обслуживании. Мы скоро вернёмся!'
    },
    banner: {
        active: true,
        label: 'ОБНОВЛЕНИЕ',
        version: 'Версия V3.15',
        infoLabel: 'ЧТО НОВОГО',
        info: 'Ювелирный магазин & Дальнобойщики',
        timerLabel: 'ДО ВЫХОДА',
        timerTarget: '2026-07-10T21:00:00+03:00'
    },
    // Отдельный, более заметный баннер «Сервер запущен» — включается одной кнопкой из профиля админа
    serverBanner: {
        active: false,
        text: '🟢 СЕРВЕР ЗАПУЩЕН! Заходите играть прямо сейчас',
        autoCloseMinutes: null, // необязательно, например 5 — через сколько минут баннер скроется сам
        position: 'top',        // 'top' — сверху страницы, 'bottom' — снизу страницы
        activatedAt: null       // выставляется автоматически в момент включения кнопкой
    }
};
window.siteFlags = DEFAULT_SITE_FLAGS;

function mergeSiteFlags(flags) {
    flags = flags || {};
    return Object.assign({}, DEFAULT_SITE_FLAGS, flags, {
        tabs: Object.assign({}, DEFAULT_SITE_FLAGS.tabs, flags.tabs || {}),
        services: Object.assign({}, DEFAULT_SITE_FLAGS.services, flags.services || {}),
        banner: Object.assign({}, DEFAULT_SITE_FLAGS.banner, flags.banner || {}),
        serverBanner: Object.assign({}, DEFAULT_SITE_FLAGS.serverBanner, flags.serverBanner || {}),
        maintenance: Object.assign({}, DEFAULT_SITE_FLAGS.maintenance, flags.maintenance || {}),
        customToggles: Array.isArray(flags.customToggles) ? flags.customToggles : [],
        poll: Object.assign({}, DEFAULT_SITE_FLAGS.poll, flags.poll || {}),
        statusMessages: Object.assign({}, DEFAULT_SITE_FLAGS.statusMessages, flags.statusMessages || {})
    });
}

// Тихое обновление настроек каждые 30 секунд — чтобы баннеры, «Скоро»/«Техработы» и остановка сайта
// появлялись у посетителей БЕЗ перезагрузки страницы (раньше настройки читались один раз при заходе).
async function refreshSiteFlagsQuiet() {
    if (document.hidden) return;
    try {
        const rows = await db('site_settings?key=eq.site_flags&select=value');
        if (!Array.isArray(rows) || !rows[0] || !rows[0].value) return;
        const merged = mergeSiteFlags(rows[0].value);
        if (JSON.stringify(merged) === JSON.stringify(window.siteFlags)) return;
        window.siteFlags = merged;
        applySiteFlags();
        renderUpdateBanner();
        renderServerLiveBanner();
        renderMaintenanceOverlay();
        renderStatusBoard();
    } catch (e) { /* без шума: попробуем в следующий раз */ }
}
setInterval(refreshSiteFlagsQuiet, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshSiteFlagsQuiet(); });

async function loadSiteSettings() {
    try {
        const rows = await db('site_settings?key=eq.site_flags&select=value');
        if (Array.isArray(rows) && rows[0] && rows[0].value) {
            window.siteFlags = mergeSiteFlags(rows[0].value);
        } else {
            await db('site_settings', { method:'POST', body: JSON.stringify({ key:'site_flags', value: DEFAULT_SITE_FLAGS }) }).catch(()=>{});
        }
    } catch(e) { console.warn('site_settings load error', e); }
    applySiteFlags();
    renderUpdateBanner();
    fillBannerAdminForm();
    renderServerLiveBanner();
    fillServerBannerAdminForm();
    renderMaintenanceOverlay();
    renderStatusBoard();
    renderPollBlock();
}

// ─── БАННЕР ОБНОВЛЕНИЙ (редактируется админами из профиля) ──
function renderUpdateBanner() {
    const b = (window.siteFlags && window.siteFlags.banner) || DEFAULT_SITE_FLAGS.banner;
    const container = document.getElementById('site-banner');
    if (!container) return;
    container.style.display = b.active === false ? 'none' : '';
    const elLabel = document.getElementById('banner-version-label');
    const elValue = document.getElementById('banner-version-value');
    const elInfoLabel = document.getElementById('banner-info-label');
    const elInfo = document.getElementById('banner-info-value');
    const elTimerLabel = document.getElementById('banner-timer-label');
    if (elLabel) elLabel.textContent = b.label || DEFAULT_SITE_FLAGS.banner.label;
    if (elValue) elValue.textContent = b.version || DEFAULT_SITE_FLAGS.banner.version;
    if (elInfoLabel) elInfoLabel.textContent = b.infoLabel || DEFAULT_SITE_FLAGS.banner.infoLabel;
    if (elInfo) elInfo.textContent = b.info || DEFAULT_SITE_FLAGS.banner.info;
    if (elTimerLabel) elTimerLabel.textContent = b.timerLabel || DEFAULT_SITE_FLAGS.banner.timerLabel;
    startUpdateCountdown(b.timerTarget || DEFAULT_SITE_FLAGS.banner.timerTarget);

    // Иконки блоков (необязательные — можно поменять эмодзи в каждом блоке)
    const icon1 = document.getElementById('banner-icon-1'); if (icon1) icon1.textContent = b.icon1 || '🚀';
    const icon2 = document.getElementById('banner-icon-2'); if (icon2) icon2.textContent = b.icon2 || '💎';
    const icon3 = document.getElementById('banner-icon-3'); if (icon3) icon3.textContent = b.icon3 || '⏳';

    // Показ/скрытие отдельных блоков баннера
    const s1 = document.getElementById('banner-section-1'); if (s1) s1.style.display = b.showSection1 === false ? 'none' : '';
    const s2 = document.getElementById('banner-section-2'); if (s2) s2.style.display = b.showSection2 === false ? 'none' : '';
    const s3 = document.getElementById('banner-section-3'); if (s3) s3.style.display = b.showSection3 === false ? 'none' : '';
    const d1 = document.getElementById('banner-divider-1'); if (d1) d1.style.display = b.showSection1 === false ? 'none' : '';
    const d2 = document.getElementById('banner-divider-2'); if (d2) d2.style.display = b.showSection2 === false ? 'none' : '';

    // Необязательная кнопка-ссылка (CTA) — 4-й, дополнительный блок баннера
    const ctaSection = document.getElementById('banner-section-cta');
    const ctaDivider = document.getElementById('banner-divider-cta');
    const ctaLink = document.getElementById('banner-cta-link');
    const showCta = !!(b.ctaText && b.ctaUrl);
    if (ctaSection) ctaSection.style.display = showCta ? '' : 'none';
    if (ctaDivider) ctaDivider.style.display = showCta ? '' : 'none';
    if (ctaLink && showCta) { ctaLink.textContent = b.ctaText; ctaLink.href = b.ctaUrl; }
}

function fillBannerAdminForm() {
    const b = (window.siteFlags && window.siteFlags.banner) || DEFAULT_SITE_FLAGS.banner;
    const activeEl = document.getElementById('banner-admin-active'); if (activeEl) activeEl.checked = b.active !== false;
    const set = (id, val) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = val || ''; };
    set('banner-admin-label', b.label);
    set('banner-admin-version', b.version);
    set('banner-admin-infolabel', b.infoLabel);
    set('banner-admin-info', b.info);
    set('banner-admin-timerlabel', b.timerLabel);
    set('banner-admin-icon1', b.icon1);
    set('banner-admin-icon2', b.icon2);
    set('banner-admin-icon3', b.icon3);
    set('banner-admin-cta-text', b.ctaText);
    set('banner-admin-cta-url', b.ctaUrl);
    const s1 = document.getElementById('banner-admin-show1'); if (s1) s1.checked = b.showSection1 !== false;
    const s2 = document.getElementById('banner-admin-show2'); if (s2) s2.checked = b.showSection2 !== false;
    const s3 = document.getElementById('banner-admin-show3'); if (s3) s3.checked = b.showSection3 !== false;
    if (b.timerTarget) {
        const el = document.getElementById('banner-admin-timer');
        if (el && document.activeElement !== el) {
            // <input type="datetime-local"> ожидает МЕСТНОЕ время без часового пояса.
            // Просто .toISOString() всегда возвращает UTC — из-за этого поле показывало
            // время со сдвигом на разницу с UTC (например, «улетало» на 4 часа).
            try {
                const d = new Date(b.timerTarget);
                const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
                el.value = local.toISOString().slice(0, 16);
            } catch(e){}
        }
    }
}

window.saveBannerSettings = async function() {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const active = document.getElementById('banner-admin-active')?.checked !== false;
    const label = document.getElementById('banner-admin-label')?.value.trim() || DEFAULT_SITE_FLAGS.banner.label;
    const version = document.getElementById('banner-admin-version')?.value.trim() || DEFAULT_SITE_FLAGS.banner.version;
    const infoLabel = document.getElementById('banner-admin-infolabel')?.value.trim() || DEFAULT_SITE_FLAGS.banner.infoLabel;
    const info = document.getElementById('banner-admin-info')?.value.trim() || '';
    const timerLabel = document.getElementById('banner-admin-timerlabel')?.value.trim() || DEFAULT_SITE_FLAGS.banner.timerLabel;
    const timerRaw = document.getElementById('banner-admin-timer')?.value;
    const timerTarget = timerRaw ? new Date(timerRaw).toISOString() : null;
    const icon1 = document.getElementById('banner-admin-icon1')?.value.trim() || '🚀';
    const icon2 = document.getElementById('banner-admin-icon2')?.value.trim() || '💎';
    const icon3 = document.getElementById('banner-admin-icon3')?.value.trim() || '⏳';
    const ctaText = document.getElementById('banner-admin-cta-text')?.value.trim() || '';
    const ctaUrl = document.getElementById('banner-admin-cta-url')?.value.trim() || '';
    const showSection1 = document.getElementById('banner-admin-show1')?.checked !== false;
    const showSection2 = document.getElementById('banner-admin-show2')?.checked !== false;
    const showSection3 = document.getElementById('banner-admin-show3')?.checked !== false;
    const banner = { active, label, version, infoLabel, info, timerLabel, timerTarget, icon1, icon2, icon3, ctaText, ctaUrl, showSection1, showSection2, showSection3 };
    const newFlags = Object.assign({}, window.siteFlags, { banner });
    try {
        const existingRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { headers: H });
        const existing = await existingRes.json();
        let saveRes;
        if (Array.isArray(existing) && existing.length) {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { method:'PATCH', headers: H, body: JSON.stringify({ value: newFlags }) });
        } else {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings', { method:'POST', headers: H, body: JSON.stringify({ key:'site_flags', value: newFlags }) });
        }
        if (!saveRes.ok) {
            const errBody = await saveRes.text().catch(()=> '');
            console.error('saveBannerSettings: сервер отклонил сохранение', saveRes.status, errBody);
            return notify('Не сохранилось: сервер вернул ошибку ' + saveRes.status + '. Проверьте права (RLS) на таблицу site_settings в Supabase', false);
        }
        window.siteFlags = newFlags;
        renderUpdateBanner();
        notify('Баннер обновлён — уже виден всем на сайте');
    } catch(e) { console.error('saveBannerSettings error', e); notify('Не удалось сохранить баннер: ' + (e.message||e), false); }
};

// ─── БАННЕР «СЕРВЕР ЗАПУЩЕН» ──────────────────────────────────
// Отдельный от баннера обновлений выше баннер — ярче, со свечением
// и пульсацией, крепится поверх сайта сверху или снизу. Включается
// и выключается ОДНОЙ кнопкой из панели администратора (профиль).
// Необязательный таймер автозакрытия (например, 5 минут) считается
// от момента включения (activatedAt) и хранится вместе с баннером
// в той же записи site_settings/site_flags в Supabase.
window._serverBannerCloseTimer = null;

function renderServerLiveBanner() {
    const b = (window.siteFlags && window.siteFlags.serverBanner) || DEFAULT_SITE_FLAGS.serverBanner;
    const el = document.getElementById('server-live-banner');
    if (!el) return;

    if (window._serverBannerCloseTimer) { clearTimeout(window._serverBannerCloseTimer); window._serverBannerCloseTimer = null; }
    document.body.classList.remove('server-banner-top-active', 'server-banner-bottom-active');

    // Если у баннера было автозакрытие и время уже вышло (например, страницу открыли позже) — не показываем
    let active = b.active === true;
    if (active && b.autoCloseMinutes && b.activatedAt) {
        const elapsedMs = Date.now() - new Date(b.activatedAt).getTime();
        const limitMs = Number(b.autoCloseMinutes) * 60 * 1000;
        if (elapsedMs >= limitMs) active = false;
    }

    if (!active) { el.style.display = 'none'; return; }

    const position = b.position === 'bottom' ? 'bottom' : 'top';
    el.style.display = '';
    el.classList.remove('pos-top', 'pos-bottom');
    el.classList.add(position === 'bottom' ? 'pos-bottom' : 'pos-top');
    document.body.classList.add(position === 'bottom' ? 'server-banner-bottom-active' : 'server-banner-top-active');

    const textEl = document.getElementById('server-live-text');
    if (textEl) textEl.innerHTML = b.text || DEFAULT_SITE_FLAGS.serverBanner.text;

    const timerEl = document.getElementById('server-live-timer');
    if (timerEl) {
        if (b.autoCloseMinutes && b.activatedAt) {
            timerEl.style.display = '';
            const targetMs = new Date(b.activatedAt).getTime() + Number(b.autoCloseMinutes) * 60 * 1000;
            const tick = () => {
                const left = targetMs - Date.now();
                if (left <= 0) {
                    el.style.display = 'none';
                    document.body.classList.remove('server-banner-top-active', 'server-banner-bottom-active');
                    return;
                }
                const m = Math.floor(left / 60000);
                const s = Math.floor((left % 60000) / 1000);
                timerEl.textContent = `закроется через ${m}:${s < 10 ? '0' : ''}${s}`;
                window._serverBannerCloseTimer = setTimeout(tick, 1000);
            };
            tick();
        } else {
            timerEl.style.display = 'none';
            timerEl.textContent = '';
        }
    }
}

function fillServerBannerAdminForm() {
    const b = (window.siteFlags && window.siteFlags.serverBanner) || DEFAULT_SITE_FLAGS.serverBanner;
    const textEl = document.getElementById('server-banner-text'); if (textEl && document.activeElement !== textEl) textEl.value = b.text || '';
    const minEl = document.getElementById('server-banner-minutes'); if (minEl && document.activeElement !== minEl) minEl.value = b.autoCloseMinutes || '';
    const posEl = document.getElementById('server-banner-position'); if (posEl) posEl.value = b.position === 'bottom' ? 'bottom' : 'top';
    const btn = document.getElementById('server-banner-toggle-btn');
    if (btn) {
        const isActive = b.active === true;
        btn.textContent = isActive ? '🔴 Выключить баннер «Сервер запущен»' : '🟢 Включить баннер «Сервер запущен»';
        btn.style.background = isActive ? 'linear-gradient(135deg,#dc2626,#ef4444)' : 'linear-gradient(135deg,#16a34a,#22c55e)';
        btn.style.borderColor = isActive ? '#ef4444' : '#22c55e';
    }
}

// Единственная кнопка: включает/выключает баннер и сразу же применяет
// текст, автозакрытие и расположение из полей формы выше.
window.toggleServerLiveBanner = async function() {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const current = (window.siteFlags && window.siteFlags.serverBanner) || DEFAULT_SITE_FLAGS.serverBanner;
    const turningOn = current.active !== true;

    const text = document.getElementById('server-banner-text')?.value.trim() || DEFAULT_SITE_FLAGS.serverBanner.text;
    const minutesRaw = String(document.getElementById('server-banner-minutes')?.value ?? '').trim().replace(',', '.');
    let autoCloseMinutes = null;
    if (minutesRaw !== '') {
        autoCloseMinutes = Number(minutesRaw);
        // 0,1 минуты = 6 секунд: баннер включался и тут же пропадал, поэтому его «нигде не было видно»
        if (turningOn && (!isFinite(autoCloseMinutes) || autoCloseMinutes < 1)) {
            return notify('Автозакрытие — минимум 1 минута. Оставьте поле пустым, чтобы баннер висел, пока вы сами его не выключите', false);
        }
        if (!isFinite(autoCloseMinutes) || autoCloseMinutes < 1) autoCloseMinutes = null;
    }
    const position = document.getElementById('server-banner-position')?.value === 'bottom' ? 'bottom' : 'top';

    const serverBanner = {
        active: turningOn,
        text,
        autoCloseMinutes,
        position,
        activatedAt: turningOn ? new Date().toISOString() : current.activatedAt
    };
    const newFlags = Object.assign({}, window.siteFlags, { serverBanner });
    try {
        const existingRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { headers: H });
        const existing = await existingRes.json();
        let saveRes;
        if (Array.isArray(existing) && existing.length) {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { method:'PATCH', headers: H, body: JSON.stringify({ value: newFlags }) });
        } else {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings', { method:'POST', headers: H, body: JSON.stringify({ key:'site_flags', value: newFlags }) });
        }
        if (!saveRes.ok) {
            const errBody = await saveRes.text().catch(()=> '');
            console.error('toggleServerLiveBanner: сервер отклонил сохранение', saveRes.status, errBody);
            return notify('Не сохранилось: сервер вернул ошибку ' + saveRes.status + '. Проверьте права (RLS) на таблицу site_settings в Supabase', false);
        }
        window.siteFlags = newFlags;
        renderServerLiveBanner();
        fillServerBannerAdminForm();
        notify(turningOn ? 'Баннер «Сервер запущен» включён — уже виден всем на сайте' : 'Баннер «Сервер запущен» выключен');
    } catch(e) { console.error('toggleServerLiveBanner error', e); notify('Не удалось сохранить: ' + (e.message||e), false); }
};

// Крестик у самого баннера скрывает его только локально, у конкретного посетителя
// в этой вкладке (не трогает базу) — глобально баннер выключает только админ кнопкой выше.
window.closeServerLiveBanner = function() {
    const el = document.getElementById('server-live-banner');
    if (el) el.style.display = 'none';
    document.body.classList.remove('server-banner-top-active', 'server-banner-bottom-active');
    if (window._serverBannerCloseTimer) { clearTimeout(window._serverBannerCloseTimer); window._serverBannerCloseTimer = null; }
};

// Статус раздела/услуги: поддерживаем и старый формат (true/false), и новый ('on'/'soon'/'maintenance'/'off')
function flagStatus(v) {
    if (v === true || v === undefined || v === null) return 'on';
    if (v === false) return 'off';
    if (typeof v === 'object') {
        // отключение «на время»: {s:'maintenance', from:'ISO', until:'ISO'} — вне окна времени раздел работает как обычно
        const now = Date.now();
        if (v.from && now < new Date(v.from).getTime()) return 'on';
        if (v.until && now >= new Date(v.until).getTime()) return 'on';
        return v.s || 'on';
    }
    return v;
}
// «сырая» запись (с таймером) для раздела/услуги — нужна, чтобы показать «откроется в …»
function flagEntry(kind, key) {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    return f[kind] ? f[kind][key] : undefined;
}
function fmtUntil(iso) {
    try { return new Date(iso).toLocaleString('ru-RU', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }); } catch(e) { return ''; }
}
// Человекочитаемые названия для заглушек «Скоро/Техработы» (кроме карточек портала, у которых есть заголовок)
window.FLAG_LABELS = {
    portal:'Городской портал', rules:'Правила', news:'Новости', chat:'Чаты', bank:'Банк', profile:'Профиль',
    'bank-transfer':'Банк: переводы', 'bank-loan':'Банк: кредиты', 'bank-card':'Банк: заказ карт', 'bank-property':'Банк: недвижимость', 'bank-contract':'Банк: договоры',
    utility:'Коммуналка (договор с городом)', team:'Блок «Команда»'
};
const TAB_LABELS = { main:'Главная', portal:'Городской портал', rules:'Правила', news:'Новости', chat:'Чаты', bank:'Банк', profile:'Профиль' };

window.showServiceStatus = function(status, key) {
    const cardTitle = document.querySelector(`[data-flag-service="${key}"] .portal-title`);
    const label = (window.FLAG_LABELS && window.FLAG_LABELS[key]) || (cardTitle ? cardTitle.textContent.trim() : (TAB_LABELS[key] || key));
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const templates = f.statusMessages || DEFAULT_SITE_FLAGS.statusMessages;
    const template = status === 'maintenance'
        ? (templates.maintenance || DEFAULT_SITE_FLAGS.statusMessages.maintenance)
        : (templates.soon || DEFAULT_SITE_FLAGS.statusMessages.soon);
    // если отключение «на время» — показываем, когда раздел снова заработает
    const entry = (f.tabs && f.tabs[key] !== undefined && typeof f.tabs[key] === 'object') ? f.tabs[key] : (f.services ? f.services[key] : undefined);
    const until = entry && typeof entry === 'object' && entry.until ? `\n\n⏰ Заработает примерно: ${fmtUntil(entry.until)}` : '';
    const info = status === 'maintenance'
        ? { icon:'🛠️', title:'Закрыто по техническим причинам', desc: template.replace(/\{name\}/g, label) + until }
        : { icon:'🚧', title:'Скоро!', desc: template.replace(/\{name\}/g, label) + until };
    const el = document.getElementById('fullscreen-cs');
    if (!el) return;
    const iconEl  = document.getElementById('fs-cs-icon');
    const titleEl = document.getElementById('fs-cs-title');
    const descEl  = document.getElementById('fs-cs-desc');
    if (iconEl)  iconEl.textContent  = info.icon;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl)  descEl.textContent  = info.desc;
    el.classList.add('open');
};

setInterval(() => { try { applySiteFlags(); renderMaintenanceOverlay(); if (window.renderFlagsCountdown) window.renderFlagsCountdown(); } catch(e) {} }, 20000);

function applySiteFlags() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    document.querySelectorAll('.nav-btn[data-flag-tab], .mobile-nav-btn[data-flag-tab]').forEach(el => {
        const key = el.dataset.flagTab;
        const status = flagStatus(f.tabs ? f.tabs[key] : undefined);
        el.style.display = (status === 'off' && !isOwner(window.currentUser)) ? 'none' : '';
    });
    document.querySelectorAll('[data-flag-service]:not(select)').forEach(el => {
        const key = el.dataset.flagService;
        const status = flagStatus(f.services ? f.services[key] : undefined);
        const isPortalCard = el.classList.contains('portal-card');
        // Для обычных карточек услуг «скоро»/«техработы» оставляют карточку видимой (с бейджем и заглушкой по клику).
        // Для остальных блоков (например, секции «Команда» на главной) единого экрана-заглушки нет,
        // поэтому любой статус, кроме «Включено», просто скрывает блок целиком.
        el.style.display = (status === 'off' || (!isPortalCard && status !== 'on')) ? 'none' : '';
        if (!isPortalCard) return;
        if (el.dataset.originalOnclick === undefined) el.dataset.originalOnclick = el.getAttribute('onclick') || '';
        // Видимый бейдж статуса на карточке — виден всем, включая владельца, чтобы можно было
        // убедиться, что настройка действительно применилась, даже если сам владелец не заблокирован.
        let badge = el.querySelector('.service-status-badge');
        if (status === 'soon' || status === 'maintenance') {
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'service-status-badge';
                badge.style.cssText = 'position:absolute;top:8px;right:8px;font-size:10px;padding:3px 8px;border-radius:6px;font-family:"JetBrains Mono",monospace;letter-spacing:0.5px;z-index:2';
                el.style.position = 'relative';
                el.appendChild(badge);
            }
            if (status === 'soon') { badge.textContent = '🚧 СКОРО'; badge.style.background = 'rgba(56,189,248,0.15)'; badge.style.color = '#38bdf8'; badge.style.border = '1px solid rgba(56,189,248,0.4)'; }
            else { badge.textContent = '🛠️ ТЕХРАБОТЫ'; badge.style.background = 'rgba(248,113,113,0.15)'; badge.style.color = '#f87171'; badge.style.border = '1px solid rgba(248,113,113,0.4)'; }
        } else if (badge) {
            badge.remove();
        }
        if (!isOwner(window.currentUser) && (status === 'soon' || status === 'maintenance')) {
            el.setAttribute('onclick', `showServiceStatus('${status}', '${key}')`);
        } else if (el.dataset.originalOnclick) {
            el.setAttribute('onclick', el.dataset.originalOnclick);
        }
    });
    const canRegister = f.registration_open !== false;
    const regTabBtn = document.getElementById('auth-tab-register');
    if (regTabBtn) regTabBtn.style.display = canRegister ? '' : 'none';
    // Если владелец скрыл/поставил на паузу вкладку, в которой сейчас находится обычный
    // пользователь — сразу вернуть его на главную, не дожидаясь перезагрузки страницы
    const activeTab = document.querySelector('.tab.active');
    if (activeTab && !isOwner(window.currentUser)) {
        const tabId = activeTab.id.replace('tab-', '');
        const tabStatusNow = flagStatus(f.tabs ? f.tabs[tabId] : undefined);
        if (tabStatusNow === 'off') {
            switchTab('main');
        } else if (tabStatusNow === 'soon' || tabStatusNow === 'maintenance') {
            showServiceStatus(tabStatusNow, tabId);
            switchTab('main');
        }
    }
    renderStatusBoard();
    renderPollBlock();
}

// ─── СВОИ КАТЕГОРИИ (табло статуса на Главной) ────────────────
// В отличие от разделов/услуг выше, эти категории не привязаны ни к одной
// конкретной кнопке на сайте — их создаёт сам владелец под любую свою нужду
// (статус Discord, донат-магазина, отдельного мероприятия и т.д.). Они просто
// показываются всем посетителям как табло на Главной странице.
function renderStatusBoard() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const wrap = document.getElementById('main-status-board');
    const list = document.getElementById('status-board-list');
    if (!wrap || !list) return;
    const items = (f.customToggles || []).filter(ct => ct && ct.label);
    if (!items.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = '';
    const dotByStatus  = { on:'🟢', soon:'🟡', maintenance:'🔴', off:'⚫' };
    const textByStatus = { on:'Включено', soon:'Скоро', maintenance:'Техработы', off:'Отключено' };
    list.innerHTML = items.map(ct => {
        const st = flagStatus(ct.status);
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 16px;background:var(--card);border:1px solid var(--border);border-radius:12px">
            <div>
                <div style="font-weight:600;color:#fff;font-size:14px">${escHtml(ct.label)}</div>
                ${ct.description ? `<div style="color:var(--text);font-size:12px;margin-top:3px">${escHtml(ct.description)}</div>` : ''}
            </div>
            <div style="white-space:nowrap;font-size:12px;font-family:'JetBrains Mono',monospace;flex-shrink:0">${dotByStatus[st]||'🟢'} ${textByStatus[st]||'Включено'}</div>
        </div>`;
    }).join('');
}

// Общий помощник для точечного сохранения части site_flags напрямую в Supabase
// (в обход edge-функции) — тот же приём, что уже используется для баннера «Сервер запущен».
async function saveSiteFlagsPatch(partialFlags) {
    const newFlags = Object.assign({}, window.siteFlags, partialFlags);
    window.siteFlags = newFlags;
    try {
        const existingRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { headers: H });
        const existing = await existingRes.json();
        let saveRes;
        if (Array.isArray(existing) && existing.length) {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings?key=eq.site_flags', { method:'PATCH', headers: H, body: JSON.stringify({ value: newFlags }) });
        } else {
            saveRes = await fetch(SUPABASE_URL + '/rest/v1/site_settings', { method:'POST', headers: H, body: JSON.stringify({ key:'site_flags', value: newFlags }) });
        }
        if (!saveRes.ok) {
            const errBody = await saveRes.text().catch(()=> '');
            console.error('saveSiteFlagsPatch: сервер отклонил сохранение', saveRes.status, errBody);
            return false;
        }
        return true;
    } catch(e) { console.error('saveSiteFlagsPatch error', e); return false; }
}

// ─── ОПРОСНИК НА ГЛАВНОЙ ───────────────────────────────────────
// Полностью управляется владельцем: вопрос, варианты ответа и сброс голосов —
// всё редактируется прямо в панели, без обращения ко мне за правками.
function renderPollBlock() {
    const wrap = document.getElementById('main-poll-block');
    if (!wrap) return;
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const poll = f.poll || DEFAULT_SITE_FLAGS.poll;
    const options = Array.isArray(poll.options) ? poll.options : [];
    if (!poll.active || !poll.question || options.length < 2) { wrap.style.display = 'none'; return; }
    wrap.style.display = '';
    const votedBy = poll.votedBy || {};
    const counts = {};
    options.forEach(o => { counts[o.id] = 0; });
    Object.values(votedBy).forEach(optId => { if (counts[optId] !== undefined) counts[optId]++; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const myVote = window.currentUser ? votedBy[window.currentUser.id] : undefined;
    let bodyHtml;
    if (!window.currentUser) {
        bodyHtml = options.map(o => `<div class="poll-option-btn" style="opacity:0.6;cursor:default">${escHtml(o.text)}</div>`).join('')
            + `<div style="margin-top:6px"><button class="btn-primary" onclick="openModal('auth')">Войти, чтобы проголосовать</button></div>`;
    } else if (myVote === undefined) {
        bodyHtml = options.map(o => `<button type="button" class="poll-option-btn" onclick="castPollVote('${o.id}')">${escHtml(o.text)}</button>`).join('');
    } else {
        bodyHtml = options.map(o => {
            const c = counts[o.id] || 0;
            const pct = total ? Math.round(c / total * 100) : 0;
            const mine = String(myVote) === String(o.id);
            return `<div class="poll-result-row"${mine ? ' style="border-color:rgba(0,245,255,0.4)"' : ''}>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px"><span>${escHtml(o.text)}${mine ? ' ✅' : ''}</span><span style="color:var(--text)">${pct}% (${c})</span></div>
                <div class="poll-bar-track"><div class="poll-bar-fill" style="width:${pct}%"></div></div>
            </div>`;
        }).join('') + `<div style="margin-top:4px;color:var(--text);font-size:12px">Всего проголосовало: ${total}</div>`;
    }
    wrap.innerHTML = `<div style="margin-bottom:14px"><div class="section-title" style="font-size:20px">${escHtml(poll.question)}</div></div><div style="display:flex;flex-direction:column;gap:10px">${bodyHtml}</div>`;
}

window.castPollVote = async function(optionId) {
    if (!window.currentUser) { notify('Войдите в аккаунт, чтобы проголосовать', false); openModal('auth'); return; }
    const poll = (window.siteFlags && window.siteFlags.poll) || DEFAULT_SITE_FLAGS.poll;
    if (!poll.active || !Array.isArray(poll.options) || poll.options.length < 2) return;
    if (poll.votedBy && poll.votedBy[window.currentUser.id] !== undefined) return; // уже голосовал
    const votedBy = Object.assign({}, poll.votedBy || {}, { [window.currentUser.id]: optionId });
    const newPoll = Object.assign({}, poll, { votedBy });
    window.siteFlags = Object.assign({}, window.siteFlags, { poll: newPoll });
    renderPollBlock(); // сразу показываем результат, не дожидаясь ответа сервера
    const ok = await saveSiteFlagsPatch({ poll: newPoll });
    if (!ok) notify('Голос не сохранился на сервере — попробуйте ещё раз', false);
};

// Добавляет строку варианта ответа в панели владельца
window.addPollOptionRow = function(presetText, presetId, presetVotes) {
    const input = document.getElementById('poll-new-option');
    const text = presetText !== undefined ? presetText : (input?.value.trim() || '');
    if (presetText === undefined && !text) return notify('Введите текст варианта', false);
    const id = presetId || ('opt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7));
    const list = document.getElementById('poll-options-list');
    if (!list) return;
    const row = document.createElement('div');
    row.className = 'owner-toggle poll-option-row';
    row.dataset.id = id;
    row.style.cssText = 'cursor:default;gap:8px';
    row.innerHTML = `
        <input type="text" class="form-input poll-option-text" value="${escHtml(text)}" placeholder="Текст варианта" style="flex:1;padding:6px 8px;font-size:13px">
        <span style="font-size:12px;color:var(--text);white-space:nowrap;font-family:'JetBrains Mono',monospace">${presetVotes||0} голос.</span>
        <button type="button" onclick="this.closest('.poll-option-row').remove()" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:16px" title="Удалить">🗑</button>
    `;
    list.appendChild(row);
    if (input && presetText === undefined) input.value = '';
};

// Перерисовывает форму опросника в панели владельца из сохранённых данных (вместе с текущим счётом голосов)
function syncPollAdmin() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const poll = f.poll || DEFAULT_SITE_FLAGS.poll;
    const activeCb = document.getElementById('poll-active');
    if (activeCb) activeCb.checked = poll.active === true;
    const qEl = document.getElementById('poll-question');
    if (qEl && document.activeElement !== qEl) qEl.value = poll.question || '';
    const list = document.getElementById('poll-options-list');
    if (list) {
        list.innerHTML = '';
        const votedBy = poll.votedBy || {};
        const counts = {};
        (poll.options || []).forEach(o => { counts[o.id] = 0; });
        Object.values(votedBy).forEach(optId => { if (counts[optId] !== undefined) counts[optId]++; });
        (poll.options || []).forEach(o => addPollOptionRow(o.text, o.id, counts[o.id] || 0));
    }
}

window.savePoll = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    const question = document.getElementById('poll-question')?.value.trim() || '';
    const active = document.getElementById('poll-active')?.checked === true;
    const options = [];
    document.querySelectorAll('#poll-options-list .poll-option-row').forEach(row => {
        const text = row.querySelector('.poll-option-text')?.value.trim();
        if (!text) return;
        options.push({ id: row.dataset.id, text });
    });
    if (active && (!question || options.length < 2)) {
        return notify('Чтобы показать опрос на сайте — заполните вопрос и минимум 2 варианта ответа', false);
    }
    const currentPoll = (window.siteFlags && window.siteFlags.poll) || DEFAULT_SITE_FLAGS.poll;
    // Если какой-то вариант удалили — голоса за него просто перестанут учитываться в результатах
    const poll = Object.assign({}, currentPoll, { question, options, active });
    const ok = await saveSiteFlagsPatch({ poll });
    renderPollBlock();
    syncPollAdmin();
    notify(ok ? 'Опрос сохранён' : 'Опрос применён у вас, но не сохранился на сервере — проверьте права (RLS) на site_settings', ok);
};

window.resetPollVotes = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    if (!confirm('Сбросить все голоса в этом опросе? Действие необратимо.')) return;
    const currentPoll = (window.siteFlags && window.siteFlags.poll) || DEFAULT_SITE_FLAGS.poll;
    const poll = Object.assign({}, currentPoll, { votedBy: {} });
    const ok = await saveSiteFlagsPatch({ poll });
    renderPollBlock();
    syncPollAdmin();
    notify(ok ? 'Голоса сброшены' : 'Не удалось сохранить сброс на сервере', ok);
};

// Добавляет строку своей категории в панель владельца (используется и при первой
// загрузке формы из сохранённых данных, и при нажатии «Добавить»)
window.addCustomToggleRow = function(presetLabel, presetStatus, presetDesc, presetId) {
    const nameInput = document.getElementById('custom-toggle-new-name');
    const label = presetLabel !== undefined ? presetLabel : (nameInput?.value.trim() || '');
    if (presetLabel === undefined && !label) return notify('Введите название категории', false);
    const id = presetId || ('custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7));
    const list = document.getElementById('custom-toggles-list');
    if (!list) return;
    const row = document.createElement('div');
    row.className = 'owner-toggle custom-toggle-row';
    row.dataset.id = id;
    row.style.cssText = 'cursor:default;flex-direction:column;align-items:stretch;gap:6px;padding:10px';
    row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <input type="text" class="form-input custom-toggle-label" value="${escHtml(label)}" placeholder="Название категории" style="flex:1;padding:6px 8px;font-size:13px">
          <select class="form-input custom-toggle-status" style="width:auto;padding:5px 8px;font-size:12px">
            <option value="on">✅ Включено</option><option value="soon">🚧 Скоро</option><option value="maintenance">🛠️ Техработы</option><option value="off">⚫ Отключено</option>
          </select>
          <button type="button" onclick="this.closest('.custom-toggle-row').remove()" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:16px;flex-shrink:0" title="Удалить">🗑</button>
        </div>
        <input type="text" class="form-input custom-toggle-desc" placeholder="Описание для табло на Главной (необязательно)" style="font-size:12px;padding:6px 8px">
    `;
    list.appendChild(row);
    const statusSel = row.querySelector('.custom-toggle-status');
    if (statusSel) statusSel.value = presetStatus || 'on';
    const descInput = row.querySelector('.custom-toggle-desc');
    if (descInput && presetDesc) descInput.value = presetDesc;
    if (nameInput && presetLabel === undefined) nameInput.value = '';
};

// Перерисовывает список своих категорий и тексты статусов в панели владельца из сохранённых данных
function syncCustomTogglesAdmin() {
    const list = document.getElementById('custom-toggles-list');
    if (list) {
        list.innerHTML = '';
        const f = window.siteFlags || DEFAULT_SITE_FLAGS;
        (f.customToggles || []).forEach(ct => addCustomToggleRow(ct.label, ct.status, ct.description, ct.id));
    }
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const soonEl = document.getElementById('status-msg-soon');
    if (soonEl && document.activeElement !== soonEl) soonEl.value = (f.statusMessages && f.statusMessages.soon) || '';
    const maintEl = document.getElementById('status-msg-maintenance');
    if (maintEl && document.activeElement !== maintEl) maintEl.value = (f.statusMessages && f.statusMessages.maintenance) || '';
}

function canRegisterNow() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    return f.registration_open !== false;
}

// ─── ПОЛНАЯ ОСТАНОВКА САЙТА (отдельный "большой рубильник") ──
// В отличие от разделов/услуг выше, этот флаг гасит вообще всё для
// обычных посетителей полноэкранным экраном техобслуживания. Владелец
// и Заместитель Главного Владельца по-прежнему видят обычный сайт,
// чтобы можно было включить всё обратно.
function renderMaintenanceOverlay() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const m = f.maintenance || DEFAULT_SITE_FLAGS.maintenance;
    const overlay = document.getElementById('maintenance-overlay');
    if (!overlay) return;
    const bypass = isOwner(window.currentUser);
    const expired = m.until && Date.now() >= new Date(m.until).getTime();   // «на время» истекло — сайт снова открыт
    if (m.active === true && !expired && !bypass) {
        overlay.style.display = 'flex';
        const textEl = document.getElementById('maintenance-overlay-text');
        if (textEl) textEl.textContent = (m.message || DEFAULT_SITE_FLAGS.maintenance.message) + (m.until ? '\n\n⏰ Вернёмся примерно: ' + fmtUntil(m.until) : '');
    } else {
        overlay.style.display = 'none';
    }
}

async function db(path, opts) {
    let res;
    try {
        res = await fetch(SUPABASE_URL + '/rest/v1/' + path, { headers: H, ...opts });
    } catch (networkErr) {
        throw new Error('Нет связи с сервером. Проверьте интернет-соединение и попробуйте снова.');
    }
    let json = null;
    try { json = await res.json(); } catch (e) { json = null; }
    if (!res.ok) {
        const msg = (json && (json.message || json.hint || json.error_description || json.error)) || ('Ошибка сервера (' + res.status + ')');
        const err = new Error(msg);
        err.status = res.status;
        throw err;
    }
    return json;
}

// FIX: раньше кнопки форм не давали никакой обратной связи, пока идёт запрос —
// казалось, что «кнопка не нажимается». Теперь кнопка блокируется и показывает
// «Отправка...», а при ошибке — понятное сообщение вместо тишины.
function setModalBusy(modalId, busy, busyText) {
    const btn = document.querySelector('#modal-' + modalId + ' .form-submit');
    if (!btn) return;
    if (busy) {
        btn.dataset.origText = btn.dataset.origText || btn.textContent;
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.style.cursor = 'wait';
        btn.textContent = busyText || 'Отправка...';
    } else {
        btn.disabled = false;
        btn.style.opacity = '';
        btn.style.cursor = '';
        if (btn.dataset.origText) btn.textContent = btn.dataset.origText;
    }
}

async function sendDiscordWebhook(url, embed) {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    if (f.webhooks_enabled === false) { console.warn('Webhook пропущен: отправка в Discord отключена администрацией'); return; }
    try {
        await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ embeds: [embed] })
        });
    } catch(e) { console.warn('Webhook error:', e); }
}

function notify(msg, ok = true) {
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;bottom:24px;right:24px;z-index:9999;padding:14px 22px;border-radius:14px;font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:600;letter-spacing:0.5px;color:#fff;background:${ok?'rgba(34,197,94,0.15)':'rgba(239,68,68,0.15)'};border:1px solid ${ok?'rgba(34,197,94,0.4)':'rgba(239,68,68,0.4)'};backdrop-filter:blur(12px);box-shadow:0 8px 32px rgba(0,0,0,0.4);transition:all 0.3s`;
    el.textContent = (ok ? '✓ ' : '✕ ') + msg;
    document.body.appendChild(el);
    setTimeout(() => { el.style.opacity='0'; setTimeout(()=>el.remove(),300); }, 3200);
}

// ─── URL ROUTING ──────────────────────────────

const VALID_TABS = ['main','portal','rules','profile'];
// Команда и Новости теперь отображаются прямо на главной странице — старые ссылки #team и #news ведут на главную
const LEGACY_TAB_REDIRECTS = { team: 'main', news: 'main' };

window.navigateTo = function(tab, section) {
    tab = LEGACY_TAB_REDIRECTS[tab] || tab;
    let hash = '#' + tab;
    if (section) hash += '/' + section;
    history.pushState({ tab, section: section||null }, '', hash);
    switchTab(tab, false);
    if (section && tab === 'portal') setTimeout(() => switchPortal(section), 50);
};

function readHash() {
    const hash = location.hash.replace('#','');
    if (!hash) return;
    const [tabRaw, section] = hash.split('/');
    const tab = LEGACY_TAB_REDIRECTS[tabRaw] || tabRaw;
    if (VALID_TABS.includes(tab)) {
        switchTab(tab, false);
        if (section && tab === 'portal') setTimeout(() => switchPortal(section), 50);
    }
}

window.addEventListener('popstate', () => readHash());

// ─── MOBILE MENU ──────────────────────────────

window.toggleMobileMenu = function() {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('burger-btn');
    const open = nav.classList.toggle('open');
    btn.textContent = open ? '✕' : '☰';
};

window.closeMobileMenu = function() {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('burger-btn');
    if (nav) nav.classList.remove('open');
    if (btn) btn.textContent = '☰';
};

// ─── NAV / TAB SWITCHING ──────────────────────

window.switchTab = function(tab, updateHistory = true) {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const tabStatus = flagStatus(f.tabs ? f.tabs[tab] : undefined);
    if (!isOwner(window.currentUser) && (tabStatus === 'soon' || tabStatus === 'maintenance')) {
        showServiceStatus(tabStatus, tab);
        return;
    }
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));

    const t = document.getElementById('tab-' + tab);
    if (t) t.classList.add('active');
    const b = document.getElementById('nav-' + tab);
    if (b) b.classList.add('active');
    const mb = document.getElementById('mnav-' + tab);
    if (mb) mb.classList.add('active');

    if (updateHistory) history.pushState({ tab }, '', '#' + tab);

    if (tab === 'profile') renderProfile();
    if (tab === 'portal')  initPortal();
    if (tab === 'main')  { loadCriminalCounters(); loadTeamPublic(); }
    if (tab === 'rules')   renderRuleSection('discord', 'rules-discord-list');
};

window.switchPortal = function(section) {
    document.querySelectorAll('[id^="portal-"]').forEach(el => {
        if (el.id !== 'portal-main-view' && el.id !== 'portal-faction-view') el.style.display = 'none';
    });
    document.querySelectorAll('.portal-nav-btn').forEach(b => b.classList.remove('active'));

    const mainView    = document.getElementById('portal-main-view');
    const factionView = document.getElementById('portal-faction-view');
    if (mainView)    mainView.style.display = '';
    if (factionView) factionView.style.display = 'none';

    const el = document.getElementById('portal-' + section);
    if (el) el.style.display = 'block';
    document.querySelectorAll('.portal-nav-btn').forEach(b => {
        if (b.dataset.section === section) b.classList.add('active');
    });

    if (section === 'mydocs')         loadMyDocs();
    if (section === 'admin-requests') loadAdminRequests();
    if (section === 'passports')      loadPassports();
};

function initPortal() {
    const btnAdmin = document.getElementById('btn-admin-requests');
    const btnDocs  = document.getElementById('btn-passports');
    if (btnAdmin) btnAdmin.style.display = isAdmin(window.currentUser) ? '' : 'none';
    const canSeeDocs = canManageDocs(window.currentUser) || isMedic(window.currentUser) || isService(window.currentUser);
    if (btnDocs) {
        btnDocs.style.display = canSeeDocs ? '' : 'none';
        btnDocs.textContent = (isMedic(window.currentUser) && !canManageDocs(window.currentUser)) ? '🏥 Мед. книжки' : '📋 Документы';
    }
}

// ─── FACTION PORTAL ───────────────────────────

const FACTION_INFO = {
    fsb:        { icon:'🕵️', name:'ФСБ',               sub:'Федеральная служба безопасности',    type:'gov' },
    fso:        { icon:'🛡️', name:'ФСО',               sub:'Федеральная служба охраны',           type:'gov' },
    sobr:       { icon:'🪖', name:'СОБР',               sub:'Спецотряд быстрого реагирования',    type:'gov' },
    police:     { icon:'🚔', name:'Патрульная Полиция', sub:'Правопорядок и патрулирование',      type:'gov' },
    prokuratura:{ icon:'⚖️', name:'Прокуратура',        sub:'Надзор за законностью',              type:'gov' },
    advokatura: { icon:'👨‍⚖️',name:'Адвокатура',        sub:'Защита прав граждан',               type:'gov' },
    court:      { icon:'🏛️', name:'Верховный Суд',      sub:'Высшая судебная инстанция',          type:'gov' },
    gtrk:       { icon:'📺', name:'ГТРК',               sub:'Государственная телерадиокомпания',  type:'gov' },
    mchs:       { icon:'🚑', name:'МЧС',                sub:'Министерство чрезвычайных ситуаций', type:'service' },
    hospital:   { icon:'🏥', name:'Городская Больница', sub:'Стационарное лечение и мед. книжки', type:'service' },
    hars:       { icon:'🔧', name:'ХАРС',               sub:'Служба дорожной помощи и эвакуации', type:'service' },
    opg:        { icon:'💀', name:'ОПГ',                sub:'Организованная преступная группа',   type:'criminal' },
    mafia:      { icon:'🤵', name:'Мафия',              sub:'Итальянская криминальная организация',type:'criminal'},
};

const FACTION_PORTAL_ACTIONS = {
    gov: [
        { icon:'🏛️', title:'Вступить во фракцию', desc:'Подать заявление на вступление', action:"requireAuth(function(){openModal('faction-join')})" },
        { icon:'🪪', title:'Оформить паспорт', desc:'Гражданский паспорт', action:"requireAuth(function(){openModal('passport')})" },
        { icon:'📋', title:'Обращение в Правительство', desc:'Жалоба или предложение', action:"requireAuth(function(){openModal('government')})" },
    ],
    service: [
        { icon:'🏛️', title:'Вступить во фракцию', desc:'Подать заявление', action:"requireAuth(function(){openModal('faction-join')})" },
        { icon:'🏥', title:'Мед. книжка', desc:'Получить медицинскую книжку', action:"requireAuth(function(){openModal('medbook')})" },
    ],
};

window.goToFaction = function(factionKey) {
    const info = FACTION_INFO[factionKey];
    if (!info) return;
    navigateTo('portal');
    setTimeout(() => {
        const mainView    = document.getElementById('portal-main-view');
        const factionView = document.getElementById('portal-faction-view');
        if (mainView)    mainView.style.display = 'none';
        if (factionView) factionView.style.display = 'block';
        document.getElementById('faction-portal-icon').textContent = info.icon;
        document.getElementById('faction-portal-name').textContent = info.name;
        document.getElementById('faction-portal-sub').textContent  = info.sub;
        const content = document.getElementById('faction-portal-content');
        if (info.type === 'criminal') {
            renderCriminalPortal(factionKey, content);
        } else {
            const actions = FACTION_PORTAL_ACTIONS[info.type] || FACTION_PORTAL_ACTIONS.gov;
            content.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;margin-top:8px">${actions.map(a=>`<div class="portal-card" onclick="${a.action}"><span class="portal-icon">${a.icon}</span><div class="portal-title">${a.title}</div><div class="portal-desc">${a.desc}</div></div>`).join('')}</div>`;
        }
    }, 60);
};

async function renderCriminalPortal(factionKey, container) {
    const isMafia = factionKey === 'mafia';
    const limit   = isMafia ? MAFIA_MAX : OPG_MAX;
    const type    = isMafia ? 'mafia' : 'opg';
    let count = 0;
    try { const rows = await db(`criminal_gangs?type=eq.${type}&status=eq.active`); count = Array.isArray(rows) ? rows.length : 0; } catch(e) {}
    const canCreate = count < limit;
    const limitText = isMafia ? `Максимум ${MAFIA_MAX} Мафия на сервере` : `Максимум ${OPG_MAX} ОПГ банды на сервере`;
    let gangsList = '';
    try {
        const gangs = await db(`criminal_gangs?type=eq.${type}&status=eq.active&order=created_at.asc`);
        if (Array.isArray(gangs) && gangs.length) {
            gangsList = `<div style="margin-top:24px"><div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:12px">${isMafia ? '🤵 Активные организации' : '💀 Активные банды'}</div><div style="display:grid;gap:10px">${gangs.map(g=>`<div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px"><div><div style="font-weight:700;color:#fff;font-size:16px">${escHtml(g.name)} ${g.tag?`<span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--cyan);background:rgba(0,245,255,0.1);padding:2px 8px;border-radius:4px">[${escHtml(g.tag)}]</span>`:''}</div><div style="color:var(--text);font-size:13px;margin-top:2px">${escHtml(g.description||'')}</div><div style="color:#334155;font-family:'JetBrains Mono',monospace;font-size:11px;margin-top:4px">Основатель: ${escHtml(g.founder||'—')}</div></div><button onclick="requireAuth(function(){openOPGJoin(${g.id},'${type}')})" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;padding:8px 14px;border-radius:10px;cursor:pointer;white-space:nowrap;flex-shrink:0">Вступить →</button></div>`).join('')}</div></div>`;
        }
    } catch(e) {}
    container.innerHTML = `<div class="opg-counter" style="margin-top:8px"><div class="opg-counter-item"><div class="opg-counter-num ${count >= limit ? 'red' : ''}">${count}/${limit}</div><div class="opg-counter-label">${isMafia ? 'Мафий' : 'ОПГ банд'}</div></div><div class="opg-counter-item" style="flex:3;text-align:left;padding:16px 20px"><div style="color:${count >= limit ? '#f87171' : '#22c55e'};font-weight:600;font-size:15px">${count >= limit ? '⛔ Лимит достигнут — создание недоступно' : '✓ Можно создать новую ' + (isMafia ? 'Мафию' : 'ОПГ')}</div><div style="color:var(--text);font-size:13px;margin-top:2px">${limitText}</div></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px"><div class="portal-card ${canCreate?'':'disabled-card'}" onclick="${canCreate?`requireAuth(function(){openCriminalCreate('${type}')})`:'notify(\'Лимит банд достигнут\',false)'}" style="${!canCreate?'opacity:0.45;cursor:not-allowed':''}"><span class="portal-icon">${isMafia?'🤵':'💀'}</span><div class="portal-title">Создать</div><div class="portal-desc">${canCreate?'Основать новую '+(isMafia?'Мафию':'ОПГ'):'Лимит исчерпан'}</div></div><div class="portal-card" onclick="requireAuth(function(){openCriminalJoin('${type}')})"><span class="portal-icon">📋</span><div class="portal-title">Вступить</div><div class="portal-desc">Подать заявку в существующую ${isMafia?'организацию':'банду'}</div></div></div>${gangsList}`;
}

window.closeFactionPortal = function() {
    const mainView    = document.getElementById('portal-main-view');
    const factionView = document.getElementById('portal-faction-view');
    if (mainView)    mainView.style.display = '';
    if (factionView) factionView.style.display = 'none';
    switchPortal('services');
};

// ─── CRIMINAL GANG ACTIONS ────────────────────

window.openCriminalCreate = function(type) {
    if (type === 'mafia') openModal('mafia-create');
    else openModal('opg-create');
    const field = document.getElementById(type === 'mafia' ? 'mafia-create-username' : 'opg-create-username');
    if (field && window.currentUser) field.value = window.currentUser.username;
};

window.openCriminalJoin = async function(type) {
    if (type === 'mafia') {
        if (window.currentUser) { const f = document.getElementById('mafia-join-username'); if (f) f.value = window.currentUser.username; }
        openModal('mafia-join');
    } else {
        const sel = document.getElementById('opg-join-select');
        if (sel) {
            sel.innerHTML = '<option>Загрузка...</option>';
            const gangs = await db('criminal_gangs?type=eq.opg&status=eq.active');
            sel.innerHTML = (Array.isArray(gangs) && gangs.length) ? gangs.map(g=>`<option value="${g.id}">${escHtml(g.name)}</option>`).join('') : '<option value="">Нет активных ОПГ</option>';
        }
        if (window.currentUser) { const f = document.getElementById('opg-join-username'); if (f) f.value = window.currentUser.username; }
        openModal('opg-join');
    }
};

window.openOPGJoin = function(gangId, type) {
    openCriminalJoin(type);
    setTimeout(() => { const sel = document.getElementById('opg-join-select'); if (sel) sel.value = gangId; }, 300);
};

window.submitCreateOpg = async function() {
    const u = document.getElementById('opg-create-username').value.trim();
    const name = document.getElementById('opg-create-name').value.trim();
    const desc = document.getElementById('opg-create-desc').value.trim();
    const tag  = document.getElementById('opg-create-tag').value.trim().toUpperCase();
    if (!u || !name) return notify('Заполните обязательные поля', false);
    setModalBusy('opg-create', true);
    try {
        const existing = await db('criminal_gangs?type=eq.opg&status=eq.active');
        if (Array.isArray(existing) && existing.length >= OPG_MAX) return notify(`Лимит ОПГ (${OPG_MAX}) достигнут!`, false);
        const res = await db('criminal_gangs', { method:'POST', body: JSON.stringify({ type:'opg', name, description:desc, tag, founder:u, status:'active', created_by: window.currentUser?.id }) });
        if (!res || !res[0]) throw new Error('Сервер не подтвердил создание');
        await db('requests', { method:'POST', body: JSON.stringify({ type:'opg_create', username:u, char_name:name, note:desc, faction:tag, status:'pending', user_id: window.currentUser?.id }) });
        closeModal('opg-create'); notify('ОПГ «' + name + '» создана! Ожидайте подтверждения администрации.'); loadCriminalCounters();
    } catch (e) { notify('Ошибка при создании ОПГ: ' + (e.message||'неизвестная ошибка'), false); }
    finally { setModalBusy('opg-create', false); }
};

window.submitCreateMafia = async function() {
    const u = document.getElementById('mafia-create-username').value.trim();
    const name = document.getElementById('mafia-create-name').value.trim();
    const desc = document.getElementById('mafia-create-desc').value.trim();
    if (!u || !name) return notify('Заполните обязательные поля', false);
    setModalBusy('mafia-create', true);
    try {
        const existing = await db('criminal_gangs?type=eq.mafia&status=eq.active');
        if (Array.isArray(existing) && existing.length >= MAFIA_MAX) return notify(`Лимит Мафий (${MAFIA_MAX}) достигнут!`, false);
        const res = await db('criminal_gangs', { method:'POST', body: JSON.stringify({ type:'mafia', name, description:desc, tag:'', founder:u, status:'active', created_by: window.currentUser?.id }) });
        if (!res || !res[0]) throw new Error('Сервер не подтвердил создание');
        await db('requests', { method:'POST', body: JSON.stringify({ type:'mafia_create', username:u, char_name:name, note:desc, status:'pending', user_id: window.currentUser?.id }) });
        closeModal('mafia-create'); notify('Мафия «' + name + '» создана! Ожидайте подтверждения.'); loadCriminalCounters();
    } catch (e) { notify('Ошибка при создании: ' + (e.message||'неизвестная ошибка'), false); }
    finally { setModalBusy('mafia-create', false); }
};

window.submitJoinOpg = async function() {
    const u = document.getElementById('opg-join-username').value.trim();
    const gangId = document.getElementById('opg-join-select').value;
    const reason = document.getElementById('opg-join-reason').value.trim();
    if (!u || !gangId) return notify('Заполните все поля', false);
    setModalBusy('opg-join', true);
    try {
        await db('requests', { method:'POST', body: JSON.stringify({ type:'opg_join', username:u, note:reason, experience:String(gangId), status:'pending', user_id: window.currentUser?.id }) });
        closeModal('opg-join'); notify('Заявка на вступление в ОПГ отправлена!');
    } catch (e) { notify('Не удалось отправить заявку: ' + (e.message||'неизвестная ошибка'), false); }
    finally { setModalBusy('opg-join', false); }
};

window.submitJoinMafia = async function() {
    const u = document.getElementById('mafia-join-username').value.trim();
    const reason = document.getElementById('mafia-join-reason').value.trim();
    if (!u) return notify('Введите никнейм', false);
    setModalBusy('mafia-join', true);
    try {
        await db('requests', { method:'POST', body: JSON.stringify({ type:'mafia_join', username:u, note:reason, status:'pending', user_id: window.currentUser?.id }) });
        closeModal('mafia-join'); notify('Заявка на вступление в Мафию отправлена!');
    } catch (e) { notify('Не удалось отправить заявку: ' + (e.message||'неизвестная ошибка'), false); }
    finally { setModalBusy('mafia-join', false); }
};

// ─── CRIMINAL COUNTERS ────────────────────────

window.loadCriminalCounters = async function() {
    try {
        const [opgs, mafias] = await Promise.all([db('criminal_gangs?type=eq.opg&status=eq.active'), db('criminal_gangs?type=eq.mafia&status=eq.active')]);
        const opgCount = Array.isArray(opgs) ? opgs.length : 0;
        const mafiaCount = Array.isArray(mafias) ? mafias.length : 0;
        const opgBadge = document.getElementById('opg-counter-badge');
        const mafiaBadge = document.getElementById('mafia-counter-badge');
        if (opgBadge)   opgBadge.innerHTML   = `<span style="color:${opgCount >= OPG_MAX ? '#f87171' : 'var(--text)'}">${opgCount}/${OPG_MAX} банды активны</span>`;
        if (mafiaBadge) mafiaBadge.innerHTML = `<span style="color:${mafiaCount >= MAFIA_MAX ? '#f87171' : 'var(--text)'}">${mafiaCount}/${MAFIA_MAX} организаций</span>`;
    } catch(e) {}
};

// ─── MODALS ───────────────────────────────────

// Некоторые формы открываются не только с самой карточки услуги (у неё есть data-flag-service
// и её onclick подменяется на showServiceStatus), но и с других мест — например, с кнопок
// быстрых действий на странице конкретной фракции. Чтобы статус «Скоро»/«Техработы»/«Скрыто»
// реально блокировал отправку заявки отовсюду, а не только с одной кнопки, проверяем статус
// централизованно — прямо внутри openModal()/openAppealModal().
const MODAL_TO_SERVICE_KEY = {
    passport:'passport', medbook:'medbook', license:'license', 'driving-license':'driving-license',
    'faction-join':'faction-join', court:'court', government:'government', lawyer:'lawyer',
    home:'home', credit:'credit', utility:'utility',
    'opg-create':'opg-mafia', 'opg-join':'opg-mafia', 'mafia-create':'opg-mafia', 'mafia-join':'opg-mafia'
};
const APPEAL_TYPE_TO_SERVICE_KEY = {
    'Вотум недоверия': 'vote-no-confidence',
    'Вотум доверия': 'vote-confidence',
    'Жалоба': 'complaint',
    'Похвала': 'praise'
};

// Универсальная проверка «можно ли сейчас пользоваться функцией» (используют банк и другие модули)
window.canUseFeature = function(key) { return canOpenGatedModal(key); };

// Возвращает true, если форму можно открыть (статус «Включено» или пользователь — владелец).
// Если нельзя — сама показывает нужное сообщение и возвращает false.
function canOpenGatedModal(serviceKey) {
    if (!serviceKey || isOwner(window.currentUser)) return true;
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const status = flagStatus(f.services ? f.services[serviceKey] : undefined);
    if (status === 'on') return true;
    if (status === 'off') { notify('Этот раздел временно недоступен', false); return false; }
    showServiceStatus(status, serviceKey);
    return false;
}

window.openModal = function(id) {
    if (!canOpenGatedModal(MODAL_TO_SERVICE_KEY[id])) return;
    const m = document.getElementById('modal-' + id);
    if (m) m.classList.add('open');
    if (window.currentUser) {
        ['passport','medbook','license','dl','faction','court','gov','lawyer','opg-create','opg-join','mafia-create','mafia-join','home','credit','appeal'].forEach(p => {
            const el = document.getElementById(p + '-username');
            if (el) el.value = window.currentUser.username;
        });
    }
};

window.openAppealModal = function(presetType) {
    if (!canOpenGatedModal(APPEAL_TYPE_TO_SERVICE_KEY[presetType])) return;
    openModal('appeal');
    const hidden = document.getElementById('appeal-type-value');
    if (hidden) hidden.value = presetType || '';
    const title = document.getElementById('appeal-modal-title');
    if (title) title.textContent = presetType || 'Обращение к администрации';
    const confirmCb = document.getElementById('appeal-confirm');
    if (confirmCb) confirmCb.checked = false;
};

window.closeModal = function(id) {
    const m = document.getElementById('modal-' + id);
    if (m) m.classList.remove('open');
};

document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

window.requireAuth = function(fn) {
    if (!window.currentUser) { notify('Войдите в аккаунт', false); openModal('auth'); return; }
    fn();
};

const COMING_SOON_INFO = {
    home:   { icon:'🏠', title:'Скоро!', desc:'Приобретение и управление недвижимостью появится на портале в ближайших обновлениях.' },
    credit: { icon:'💳', title:'Скоро!', desc:'Оформление кредита на жильё, авто или бизнес появится на портале в ближайших обновлениях.' },
    trucker:   { icon:'🚛', title:'Дальнобойщик — скоро!', desc:'Перевозка грузов между городами, свой тягач и стабильный заработок. Устройство на работу откроется в ближайшем обновлении.' },
    busdriver: { icon:'🚌', title:'Водитель автобуса — скоро!', desc:'Городские маршруты, расписание и пассажиры. Устройство на работу откроется в ближайшем обновлении.' },
};

window.showComingSoon = function(key, factionName) {
    let info = COMING_SOON_INFO[key] || { icon:'🏗️', title:'Скоро!', desc:'Раздел в разработке.' };
    if (key === 'faction-soon') {
        info = { icon:'🚧', title:(factionName || 'Фракция') + ' — скоро откроется!', desc:'Вступление во фракцию «' + (factionName || '') + '» временно недоступно — набор откроется в ближайшем обновлении.' };
    }
    const el = document.getElementById('fullscreen-cs');
    if (!el) return;
    const iconEl  = document.getElementById('fs-cs-icon');
    const titleEl = document.getElementById('fs-cs-title');
    const descEl  = document.getElementById('fs-cs-desc');
    if (iconEl)  iconEl.textContent  = info.icon;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl)  descEl.textContent  = info.desc;
    el.classList.add('open');
};

window.closeComingSoon = function() {
    document.getElementById('fullscreen-cs')?.classList.remove('open');
};

window.switchAuthTab = function(tab) {
    document.getElementById('auth-login-form').style.display    = tab === 'login'    ? '' : 'none';
    document.getElementById('auth-register-form').style.display = tab === 'register' ? '' : 'none';
    document.getElementById('auth-tab-login').classList.toggle('active',    tab === 'login');
    document.getElementById('auth-tab-register').classList.toggle('active', tab === 'register');
};

// ─── AUTH ─────────────────────────────────────

window.handleRegister = async function() {
    if (!canRegisterNow()) return notify('Регистрация временно отключена администрацией', false);
    const dUserRaw = document.getElementById('reg-discord-username').value.trim().replace(/^@/, '');
    const dUser = dUserRaw.toLowerCase();
    const p  = document.getElementById('reg-password').value;
    const p2 = document.getElementById('reg-password2').value;
    if (!dUser || !p) return notify('Заполните все поля', false);
    if (!/^[a-z0-9._]{2,32}$/.test(dUser)) return notify('Discord Юзернейм может содержать только латинские буквы, цифры, точку и подчёркивание', false);
    if (p !== p2) return notify('Пароли не совпадают', false);
    const pwCheck = checkPasswordStrength(p);
    if (!pwCheck.ok) return notify(pwCheck.reason, false);
    try {
        const res = await callSiteApi('register', { username: dUser, password: p });
        window.currentUser = res.user;
        window._siteToken = res.token;
        localStorage.setItem('nrp_user', JSON.stringify(res.user));
        localStorage.setItem('nrp_token', res.token);
        closeModal('auth'); updateAuthZone(); notify('Добро пожаловать, ' + dUser + '!'); navigateTo('profile');
    } catch (e) { notify('Ошибка регистрации: ' + (e.message||'неизвестная ошибка'), false); }
};

window.handleLogin = async function() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    if (f.login_enabled === false) return notify('Вход в аккаунт временно отключён администрацией сайта', false);
    const u = document.getElementById('login-username').value.trim().replace(/^@/, '').toLowerCase();
    const p = document.getElementById('login-password').value;
    if (!u || !p) return notify('Заполните все поля', false);
    try {
        const res = await callSiteApi('login', { username: u, password: p });
        window.currentUser = res.user;
        window._siteToken = res.token;
        localStorage.setItem('nrp_user', JSON.stringify(res.user));
        localStorage.setItem('nrp_token', res.token);
        closeModal('auth'); updateAuthZone(); notify('Добро пожаловать, ' + u + '!'); renderProfile();
    } catch (e) { notify('Ошибка входа: ' + (e.message||'неизвестная ошибка'), false); }
};

window.logout = function() {
    localStorage.removeItem('nrp_user');
    localStorage.removeItem('nrp_token');
    window.currentUser = null;
    window._siteToken = null;
    updateAuthZone(); navigateTo('main'); notify('Вы вышли из аккаунта');
};

// FIX 3: В кнопке профиля показывается ник + роль + фракция
function updateAuthZone() {
    const zone = document.getElementById('auth-zone');
    updateDiscordMissingIndicators();
    renderMaintenanceOverlay();
    if (!zone) return;
    if (window.currentUser) {
        const role    = window.currentUser.role    || 'Пользователь';
        const faction = window.currentUser.faction || '';
        const roleColor = role !== 'Пользователь' ? 'var(--cyan)' : '#64748b';
        zone.innerHTML = `<button onclick="navigateTo('profile')" style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.05);border:1px solid var(--border);color:#fff;font-family:'Rajdhani',sans-serif;font-weight:600;font-size:14px;padding:8px 14px;border-radius:12px;cursor:pointer;text-align:left">
            <span style="width:36px;height:36px;border-radius:10px;background:rgba(0,245,255,0.15);border:1px solid rgba(0,245,255,0.3);display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:18px;color:var(--cyan);flex-shrink:0">${window.currentUser.username.charAt(0).toUpperCase()}</span>
            <div style="display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-width:0">
                <span style="font-size:14px;font-weight:700;color:#fff;line-height:1.1">${escHtml(window.currentUser.username)}</span>
                <span style="font-size:11px;color:${roleColor};font-family:'JetBrains Mono',monospace;line-height:1.1">${escHtml(role)}</span>
                ${faction ? `<span style="font-size:10px;color:#c084fc;font-family:'JetBrains Mono',monospace;line-height:1.1">${escHtml(faction)}</span>` : ''}
            </div>
        </button>`;
    } else {
        zone.innerHTML = `<button class="btn-primary" onclick="openModal('auth')">Войти</button>`;
    }
}

// ─── PROFILE ──────────────────────────────────

window.renderProfile = async function() {
    const guest  = document.getElementById('profile-guest');
    const user   = document.getElementById('profile-user');
    const adminP = document.getElementById('admin-users-panel');
    if (!guest || !user) return;
    if (!window.currentUser) {
        guest.style.display = ''; user.style.display = 'none';
        if (adminP) adminP.style.display = 'none'; return;
    }
    guest.style.display = 'none'; user.style.display = '';
    loadUserNotifications();

    const avatarLetter = document.getElementById('profile-avatar-letter');
    const avatarImg    = document.getElementById('profile-avatar-img');
    if (avatarLetter) avatarLetter.textContent = window.currentUser.username.charAt(0).toUpperCase();
    if (avatarImg) {
        const savedAvatar = localStorage.getItem('nrp_avatar_' + window.currentUser.id);
        if (savedAvatar) { avatarImg.src = savedAvatar; avatarImg.style.display = 'block'; if (avatarLetter) avatarLetter.style.display = 'none'; }
        else { avatarImg.style.display = 'none'; if (avatarLetter) avatarLetter.style.display = ''; }
    }

    const unEl = document.getElementById('profile-username');
    if (unEl) unEl.textContent = window.currentUser.username;
    const roleEl    = document.getElementById('profile-role-value');
    const roleBadge = document.getElementById('profile-role-badge');
    const role      = window.currentUser.role || 'Пользователь';
    if (roleEl)    roleEl.textContent    = role;
    if (roleBadge) roleBadge.textContent = '⭐ ' + role;
    const faction       = window.currentUser.faction || '';
    const factionEl     = document.getElementById('profile-faction-value');
    const factionBadge  = document.getElementById('profile-faction-badge');
    if (factionEl) factionEl.textContent = faction || '—';
    if (factionBadge) { if (faction) { factionBadge.textContent = '🏛️ ' + faction; factionBadge.style.display = 'inline-flex'; } else { factionBadge.style.display = 'none'; } }

    const pp = document.getElementById('profile-password');
    if (pp) { pp.textContent = '••••••••'; pp.title = 'Пароль защищён и хранится в виде хэша — показать его нельзя, только сменить'; }
    const createdEl = document.getElementById('profile-created');
    if (createdEl) createdEl.textContent = window.currentUser.created_at ? new Date(window.currentUser.created_at).toLocaleDateString('ru-RU') : '—';
    const lastLoginEl = document.getElementById('profile-last-login');
    if (lastLoginEl) lastLoginEl.textContent = window.currentUser.last_login ? new Date(window.currentUser.last_login).toLocaleString('ru-RU') : '—';
    const bioEl = document.getElementById('profile-bio-input');
    if (bioEl) bioEl.value = window.currentUser.bio || '';
    const discordIdEl = document.getElementById('profile-discord-id');
    if (discordIdEl) discordIdEl.value = window.currentUser.discord_id || '';
    updateDiscordMissingIndicators();

    // Значок ОПГ/Мафия, если пользователь состоит в криминальной организации
    const gangBadge = document.getElementById('profile-gang-badge');
    if (gangBadge) {
        if (faction === 'ОПГ' || faction === 'Мафия') { gangBadge.textContent = (faction === 'Мафия' ? '🤵 ' : '💀 ') + faction; gangBadge.style.display = 'inline-flex'; }
        else gangBadge.style.display = 'none';
    }

    try {
        const docs = await db(`requests?user_id=eq.${window.currentUser.id}`);
        if (Array.isArray(docs)) {
            const sd = document.getElementById('stat-docs');
            const sa = document.getElementById('stat-approved');
            const sp = document.getElementById('stat-pending');
            if (sd) sd.textContent = docs.length;
            if (sa) sa.textContent = docs.filter(d => d.status === 'approved').length;
            if (sp) sp.textContent = docs.filter(d => d.status === 'pending').length;
        }
    } catch(e) {}

    if (isAdmin(window.currentUser)) { if (adminP) adminP.style.display = ''; loadUsersTable(); }
    else { if (adminP) adminP.style.display = 'none'; }

    const bannerP = document.getElementById('admin-banner-panel');
    if (bannerP) bannerP.style.display = isAdmin(window.currentUser) ? '' : 'none';
    if (isAdmin(window.currentUser)) fillBannerAdminForm();

    const serverBannerP = document.getElementById('admin-server-banner-panel');
    if (serverBannerP) serverBannerP.style.display = isAdmin(window.currentUser) ? '' : 'none';
    if (isAdmin(window.currentUser)) fillServerBannerAdminForm();

    const discordReqP = document.getElementById('admin-discord-request-panel');
    if (discordReqP) discordReqP.style.display = isAdmin(window.currentUser) ? '' : 'none';

    showOwnerPanelIfNeeded();
};

window.triggerAvatarUpload = function() { document.getElementById('avatar-file-input')?.click(); };

window.handleAvatarUpload = function(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        localStorage.setItem('nrp_avatar_' + window.currentUser.id, dataUrl);
        const avatarImg = document.getElementById('profile-avatar-img');
        const avatarLetter = document.getElementById('profile-avatar-letter');
        if (avatarImg)    { avatarImg.src = dataUrl; avatarImg.style.display = 'block'; }
        if (avatarLetter) avatarLetter.style.display = 'none';
        notify('Фото профиля обновлено!');
    };
    reader.readAsDataURL(file);
};

window.togglePassword = function() {
    notify('Пароль хранится в защищённом виде (хэш) и не может быть показан — используйте «Сменить пароль» ниже', false);
};

window.changePassword = async function() {
    const np = document.getElementById('new-password').value;
    const cp = document.getElementById('confirm-password').value;
    if (!np)       return notify('Введите новый пароль', false);
    if (np !== cp) return notify('Пароли не совпадают', false);
    const pwCheck = checkPasswordStrength(np);
    if (!pwCheck.ok) return notify(pwCheck.reason, false);
    try {
        await callSiteApi('changeOwnPassword', { newPassword: np });
        document.getElementById('new-password').value = '';
        document.getElementById('confirm-password').value = '';
        notify('Пароль изменён!'); renderProfile();
    } catch (e) { notify('Не удалось изменить пароль: ' + (e.message||'неизвестная ошибка'), false); }
};

window.saveBio = async function() {
    const bioEl = document.getElementById('profile-bio-input');
    const bio = (bioEl?.value || '').trim().slice(0, 300);
    try {
        await callSiteApi('updateOwnProfile', { bio });
        window.currentUser.bio = bio;
        localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
        notify('О себе — сохранено');
    } catch(e) { notify('Не удалось сохранить: ' + (e.message||'неизвестная ошибка'), false); }
};

// ─── DISCORD ID (для автоматической выдачи ролей ботом) ──
window.saveDiscordId = async function() {
    const userEl = document.getElementById('profile-discord-id');
    const discordId = (userEl?.value || '').trim().replace(/^@/, '').slice(0, 40);
    if (userEl) userEl.value = discordId;
    try {
        await callSiteApi('updateOwnProfile', { discord_id: discordId });
        window.currentUser.discord_id = discordId;
        localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
        notify('Discord-данные сохранены');
        updateDiscordMissingIndicators();
    } catch(e) { console.error(e); notify('Не удалось сохранить: ' + (e.message||'неизвестная ошибка'), false); }
};

// FIX 8: показываем красную точку у кнопки "Профиль" и баннер внутри профиля,
// если у пользователя не заполнен Discord Юзернейм (актуально для тех, кто
// зарегистрировался до введения этого требования).
function updateDiscordMissingIndicators() {
    const u = window.currentUser;
    const missing = !!u && !u.discord_id;
    const dot1 = document.getElementById('profile-discord-missing-dot');
    const dot2 = document.getElementById('profile-discord-missing-dot-m');
    if (dot1) dot1.style.display = missing ? '' : 'none';
    if (dot2) dot2.style.display = missing ? '' : 'none';
    const banner = document.getElementById('discord-missing-banner');
    if (banner) banner.style.display = missing ? '' : 'none';
}

// ─── ПЕРСОНАЛИЗАЦИЯ: ЦВЕТ АКЦЕНТА ──────────────
const ACCENT_COLORS = ['#00f5ff', '#a855f7', '#22c55e', '#fbbf24', '#ef4444', '#f472b6'];

function applyAccentColor(color, save = true) {
    document.documentElement.style.setProperty('--cyan', color);
    if (save) localStorage.setItem('nrp_accent', color);
    document.querySelectorAll('.accent-swatch').forEach(s => s.style.outline = (s.dataset.color === color) ? '2px solid #fff' : 'none');
}

window.pickAccentColor = function(color) { applyAccentColor(color); notify('Цвет темы изменён'); };

(function initAccent() {
    const saved = localStorage.getItem('nrp_accent');
    if (saved) applyAccentColor(saved, false);
})();

// ─── USERS TABLE ──────────────────────────────

const SEL = `background:#1e293b;border:1px solid var(--border);color:#fff;padding:5px 8px;border-radius:8px;font-size:12px;font-family:'Rajdhani',sans-serif;max-width:160px`;

function rankIndex(role) {
    const i = ADMIN_RANKS.indexOf(role);
    return i === -1 ? 0 : i;
}

// Кэш paролей в открытом виде на этот сеанс — только для строк, где показ разрешён
window._usersCache = {};

window.loadUsersTable = async function() {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;
    tbody.innerHTML = `<tr><td colspan="7" style="padding:20px;text-align:center;color:var(--text)">Загрузка...</td></tr>`;
    const users = await db('users?select=id,username,discord_id,role,faction,banned,ban_reason,last_login&order=username.asc');
    if (!Array.isArray(users) || !users.length) {
        tbody.innerHTML = `<tr><td colspan="7" style="padding:20px;text-align:center;color:var(--text)">Нет пользователей</td></tr>`; return;
    }
    window._usersCache = {};
    users.forEach(u => window._usersCache[u.id] = u);
    const viewerRank = rankIndex(window.currentUser?.role);
    tbody.innerHTML = users.map(u => {
        const targetRank = rankIndex(u.role);
        const canManagePassword = viewerRank > targetRank;
        // Пароли хранятся как хэш и больше не показываются администрации в открытом виде —
        // вместо просмотра доступен безопасный сброс на новый временный пароль.
        const passwordCell = canManagePassword
            ? `<span style="font-size:12px;color:#64748b">🔒 Хэш</span>
               <button onclick="resetUserPassword(${u.id})" style="background:none;border:none;color:var(--cyan);cursor:pointer;font-size:11px;margin-left:6px;text-decoration:underline">Сбросить</button>`
            : `<span style="font-size:12px;color:#334155">🔒 Скрыто</span>`;
        return `<tr data-uid="${u.id}" class="au-click" title="Нажмите, чтобы открыть профиль игрока">
        <td style="padding:10px 14px;font-weight:600;color:#fff">${escHtml(u.username)}<span class="au-eye">👁 профиль</span></td>
        <td style="padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#94a3b8">${escHtml(u.discord_id||'—')}</td>
        <td style="padding:10px 14px;white-space:nowrap">${passwordCell}</td>
        <td style="padding:10px 14px" id="discord-check-${u.id}"><button onclick="checkUserInDiscord(${u.id})" style="background:rgba(0,245,255,0.08);border:1px solid rgba(0,245,255,0.25);color:var(--cyan);padding:4px 10px;border-radius:8px;cursor:pointer;font-size:11px">Проверить</button></td>
        <td style="padding:10px 14px"><select onchange="changeRole(${u.id},this.value)" style="${SEL}">${ADMIN_RANKS.map(r=>`<option value="${r}" ${u.role===r?'selected':''}>${r}</option>`).join('')}</select></td>
        <td style="padding:10px 14px"><select onchange="changeFaction(${u.id},this.value)" style="${SEL}">${ALL_FACTIONS.map(f=>`<option value="${f==='—'?'':f}" ${(u.faction||'')===(f==='—'?'':f)?'selected':''}>${f}</option>`).join('')}</select></td>
        <td style="padding:10px 14px;white-space:nowrap">${(() => { const can = viewerRank > targetRank || (window.currentUser && window.currentUser.role === 'Главный Владелец' && u.role !== 'Главный Владелец'); const B = "padding:5px 10px;border-radius:8px;cursor:pointer;font-family:'Rajdhani',sans-serif;font-size:12px;font-weight:600;margin-right:4px;"; if (!can) return '<span style="font-size:12px;color:#334155">—</span>'; return `<button onclick="banUser(${u.id},${u.banned ? 'false' : 'true'})" style="${B}background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.35);color:#fbbf24">${u.banned ? '♻️ Разбан' : '🔨 Бан'}</button><button onclick="adminRenameUser(${u.id})" style="${B}background:rgba(14,165,233,0.1);border:1px solid rgba(14,165,233,0.35);color:#38bdf8">✏️ Ник</button><button onclick="deleteUser(${u.id})" style="${B}background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171">Удалить</button>`; })()}${u.banned ? '<div style="font-size:11px;color:#f87171;margin-top:4px">⛔ Забанен' + (u.ban_reason ? ': ' + escHtml(u.ban_reason) : '') + '</div>' : ''}</td>
    </tr>`;
    }).join('');
};

window.resetUserPassword = async function(id) {
    const u = window._usersCache[id];
    if (!u) return;
    if (!confirm(`Сбросить пароль пользователя «${u.username}» и сгенерировать новый временный пароль?`)) return;
    try {
        const res = await callSiteApi('resetPassword', { id });
        notify(`Новый временный пароль для ${u.username}: ${res.tempPassword} — сообщите его игроку лично, он не сохранится нигде ещё раз`);
    } catch (e) { notify('Не удалось сбросить пароль: ' + (e.message||'неизвестная ошибка'), false); }
};

// FIX 9: проверка присутствия игрока на Discord-сервере через ту же Edge Function,
// что выдаёт роли — с флагом checkOnly, чтобы не выдавать роль, а только проверить.
window.checkUserInDiscord = async function(id) {
    const cell = document.getElementById('discord-check-' + id);
    const u = window._usersCache[id];
    if (!cell || !u) return;
    if (!u.discord_id) { cell.innerHTML = '<span style="color:#f87171;font-size:11px">Нет юзернейма</span>'; return; }
    cell.innerHTML = '<span style="color:var(--text);font-size:11px">Проверка...</span>';
    try {
        const res = await fetch(SUPABASE_URL + '/functions/v1/assign-discord-role', {
            method: 'POST',
            headers: H,
            body: JSON.stringify({ discordUsername: u.discord_id, checkOnly: true })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.found) {
            cell.innerHTML = '<span style="color:#4ade80;font-size:11px">✅ Есть на сервере</span>';
        } else {
            cell.innerHTML = `<span style="color:#f87171;font-size:11px" title="${escHtml(data.error||'')}">❌ Не найден</span> <button onclick="prefillDiscordFixRequest('${escHtml(u.username)}')" style="margin-left:6px;background:none;border:none;color:var(--cyan);cursor:pointer;font-size:11px;text-decoration:underline">Запросить исправление</button>`;
        }
    } catch(e) {
        cell.innerHTML = '<span style="color:#f87171;font-size:11px">Ошибка проверки</span>';
    }
};

window.prefillDiscordFixRequest = function(username) {
    const el = document.getElementById('discord-req-username');
    if (el) el.value = username;
    document.getElementById('admin-discord-request-panel')?.scrollIntoView({ behavior:'smooth', block:'center' });
};

window.changeRole = async function(id, role) {
    try {
        await callSiteApi('changeRole', { id, role });
        if (window.currentUser && window.currentUser.id === id) { window.currentUser.role = role; localStorage.setItem('nrp_user', JSON.stringify(window.currentUser)); updateAuthZone(); }
        notify('Роль обновлена');
    } catch (e) { notify('Не удалось обновить роль: ' + (e.message||'неизвестная ошибка'), false); }
};

window.changeFaction = async function(id, faction) {
    try {
        await callSiteApi('changeFaction', { id, faction });
        if (window.currentUser && window.currentUser.id === id) { window.currentUser.faction = faction; localStorage.setItem('nrp_user', JSON.stringify(window.currentUser)); updateAuthZone(); }
        notify('Фракция обновлена');
    } catch (e) { notify('Не удалось обновить фракцию: ' + (e.message||'неизвестная ошибка'), false); }
};

window.banUser = async function(id, ban) {
    const u = window._usersCache[id]; if (!u) return;
    let reason = '';
    if (ban) { reason = prompt('Причина бана игрока «' + u.username + '»:', '') ; if (reason === null) return; }
    else if (!confirm('Разбанить «' + u.username + '»?')) return;
    try { await callSiteApi('banUser', { id, ban, reason }); notify(ban ? 'Игрок забанен' : 'Игрок разбанен'); loadUsersTable(); }
    catch (e) { notify('Не удалось: ' + (e.message||'ошибка'), false); }
};

window.adminRenameUser = async function(id) {
    const u = window._usersCache[id]; if (!u) return;
    const next = prompt('Новый ник для «' + u.username + '»:', u.username); if (!next || next.trim() === u.username) return;
    try { await callSiteApi('renameUser', { current: u.username, next: next.trim() }); notify('Ник изменён'); loadUsersTable(); }
    catch (e) { notify('Не удалось: ' + (e.message||'ошибка'), false); }
};

window.sendBroadcast = async function() {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const username = document.getElementById('bc-user').value.trim();
    const text = document.getElementById('bc-text').value.trim();
    if (!text) return notify('Введите текст объявления', false);
    if (!username && !confirm('Отправить объявление ВСЕМ игрокам?')) return;
    try {
        const r = await callSiteApi('broadcast', { username, text });
        notify('Отправлено получателям: ' + r.count);
        document.getElementById('bc-text').value = ''; document.getElementById('bc-user').value = '';
    } catch (e) { notify('Не удалось: ' + (e.message||'ошибка'), false); }
};

window.showAdminLog = async function() {
    const box = document.getElementById('admin-log-box'); if (!box) return;
    box.style.display = 'block'; box.textContent = 'Загрузка…';
    try {
        const r = await callSiteApi('getLog', {});
        box.innerHTML = r.log.length ? r.log.map(l => `<div style="padding:4px 0;border-bottom:1px solid rgba(255,255,255,.05)">${new Date(l.created_at).toLocaleString('ru-RU')} · <b style="color:#e2e8f0">${escHtml(l.actor)}</b> · ${escHtml(l.action)} → ${escHtml(l.target||'')} ${l.details ? '<span style="opacity:.6">' + escHtml(JSON.stringify(l.details)).slice(0,140) + '</span>' : ''}</div>`).join('') : 'Журнал пуст';
    } catch (e) { box.textContent = 'Ошибка: ' + (e.message||''); }
};

window.deleteUser = async function(id) {
    if (!confirm('Удалить пользователя?')) return;
    try {
        await callSiteApi('deleteUser', { id });
        notify('Пользователь удалён'); loadUsersTable();
    } catch (e) { notify('Не удалось удалить: ' + (e.message||'неизвестная ошибка'), false); }
};

// ─── УПРАВЛЕНИЕ ОПГ / МАФИЕЙ (удаление банд) ──
// Требуется таблица criminal_gangs (уже используется). Нужна лишь возможность DELETE для anon-ключа (см. SQL).

window.loadAdminGangs = async function() {
    const el = document.getElementById('admin-gangs-list');
    if (!el || !isAdmin(window.currentUser)) return;
    el.innerHTML = '<div class="loading-text" style="opacity:0.5">Загрузка...</div>';
    try {
        const gangs = await db('criminal_gangs?status=eq.active&order=type.asc,created_at.asc');
        if (!Array.isArray(gangs) || !gangs.length) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Нет активных ОПГ/Мафий</div>'; return; }
        el.innerHTML = gangs.map(g => `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;background:#0d1117;border:1px solid var(--border);border-radius:12px;padding:12px 16px;margin-bottom:8px">
            <div><span style="font-size:13px;color:var(--cyan);font-family:'JetBrains Mono',monospace;text-transform:uppercase">${g.type==='mafia'?'🤵 Мафия':'💀 ОПГ'}</span><div style="font-weight:700;color:#fff;font-size:15px">${escHtml(g.name)} ${g.tag?`<span style="font-size:11px;color:var(--cyan)">[${escHtml(g.tag)}]</span>`:''}</div><div style="color:var(--text);font-size:12px">Основатель: ${escHtml(g.founder||'—')}</div></div>
            <button onclick="deleteGang(${g.id})" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;padding:7px 14px;border-radius:8px;cursor:pointer;white-space:nowrap">🗑 Расформировать</button>
        </div>`).join('');
    } catch(e) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Ошибка загрузки</div>'; }
};

window.deleteGang = async function(id) {
    if (!confirm('Расформировать эту организацию? Действие необратимо.')) return;
    try {
        await db(`criminal_gangs?id=eq.${id}`, { method:'DELETE' });
        notify('Организация расформирована');
    } catch(e) { notify('Ошибка удаления — проверьте права DELETE в Supabase', false); }
    loadAdminGangs();
    loadCriminalCounters();
};

// ─── УПРАВЛЕНИЕ СОСТАВОМ АДМИНИСТРАЦИИ (вкладка «Команда») ──
// Требуется таблица team_members в Supabase — см. SQL-скрипт.

const TEAM_STATUS_LABELS = {
    active:    { label: 'На месте',        color: '#22c55e', emoji: '🟢' },
    vacation:  { label: 'В отпуске',       color: '#38bdf8', emoji: '🏖' },
    absent:    { label: 'Отсутствует',     color: '#fbbf24', emoji: '⏸' },
    busy:      { label: 'Занят(а)',        color: '#a855f7', emoji: '⏳' },
    sick:      { label: 'На больничном',   color: '#f472b6', emoji: '🤒' },
    training:  { label: 'На стажировке',   color: '#0ea5e9', emoji: '🎓' },
    trial:     { label: 'Испытательный срок', color: '#eab308', emoji: '🧪' },
    suspended: { label: 'Временно отстранён(а)', color: '#f87171', emoji: '⛔' },
};

function teamStatusBadge(m) {
    const s = TEAM_STATUS_LABELS[m.status] || TEAM_STATUS_LABELS.active;
    let range = '';
    if (m.status_until) range = ` до ${new Date(m.status_until).toLocaleDateString('ru-RU')}`;
    const note = (m.status !== 'active' && m.status_note) ? `: ${escHtml(m.status_note)}` : (m.status !== 'active' ? range : '');
    return `<span style="font-size:11px;background:${s.color}22;color:${s.color};border:1px solid ${s.color}55;padding:2px 8px;border-radius:6px;margin-left:6px;font-family:'JetBrains Mono',monospace;vertical-align:middle">${s.emoji} ${s.label}${note}</span>`;
}

window.loadTeamPublic = async function() {
    const el = document.getElementById('team-list');
    if (!el) return;
    el.innerHTML = '<div class="loading-text" style="opacity:0.5">Загрузка состава администрации...</div>';
    try {
        const members = await db('team_members?order=sort_order.asc,created_at.asc');
        if (!Array.isArray(members) || !members.length) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Состав администрации пока не заполнен</div>'; return; }
        el.innerHTML = members.map(m => {
            const color = m.color || '#00f5ff';
            const avatar = m.roblox_id ? `<img src="https://www.roblox.com/headshot-thumbnail/image?userId=${encodeURIComponent(m.roblox_id)}&width=100&height=100&format=png" style="width:60px;height:60px;border-radius:14px;border:2px solid ${color}66;object-fit:cover" onerror="this.style.display='none'">` : `<div style="width:60px;height:60px;border-radius:14px;border:2px solid ${color}66;background:${color}22;display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:22px;color:${color}">${escHtml((m.name||'?').charAt(0).toUpperCase())}</div>`;
            const link = m.roblox_id ? `<a href="https://www.roblox.com/users/${encodeURIComponent(m.roblox_id)}/profile" target="_blank" style="background:${color}1a;border:1px solid ${color}55;color:${color};font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:1px;padding:7px 14px;border-radius:9px;text-decoration:none;white-space:nowrap">Roblox →</a>` : '';
            return `<div style="background:var(--card);border:1px solid ${color}40;border-radius:18px;padding:20px;display:flex;align-items:center;gap:16px;${m.status!=='active'?'opacity:0.85':''}">${avatar}<div style="flex:1;min-width:0"><div style="font-family:'Bebas Neue',sans-serif;font-size:11px;letter-spacing:2px;color:${color};margin-bottom:3px">${escHtml((m.role_title||'').toUpperCase())}</div><div style="font-size:18px;font-weight:700;color:#fff">${escHtml(m.name||'')} ${teamStatusBadge(m)}</div></div>${link}</div>`;
        }).join('');
    } catch(e) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Не удалось загрузить состав команды — проверьте таблицу team_members в Supabase</div>'; }
};

window.loadAdminTeamManage = async function() {
    const el = document.getElementById('admin-team-list');
    if (!el || !isAdmin(window.currentUser)) return;
    el.innerHTML = '<div class="loading-text" style="opacity:0.5">Загрузка...</div>';
    try {
        const members = await db('team_members?order=sort_order.asc,created_at.asc');
        if (!Array.isArray(members) || !members.length) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Пока никого не добавили</div>'; return; }
        el.innerHTML = members.map(m => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;background:#0d1117;border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:8px">
            <div style="flex:1;min-width:140px"><div style="font-weight:700;color:#fff;font-size:14px">${escHtml(m.name)}</div><div style="color:var(--text);font-size:12px">${escHtml(m.role_title||'')}</div></div>
            <select onchange="updateTeamMemberStatus(${m.id}, this.value)" style="${SEL}">
                <option value="active" ${m.status==='active'?'selected':''}>🟢 На месте</option>
                <option value="vacation" ${m.status==='vacation'?'selected':''}>🏖 В отпуске</option>
                <option value="absent" ${m.status==='absent'?'selected':''}>⏸ Отсутствует</option>
                <option value="busy" ${m.status==='busy'?'selected':''}>⏳ Занят(а)</option>
                <option value="sick" ${m.status==='sick'?'selected':''}>🤒 На больничном</option>
                <option value="training" ${m.status==='training'?'selected':''}>🎓 На стажировке</option>
                <option value="trial" ${m.status==='trial'?'selected':''}>🧪 Испытательный срок</option>
                <option value="suspended" ${m.status==='suspended'?'selected':''}>⛔ Временно отстранён(а)</option>
            </select>
            <button onclick="deleteTeamMember(${m.id})" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;padding:6px 12px;border-radius:8px;cursor:pointer">🗑 Убрать</button>
        </div>`).join('');
    } catch(e) { el.innerHTML = '<div class="loading-text" style="opacity:0.5">Ошибка загрузки — проверьте таблицу team_members</div>'; }
};

window.addTeamMember = async function() {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const name  = document.getElementById('team-add-name')?.value.trim();
    const role  = document.getElementById('team-add-role')?.value.trim();
    const rid   = document.getElementById('team-add-roblox')?.value.trim();
    const color = document.getElementById('team-add-color')?.value || '#00f5ff';
    if (!name || !role) return notify('Укажите ник и должность', false);
    try {
        await db('team_members', { method:'POST', body: JSON.stringify({ name, role_title: role, roblox_id: rid || null, color, status:'active', sort_order: 100 }) });
        notify('Сотрудник добавлен в состав');
        ['team-add-name','team-add-role','team-add-roblox'].forEach(id => { const e = document.getElementById(id); if (e) e.value=''; });
        loadAdminTeamManage(); loadTeamPublic();
    } catch(e) { notify('Ошибка — проверьте таблицу team_members в Supabase', false); }
};

window.updateTeamMemberStatus = async function(id, status) {
    let status_note = null, status_until = null;
    if (status === 'vacation' || status === 'absent') {
        status_note = prompt('Комментарий к статусу (необязательно, например "13.07 – 21.07"):', '') || null;
    }
    try {
        await db(`team_members?id=eq.${id}`, { method:'PATCH', body: JSON.stringify({ status, status_note, status_until }) });
        notify('Статус обновлён');
    } catch(e) { notify('Ошибка обновления статуса', false); }
    loadAdminTeamManage(); loadTeamPublic();
};

window.deleteTeamMember = async function(id) {
    if (!confirm('Убрать сотрудника из состава команды?')) return;
    try {
        await db(`team_members?id=eq.${id}`, { method:'DELETE' });
        notify('Сотрудник убран из состава');
    } catch(e) { notify('Ошибка удаления', false); }
    loadAdminTeamManage(); loadTeamPublic();
};

// ─── OWNER PANEL ──────────────────────────────

function showOwnerPanelIfNeeded() {
    const panel = document.getElementById('owner-panel');
    if (!panel) return;
    if (isOwner(window.currentUser)) {
        panel.style.display = '';
        syncOwnerCheckboxes();
    } else {
        panel.style.display = 'none';
    }
    if (isAdmin(window.currentUser)) {
        loadAdminTeamManage();
        loadAdminGangs();
    }
    renderMaintenanceOverlay();
}

function syncOwnerCheckboxes() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    if (window.renderFlagsUi) window.renderFlagsUi();
    const regCb = document.getElementById('owner-toggle-registration');
    if (regCb) regCb.checked = f.registration_open !== false;
    const loginCb = document.getElementById('owner-toggle-login');
    if (loginCb) loginCb.checked = f.login_enabled !== false;
    const webhookCb = document.getElementById('owner-toggle-webhooks');
    if (webhookCb) webhookCb.checked = f.webhooks_enabled !== false;
    fillMaintenanceAdminForm();
    syncCustomTogglesAdmin();
    syncPollAdmin();
}

function fillMaintenanceAdminForm() {
    const f = window.siteFlags || DEFAULT_SITE_FLAGS;
    const m = f.maintenance || DEFAULT_SITE_FLAGS.maintenance;
    const msgEl = document.getElementById('maintenance-message');
    if (msgEl && document.activeElement !== msgEl) msgEl.value = m.message || '';
    const btn = document.getElementById('maintenance-toggle-btn');
    if (btn) {
        const isActive = m.active === true;
        btn.textContent = isActive ? '✅ Вернуть сайт из техобслуживания' : '🚨 Включить полную остановку сайта';
        btn.style.background = isActive ? 'linear-gradient(135deg,#16a34a,#22c55e)' : 'linear-gradient(135deg,#b91c1c,#ef4444)';
        btn.style.borderColor = isActive ? '#22c55e' : '#ef4444';
    }
}

window.saveOwnerSettings = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    const collected = window.collectFlagsUi ? window.collectFlagsUi() : null;
    const tabs = collected ? collected.tabs : Object.assign({}, (window.siteFlags || {}).tabs);
    const services = collected ? collected.services : Object.assign({}, (window.siteFlags || {}).services);
    const registration_open = document.getElementById('owner-toggle-registration')?.checked !== false;
    const login_enabled = document.getElementById('owner-toggle-login')?.checked !== false;
    const webhooks_enabled = document.getElementById('owner-toggle-webhooks')?.checked !== false;
    const customToggles = [];
    document.querySelectorAll('#custom-toggles-list .custom-toggle-row').forEach(row => {
        const label = row.querySelector('.custom-toggle-label')?.value.trim();
        if (!label) return;
        customToggles.push({
            id: row.dataset.id,
            label,
            status: row.querySelector('.custom-toggle-status')?.value || 'on',
            description: row.querySelector('.custom-toggle-desc')?.value.trim() || ''
        });
    });
    const statusMessages = {
        soon: document.getElementById('status-msg-soon')?.value.trim() || DEFAULT_SITE_FLAGS.statusMessages.soon,
        maintenance: document.getElementById('status-msg-maintenance')?.value.trim() || DEFAULT_SITE_FLAGS.statusMessages.maintenance
    };
    // Сохраняем tabs/services/registration_open и т.д., но не затираем банер/техобслуживание,
    // которые могли быть сохранены отдельно (баннер — из своей панели, техобслуживание — своей кнопкой)
    const flags = Object.assign({}, window.siteFlags, { tabs, services, registration_open, login_enabled, webhooks_enabled, customToggles, statusMessages });
    const prevFlags = window.siteFlags;
    try {
        await callSiteApi('saveOwnerSettings', { flags });
        window.siteFlags = flags;
    } catch(e) {
        window.siteFlags = prevFlags;
        console.warn('saveOwnerSettings error', e);
        return notify('Не удалось сохранить настройки: ' + (e.message||'неизвестная ошибка'), false);
    }
    applySiteFlags();
    renderMaintenanceOverlay();
    renderStatusBoard();
    renderPollBlock();
    notify('Настройки сайта сохранены');
};

// Отдельная, специально изолированная кнопка полной остановки сайта.
// Умышленно не завязана на кнопку «Сохранить настройки» выше, чтобы
// владелец не мог случайно погасить весь сайт заодно с обычными разделами.
window.toggleMaintenanceMode = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    const current = (window.siteFlags && window.siteFlags.maintenance) || DEFAULT_SITE_FLAGS.maintenance;
    const turningOn = current.active !== true;
    if (turningOn) {
        const sure = confirm('Вы точно хотите ПОЛНОСТЬЮ остановить сайт для всех обычных посетителей? Это отдельно от разделов/услуг выше и скроет вообще всё, кроме владельцев.');
        if (!sure) return;
    }
    const message = document.getElementById('maintenance-message')?.value.trim() || DEFAULT_SITE_FLAGS.maintenance.message;
    const mins = Number(document.getElementById('maintenance-duration')?.value || 0);
    const maintenance = { active: turningOn, message, until: (turningOn && mins > 0) ? new Date(Date.now() + mins * 60000).toISOString() : null };
    const prevFlags = window.siteFlags;
    const flags = Object.assign({}, window.siteFlags, { maintenance });
    try {
        await callSiteApi('saveOwnerSettings', { flags });
        window.siteFlags = flags; // применяем только после успешного сохранения
    } catch(e) {
        window.siteFlags = prevFlags;
        console.warn('toggleMaintenanceMode error', e);
        notify('Не удалось сохранить: ' + (e.message||'неизвестная ошибка'), false);
        renderMaintenanceOverlay();
        fillMaintenanceAdminForm();
        return;
    }
    renderMaintenanceOverlay();
    fillMaintenanceAdminForm();
    notify(turningOn ? 'Сайт полностью остановлен для посетителей (техобслуживание)' : 'Сайт снова доступен всем посетителям');
};

window.ownerRenameUser = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    const curEl  = document.getElementById('owner-rename-current');
    const newEl  = document.getElementById('owner-rename-new');
    const cur = curEl.value.trim();
    const next = newEl.value.trim();
    if (!cur || !next) return notify('Заполните оба поля', false);
    try {
        await callSiteApi('renameUser', { current: cur, next });
        if (window.currentUser && window.currentUser.username === cur) {
            window.currentUser.username = next;
            localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
            updateAuthZone();
        }
        curEl.value = ''; newEl.value = '';
        notify(`Никнейм изменён: ${cur} → ${next}`);
        loadUsersTable();
    } catch (e) { notify('Не удалось переименовать: ' + (e.message||'неизвестная ошибка'), false); }
};

// FIX: удаление документов больше не привязано к срокам действия — сроки отменены полностью.

window.copyProfileLink = function() {
    if (!window.currentUser) return notify('Войдите в аккаунт', false);
    const url = location.origin + location.pathname + '#profile';
    navigator.clipboard?.writeText(url).then(
        () => notify('Ссылка скопирована!'),
        () => notify('Не удалось скопировать', false)
    );
};

// ─── УВЕДОМЛЕНИЯ ПОЛЬЗОВАТЕЛЮ (напр. просьба сменить ник) ──
// Требуется таблица в Supabase: notifications (id, user_id, type text, text text, read bool default false, created_at timestamptz default now())

window.sendDiscordFixRequest = async function() {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const uEl = document.getElementById('discord-req-username');
    const mEl = document.getElementById('discord-req-message');
    const username = uEl?.value.trim();
    const comment = mEl?.value.trim();
    if (!username) return notify('Введите ник игрока на сайте', false);
    const users = await db(`users?select=id,username&username=eq.${encodeURIComponent(username)}`);
    if (!Array.isArray(users) || !users.length) return notify('Пользователь не найден', false);
    const text = `Администрация не может найти вас в Discord. Пожалуйста, проверьте и исправьте Discord Юзернейм.` + (comment ? ` Комментарий: ${comment}` : '');
    try {
        const res = await db('notifications', { method:'POST', body: JSON.stringify({ user_id: users[0].id, type:'discord_fix_request', text, read:false }) });
        const failed = !res || !Array.isArray(res) || !res.length || res.code || res.message;
        if (failed) { console.warn('sendDiscordFixRequest failed', res); return notify('Не удалось отправить: проверьте таблицу notifications в Supabase', false); }
        notify('Запрос отправлен игроку ' + username);
        if (uEl) uEl.value = ''; if (mEl) mEl.value = '';
    } catch(e) { console.warn('sendDiscordFixRequest error', e); notify('Ошибка отправки', false); }
};

window.sendRenameRequest = async function() {
    if (!isOwner(window.currentUser)) return notify('Нет доступа', false);
    const uEl = document.getElementById('notify-target-username');
    const tEl = document.getElementById('notify-target-text');
    const username = uEl.value.trim();
    const text = tEl.value.trim() || 'Пожалуйста, смените ваш никнейм в соответствии с требованиями сервера.';
    if (!username) return notify('Введите никнейм игрока', false);
    const users = await db(`users?select=id,username&username=eq.${encodeURIComponent(username)}`);
    if (!Array.isArray(users) || !users.length) return notify('Пользователь не найден', false);
    try {
        const res = await db('notifications', { method:'POST', body: JSON.stringify({ user_id: users[0].id, type:'rename_request', text, read:false }) });
        // FIX: PostgREST не возвращает { error: ... } — при ошибке ответ выглядит как
        // { message, code, details, hint } и НЕ является массивом. Раньше это ложно
        // считалось успехом, из-за чего уведомление «не приходило» на другой аккаунт.
        const failed = !res || !Array.isArray(res) || !res.length || res.code || res.message;
        if (failed) {
            console.warn('sendRenameRequest insert failed', res);
            return notify('Не удалось отправить: таблица notifications недоступна (проверьте SQL/RLS в Supabase)', false);
        }
        notify('Запрос отправлен игроку ' + username);
        uEl.value = ''; tEl.value = '';
    } catch(e) {
        console.warn('sendRenameRequest error', e);
        notify('Ошибка отправки — проверьте таблицу notifications в Supabase', false);
    }
};

async function loadUserNotifications() {
    const container = document.getElementById('profile-notifications');
    if (!window.currentUser) { updateNotifyDot(false); if (container) container.innerHTML = ''; return; }
    try {
        const rows = await db(`notifications?user_id=eq.${window.currentUser.id}&read=eq.false&order=created_at.desc`);
        const list = Array.isArray(rows) ? rows : [];
        updateNotifyDot(list.length > 0);
        if (container) container.innerHTML = list.map(n => renderNotificationCard(n)).join('');
    } catch(e) { updateNotifyDot(false); }
}

function updateNotifyDot(show) {
    const d1 = document.getElementById('profile-notify-dot');
    const d2 = document.getElementById('profile-notify-dot-m');
    if (d1) d1.style.display = show ? '' : 'none';
    if (d2) d2.style.display = show ? '' : 'none';
}

function renderNotificationCard(n) {
    if (n.type === 'rename_request') {
        return `<div class="profile-card" style="border-color:rgba(251,191,36,0.35);background:rgba(251,191,36,0.05)">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="font-size:20px">✏️</span><div style="font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:1px;color:#fbbf24">Администрация просит сменить никнейм</div></div>
            <div style="color:var(--text);font-size:14px;margin-bottom:14px;line-height:1.6">${escHtml(n.text||'')}</div>
            <div class="form-group"><input type="text" id="notif-rename-${n.id}" placeholder="Новый никнейм" class="form-input"></div>
            <button class="form-submit" onclick="respondRenameRequest(${n.id})">Сменить никнейм</button>
        </div>`;
    }
    if (n.type === 'discord_fix_request') {
        return `<div class="profile-card" style="border-color:rgba(248,113,113,0.35);background:rgba(248,113,113,0.05)">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="font-size:20px">🛠️</span><div style="font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:1px;color:#f87171">Проверьте ваши Discord-данные</div></div>
            <div style="color:var(--text);font-size:14px;margin-bottom:14px;line-height:1.6">${escHtml(n.text||'')}</div>
            <div class="form-group"><input type="text" id="notif-discord-${n.id}" placeholder="Правильный Discord Юзернейм" class="form-input"></div>
            <button class="form-submit" onclick="respondDiscordFixRequest(${n.id}, 'username')">Сохранить исправление</button>
        </div>`;
    }
    return `<div class="profile-card"><div style="color:var(--text);font-size:14px;line-height:1.6">${escHtml(n.text||'')}</div><button onclick="dismissNotification(${n.id})" style="margin-top:10px;background:none;border:none;color:var(--cyan);font-size:12px;cursor:pointer;letter-spacing:1px">ПОНЯТНО, СКРЫТЬ</button></div>`;
}

window.respondDiscordFixRequest = async function(notifId) {
    const input = document.getElementById('notif-discord-' + notifId);
    const next = input?.value.trim().replace(/^@/, '');
    if (!next) return notify('Введите значение', false);
    const patch = { discord_id: next };
    try {
        await callSiteApi('updateOwnProfile', patch);
        Object.assign(window.currentUser, patch);
        localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
        await db(`notifications?id=eq.${notifId}`, { method:'PATCH', body: JSON.stringify({ read:true }) }).catch(()=>{});
        renderProfile();
        updateDiscordMissingIndicators();
        notify('Данные обновлены, спасибо!');
    } catch (e) { notify('Не удалось сохранить: ' + (e.message||'неизвестная ошибка'), false); }
};

window.respondRenameRequest = async function(notifId) {
    const input = document.getElementById('notif-rename-' + notifId);
    const next = input?.value.trim();
    if (!next) return notify('Введите новый никнейм', false);
    try {
        await callSiteApi('updateOwnProfile', { username: next });
        window.currentUser.username = next;
        localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
        await db(`notifications?id=eq.${notifId}`, { method:'PATCH', body: JSON.stringify({ read:true }) }).catch(()=>{});
        updateAuthZone();
        notify('Никнейм изменён на ' + next);
        renderProfile();
    } catch (e) { notify('Не удалось сохранить: ' + (e.message||'неизвестная ошибка'), false); }
};

window.dismissNotification = async function(id) {
    try { await db(`notifications?id=eq.${id}`, { method:'PATCH', body: JSON.stringify({ read:true }) }); } catch(e) {}
    loadUserNotifications();
};

// ─── SUBMIT FORM ──────────────────────────────

window.submitForm = async function(type) {
    let data = {};
    if (type === 'passport') {
        const u=document.getElementById('passport-username').value.trim(), n=document.getElementById('passport-name').value.trim(), d=document.getElementById('passport-dob').value, job=document.getElementById('passport-job').value.trim(), gen=document.getElementById('passport-gender').value, bio=document.getElementById('passport-bio').value.trim(), adr=document.getElementById('passport-address').value.trim(), sgn=document.getElementById('passport-sign').value.trim();
        if (!u||!n||!d||!job||!gen) return notify('Заполните обязательные поля', false);
        data = { type:'passport', username:u, char_name:n, dob:d, address:job, reason:gen, note:bio, experience:adr, faction:sgn, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'medbook') {
        const u=document.getElementById('medbook-username').value.trim(), n=document.getElementById('medbook-name').value.trim(), dob=document.getElementById('medbook-dob').value, job=document.getElementById('medbook-job').value.trim(), pos=document.getElementById('medbook-position').value.trim(), gl=document.getElementById('medbook-goal').value.trim(), dis=document.getElementById('medbook-disease').value, nt=document.getElementById('medbook-note').value.trim();
        if (!u||!n||!job||!pos||!gl) return notify('Заполните обязательные поля', false);
        data = { type:'medbook', username:u, char_name:n, dob, address:job, reason:pos, note:gl+'|'+dis+(nt?'|'+nt:''), status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'license') {
        const u=document.getElementById('license-username').value.trim(), n=document.getElementById('license-name').value.trim(), dob=document.getElementById('license-dob').value, job=document.getElementById('license-job').value.trim(), fac=document.getElementById('license-faction').value, rsn=document.getElementById('license-reason').value.trim(), sgn=document.getElementById('license-sign').value.trim();
        // чекбоксы оружия лежат в #weapons-checkboxes — читаем отмеченные чекбоксы
        const wpnBox = document.getElementById('weapons-checkboxes');
        const wpn = wpnBox ? Array.from(wpnBox.querySelectorAll('input[type=checkbox]:checked')).map(o => o.value).join(', ') : '';
        if (!u||!n||!job||!rsn||!wpn) return notify('Заполните поля и отметьте хотя бы один вид оружия', false);
        data = { type:'license', username:u, char_name:n, dob, address:job, faction:fac, reason:rsn, weapon_type:wpn, note:sgn, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'driving-license') {
        const u=document.getElementById('dl-username').value.trim(), n=document.getElementById('dl-name').value.trim(), dob=document.getElementById('dl-dob').value, job=document.getElementById('dl-job').value.trim(), rsn=document.getElementById('dl-reason').value.trim(), sgn=document.getElementById('dl-sign').value.trim();
        const catBox = document.getElementById('dl-categories');
        const cats = catBox ? Array.from(catBox.querySelectorAll('input[type=checkbox]:checked')).map(o => o.value).join(', ') : '';
        if (!u||!n||!dob||!job||!rsn||!cats) return notify('Заполните поля и отметьте хотя бы одну категорию прав', false);
        data = { type:'driving_license', username:u, char_name:n, dob, address:job, reason:rsn, weapon_type:cats, note:sgn, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'faction-join') {
        const u=document.getElementById('faction-username').value.trim(), rb=document.getElementById('faction-roblox').value.trim(), rn=document.getElementById('faction-realname').value.trim(), mb=document.getElementById('faction-medbook').value, fac=document.getElementById('faction-name').value, bio=document.getElementById('faction-bio').value.trim();
        if (!u||!rb||!rn) return notify('Заполните обязательные поля', false);
        data = { type:'faction_join', username:u, char_name:rn, faction:fac, reason:rb, note:mb, experience:bio, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'court') {
        const pl=document.getElementById('court-plaintiff').value.trim(), df=document.getElementById('court-defendant').value.trim(), cl=document.getElementById('court-claim').value.trim(), ev=document.getElementById('court-evidence').value.trim();
        if (!pl||!df||!cl) return notify('Заполните обязательные поля', false);
        data = { type:'court', username:pl, defendant:df, claim:cl, evidence:ev, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'government') {
        const u=document.getElementById('gov-username').value.trim(), t=document.getElementById('gov-type').value, tx=document.getElementById('gov-text').value.trim();
        if (!u||!tx) return notify('Заполните обязательные поля', false);
        data = { type:'government', username:u, request_type:t, text:tx, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'lawyer') {
        const u=document.getElementById('lawyer-username').value.trim(), s=document.getElementById('lawyer-situation').value, tx=document.getElementById('lawyer-text').value.trim();
        if (!u||!tx) return notify('Заполните обязательные поля', false);
        data = { type:'lawyer', username:u, situation:s, text:tx, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'appeal') {
        const u=document.getElementById('appeal-username').value.trim(), at=document.getElementById('appeal-type-value').value, tg=document.getElementById('appeal-target').value.trim(), tx=document.getElementById('appeal-text').value.trim(), conf=document.getElementById('appeal-confirm').checked;
        if (!u||!tg||!tx) return notify('Заполните обязательные поля', false);
        if (!conf) return notify('Подтвердите достоверность информации', false);
        data = { type:'appeal', username:u, request_type:at, defendant:tg, text:tx, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'home') {
        const u=document.getElementById('home-username').value.trim(), h=document.getElementById('home-house').value.trim(), c=document.getElementById('home-comment').value.trim();
        if (!u||!h) return notify('Укажите номер дома из Discord-канала со списком домов', false);
        data = { type:'home_purchase', username:u, address:h, note:c, text:'Заявка на покупку дома № ' + h, status:'pending', user_id:window.currentUser?.id };
    } else if (type === 'credit') {
        const u=document.getElementById('credit-username').value.trim(), ct=document.getElementById('credit-type').value, purpose=document.getElementById('credit-purpose').value.trim(), am=document.getElementById('credit-amount').value.trim(), c=document.getElementById('credit-comment').value.trim();
        if (!u||!purpose||!am) return notify('Заполните обязательные поля', false);
        data = { type:'credit', username:u, request_type:ct, reason:purpose, experience:am, note:c, text:'Заявка на кредит («' + ct + '»), сумма: ' + am, status:'pending', user_id:window.currentUser?.id };
    }
    setModalBusy(type, true);
    try {
        const res = await db('requests', { method:'POST', body: JSON.stringify(data) });
        if (!res || !res[0]) throw new Error('Сервер не подтвердил сохранение заявки');
        closeModal(type);
        notify('Заявка отправлена! Ожидайте рассмотрения.');
    } catch (e) {
        notify('Не удалось отправить заявку: ' + (e.message || 'неизвестная ошибка'), false);
    } finally {
        setModalBusy(type, false);
    }
};

// ─── MY DOCS ──────────────────────────────────
// FIX: сроки действия документов (паспорт/мед.книжка/лицензия) полностью отменены —
// все одобренные документы действуют бессрочно, без функций продления/просрочки.

window.loadMyDocs = async function() {
    const guestDiv = document.getElementById('mydocs-guest');
    const listDiv  = document.getElementById('mydocs-list');
    if (!window.currentUser) { if (guestDiv) guestDiv.style.display = ''; if (listDiv) listDiv.innerHTML = ''; return; }
    if (guestDiv) guestDiv.style.display = 'none';
    if (!listDiv) return;
    listDiv.innerHTML = '<div class="loading-text">Загрузка...</div>';
    const reqs = await db(`requests?user_id=eq.${window.currentUser.id}&order=created_at.desc`);
    if (!Array.isArray(reqs) || !reqs.length) { listDiv.innerHTML = '<div class="loading-text" style="opacity:0.5">У вас нет заявок</div>'; return; }
    const typeLabels = { passport:'🪪 Паспорт', medbook:'🏥 Мед. книжка', license:'🔫 Лицензия', driving_license:'🚗 Права на вождение', faction_join:'🏛️ Вступление во фракцию', court:'⚖️ Судебный иск', government:'📋 Обращение в правительство', lawyer:'👨‍⚖️ Адвокат', opg_create:'💀 Создание ОПГ', opg_join:'💀 Вступление в ОПГ', mafia_create:'🤵 Создание Мафии', mafia_join:'🤵 Вступление в Мафию', appeal:'🗳️ Админская заявка', home_purchase:'🏠 Покупка дома', credit:'💳 Кредит' };
    const typeIcons  = { passport:'🪪', medbook:'🏥', license:'🔫', driving_license:'🚗', faction_join:'🏛️', court:'⚖️', government:'📋', lawyer:'👨‍⚖️', opg_create:'💀', opg_join:'💀', mafia_create:'🤵', mafia_join:'🤵', appeal:'🗳️', home_purchase:'🏠', credit:'💳' };
    const canM = canManageDocs(window.currentUser);
    listDiv.innerHTML = reqs.map(r => {
        const sb  = r.status==='approved' ? '<span class="badge badge-approved">✓ Одобрено</span>' : r.status==='rejected' ? '<span class="badge badge-rejected">✕ Отклонено</span>' : '<span class="badge badge-pending">⏳ На рассмотрении</span>';
        const date = r.created_at ? new Date(r.created_at).toLocaleDateString('ru-RU') : '';
        const btns = canM ? `<div style="display:flex;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border)"><button onclick="deleteRequest(${r.id},'mydocs')" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;padding:6px 14px;border-radius:8px;cursor:pointer">🗑 Удалить</button></div>` : '';
        return `<div class="doc-card" style="flex-direction:column;align-items:stretch;gap:0"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><div style="display:flex;align-items:center;gap:14px"><div class="doc-icon">${typeIcons[r.type]||'📄'}</div><div><div style="font-weight:700;color:#fff;font-size:16px">${typeLabels[r.type]||r.type}</div><div style="color:var(--text);font-size:13px;margin-top:2px">${date} • ${escHtml(r.char_name||r.username||'')}</div></div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">${sb}</div></div>${btns}</div>`;
    }).join('');
};

window.deleteRequest = async function(id, section) {
    if (!confirm('Удалить этот документ?')) return;
    try {
        await callSiteApi('deleteRequest', { id });
        notify('Документ удалён');
        if (section==='passports') loadPassports(); else loadMyDocs();
    } catch (e) { notify('Не удалось удалить: ' + (e.message||'неизвестная ошибка'), false); }
};

// ─── ADMIN REQUESTS ───────────────────────────

const REQUEST_TYPE_NAMES = { passport:'🪪 Паспорт', medbook:'🏥 Мед. книжка', license:'🔫 Лицензия', driving_license:'🚗 Права на вождение', faction_join:'🏛️ Вступление во фракцию', court:'⚖️ Судебный иск', government:'📋 Правительство', lawyer:'👨‍⚖️ Адвокат', opg_create:'💀 Создание ОПГ', opg_join:'💀 Вступление в ОПГ', mafia_create:'🤵 Создание Мафии', mafia_join:'🤵 Вступление в Мафию', appeal:'🗳️ Админская заявка (вотум/жалоба/похвала)', home_purchase:'🏠 Покупка дома', credit:'💳 Кредит' };

window._adminRequestsCache = [];

window.loadAdminRequests = async function() {
    const listEl = document.getElementById('admin-requests-list');
    const loadEl = document.getElementById('requests-loading');
    if (!isAdmin(window.currentUser)) return;
    if (loadEl) loadEl.style.display = '';
    if (listEl) listEl.innerHTML = '';
    const reqs = await db('requests?status=eq.pending&order=created_at.desc');
    if (loadEl) loadEl.style.display = 'none';
    window._adminRequestsCache = Array.isArray(reqs) ? reqs : [];
    const searchEl = document.getElementById('requests-search');
    const filterEl = document.getElementById('requests-filter');
    if (searchEl) searchEl.value = '';
    if (filterEl) filterEl.value = 'all';
    renderAdminRequestsList(window._adminRequestsCache);
};

function renderAdminRequestsList(reqs) {
    const listEl = document.getElementById('admin-requests-list');
    const countEl = document.getElementById('requests-count');
    if (!listEl) return;
    if (countEl) countEl.textContent = reqs.length + (reqs.length === 1 ? ' заявка' : ' заявок');
    if (!reqs.length) { listEl.innerHTML = '<div class="loading-text" style="opacity:0.5">Заявок не найдено</div>'; return; }
    listEl.innerHTML = reqs.map(r => {
        const date = r.created_at ? new Date(r.created_at).toLocaleDateString('ru-RU') : '';
        const details = Object.entries(r).filter(([k])=>!['id','type','status','user_id','created_at','expires_at'].includes(k)).map(([k,v])=>v?`<b>${k}:</b> ${escHtml(String(v))}`:null).filter(Boolean).join('<br>');
        return `<div class="request-card"><div class="request-type">${REQUEST_TYPE_NAMES[r.type]||r.type} • ${date}</div><div class="request-player">${escHtml(r.username||'—')}</div><div class="request-data">${details}</div><div class="request-actions"><button class="btn-approve" onclick="reviewRequest(${r.id},'approved')">✓ Одобрить</button><button class="btn-reject" onclick="reviewRequest(${r.id},'rejected')">✕ Отклонить</button></div></div>`;
    }).join('');
}

window.filterRequests = function() {
    const q = (document.getElementById('requests-search')?.value || '').toLowerCase().trim();
    const type = document.getElementById('requests-filter')?.value || 'all';
    let list = window._adminRequestsCache || [];
    if (type !== 'all') {
        const typeKey = type.replace(/-/g, '_');
        list = list.filter(r => r.type === typeKey);
    }
    if (q) list = list.filter(r => (r.username||'').toLowerCase().includes(q) || (r.char_name||'').toLowerCase().includes(q));
    renderAdminRequestsList(list);
};

window.reviewRequest = async function(id, status) {
    let res;
    try {
        res = await callSiteApi('reviewRequest', { id, status });
    } catch (e) { return notify('Не удалось обработать заявку: ' + (e.message||'неизвестная ошибка'), false); }
    const req = res.request;
    if (status === 'approved' && res.discordId && res.newFaction) {
        await assignDiscordRole(res.discordId, res.newFaction, res.oldFaction || null);
        if (window.currentUser && window.currentUser.id === req.user_id) {
            window.currentUser.faction = res.newFaction;
            localStorage.setItem('nrp_user', JSON.stringify(window.currentUser));
            updateAuthZone();
        }
    }
    const webhook = WEBHOOK_BY_TYPE[req.type] || WEBHOOK_PASSPORT_LICENSE;
    const typeNames = { passport:'🪪 Паспорт', medbook:'🏥 Мед. книжка', license:'🔫 Лицензия', driving_license:'🚗 Права на вождение', faction_join:'🏛️ Вступление во фракцию', court:'⚖️ Судебный иск', government:'📋 Правительство', lawyer:'👨‍⚖️ Адвокат', opg_create:'💀 Создание ОПГ', opg_join:'💀 Вступление в ОПГ', mafia_create:'🤵 Создание Мафии', mafia_join:'🤵 Вступление в Мафию', appeal:'🗳️ Админская заявка', home_purchase:'🏠 Покупка дома', credit:'💳 Кредит' };
    const emoji = status==='approved' ? '✅' : '❌';
    const label = status==='approved' ? 'ОДОБРЕНО' : 'ОТКЛОНЕНО';
    const dataFields = [];
    if (req.char_name)   dataFields.push({ name:'📛 ФИО',            value:req.char_name,   inline:true });
    if (req.dob)         dataFields.push({ name:'🎂 Дата рождения',  value:req.dob,         inline:true });
    if (req.reason)      dataFields.push({ name:'ℹ️ Доп. инфо',      value:req.reason,      inline:true });
    if (req.address)     dataFields.push({ name:'💼 Место работы / номер дома', value:req.address, inline:true });
    if (req.experience)  dataFields.push({ name:'📊 Доп. данные (сумма/стаж и т.п.)', value:req.experience, inline:true });
    if (req.faction)     dataFields.push({ name:'🏛️ Фракция',        value:req.faction,     inline:true });
    if (req.weapon_type) dataFields.push({ name:'🔫 Оружие',         value:req.weapon_type, inline:false });
    if (req.request_type)dataFields.push({ name:'📌 Тип обращения',  value:req.request_type,inline:true });
    if (req.defendant)   dataFields.push({ name:'⚖️ Объект/ответчик', value:req.defendant,  inline:true });
    if (req.claim)       dataFields.push({ name:'📄 Суть иска',       value:req.claim,      inline:false });
    if (req.evidence)    dataFields.push({ name:'📎 Доказательства',  value:req.evidence,    inline:false });
    if (req.text)        dataFields.push({ name:'📝 Текст',          value:req.text,        inline:false });
    if (req.note)        dataFields.push({ name:'📋 Примечание',     value:req.note,        inline:false });
    await sendDiscordWebhook(webhook, {
        title: `${emoji} ${typeNames[req.type]||req.type} — ${label}`,
        color: status==='approved' ? 0x22c55e : 0xef4444,
        fields: [{ name:'👤 Игрок', value:req.username||'—', inline:true }, { name:'👮 Администратор', value:window.currentUser.username, inline:true }, ...dataFields],
        footer: { text:`Novosibirsk RP • ID: ${id}` },
        timestamp: new Date().toISOString()
    });
    notify(status==='approved' ? 'Одобрено!' : 'Отклонено!');
    loadAdminRequests();
};

// Если название фракции на сайте отличается от точного названия роли в Discord — впишите соответствие сюда.
// Ключ — как фракция называется на сайте, значение — как называется роль в Discord (регистр не важен).
// Если фракция не указана в списке, бот попробует найти роль с точно таким же именем, как на сайте.
const DISCORD_ROLE_NAME_MAP = {
    // 'Патрульная Полиция (ДПС)': 'ДПС',
};

async function assignDiscordRole(discordUsername, factionValue, oldFactionValue) {
    if (!discordUsername || !factionValue) return;
    const roleName = DISCORD_ROLE_NAME_MAP[factionValue] || factionValue;
    const oldRoleName = oldFactionValue ? (DISCORD_ROLE_NAME_MAP[oldFactionValue] || oldFactionValue) : null;
    try {
        const res = await fetch(SUPABASE_URL + '/functions/v1/assign-discord-role', {
            method: 'POST',
            headers: H,
            body: JSON.stringify({ discordUsername, roleName, oldRoleName })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            console.warn('assignDiscordRole: не удалось выдать роль в Discord', data);
            notify('Заявка одобрена, но роль в Discord не выдалась: ' + (data.error || res.status), false);
        }
    } catch (e) {
        console.warn('assignDiscordRole error', e);
    }
}

// FIX 6: При одобрении заявки на вступление во фракцию/ОПГ/Мафию — фракция сразу
// проставляется пользователю на сайте (аналогично ручному изменению в таблице пользователей).
// Если у игрока указан ник Discord в профиле — сайт просит бота снять старую роль фракции
// (если она была) и выдать новую.
// applyApprovalSideEffects была перенесена в Edge Function actionReviewRequest
// (изменение фракции пользователя теперь происходит на сервере, а не из браузера).

// ─── DOCUMENTS VIEWER ─────────────────────────

function renderDocCard(r, fields, icon, section) {
    const statusBadge = '<span class="badge badge-approved">✓ Действителен (бессрочно)</span>';
    const canM = canManageDocs(window.currentUser);
    const btns = canM ? `<div style="display:flex;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border)"><button onclick="deleteRequest(${r.id},'${section}')" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;padding:6px 14px;border-radius:8px;cursor:pointer">🗑 Удалить</button></div>` : '';
    return `<div class="doc-card" style="flex-direction:column;align-items:stretch;gap:0"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">${icon} ${escHtml(r.char_name||r.username)}</div><div style="text-align:right">${statusBadge}</div></div><div style="color:var(--text);font-size:14px;line-height:1.9;margin-top:12px;border-top:1px solid var(--border);padding-top:12px">${fields}</div>${btns}</div>`;
}

const DOC_TYPES = [
    { type:'passport',        icon:'🪪', title:'Паспорта граждан' },
    { type:'license',         icon:'🔫', title:'Лицензии на оружие' },
    { type:'driving_license', icon:'🚗', title:'Права на вождение' },
    { type:'medbook',         icon:'🏥', title:'Медицинские книжки', medOk:true },
    { type:'faction_join',    icon:'🏛️', title:'Вступления во фракции' },
    { type:'court',           icon:'⚖️', title:'Судебные иски' },
    { type:'government',      icon:'📋', title:'Обращения в Правительство' },
    { type:'lawyer',          icon:'👨‍⚖️', title:'Обращения к адвокату' },
    { type:'opg_create',      icon:'💀', title:'Созданные ОПГ' },
    { type:'opg_join',        icon:'💀', title:'Вступления в ОПГ' },
    { type:'mafia_create',    icon:'🤵', title:'Созданные Мафии' },
    { type:'mafia_join',      icon:'🤵', title:'Вступления в Мафию' },
    { type:'appeal',          icon:'🗳️', title:'Админские заявки (вотум/жалоба/похвала)' },
    { type:'home_purchase',   icon:'🏠', title:'Купленные дома' },
    { type:'credit',          icon:'💳', title:'Кредиты' },
];
const DOC_FIELD_LABELS = {
    char_name:'📛 ФИО', dob:'🎂 Дата рождения', reason:'ℹ️ Доп. инфо', address:'💼 Место работы / номер дома',
    experience:'📊 Доп. данные', faction:'🏛️ Фракция', weapon_type:'🔫 Оружие/категории', note:'📋 Примечание',
    defendant:'⚖️ Объект/ответчик', claim:'📄 Суть иска', evidence:'📎 Доказательства', request_type:'📌 Тип',
    situation:'📌 Ситуация', text:'📝 Текст',
};
function docFieldsHtml(r) {
    const skip = new Set(['id','type','status','user_id','created_at','expires_at','username','char_name']);
    return Object.entries(r).filter(([k,v]) => !skip.has(k) && v).map(([k,v]) => `<b>${DOC_FIELD_LABELS[k]||k}:</b> ${escHtml(String(v))}`).join('<br>') || '<span style="opacity:0.5">Нет дополнительных данных</span>';
}

window._passportsCache = {};

window.loadPassports = async function() {
    const listEl = document.getElementById('passports-list');
    const loadEl = document.getElementById('passports-loading');
    const u = window.currentUser;
    if (!u) return;
    const canSeeAll = isAdmin(u) || isPolice(u);
    const canMedbok = isMedic(u);
    if (!canSeeAll && !canMedbok) { if (listEl) listEl.innerHTML = '<div class="empty"><div class="empty-icon">🔒</div><p>Нет доступа</p></div>'; return; }
    if (loadEl) loadEl.style.display = '';
    const results = await Promise.all(DOC_TYPES.map(cfg => {
        const allowed = canSeeAll || (cfg.medOk && canMedbok);
        return allowed ? db(`requests?type=eq.${cfg.type}&status=eq.approved&order=created_at.desc`) : Promise.resolve([]);
    }));
    window._passportsCache = {};
    DOC_TYPES.forEach((cfg, i) => { window._passportsCache[cfg.type] = Array.isArray(results[i]) ? results[i] : []; });
    if (loadEl) loadEl.style.display = 'none';
    const searchEl = document.getElementById('passports-search');
    const filterEl = document.getElementById('passports-filter');
    if (searchEl) searchEl.value = '';
    if (filterEl) filterEl.value = 'all';
    renderPassportsList();
};

function renderPassportsList() {
    const listEl = document.getElementById('passports-list');
    const countEl = document.getElementById('passports-count');
    if (!listEl) return;
    const u = window.currentUser;
    const canSeeAll = isAdmin(u) || isPolice(u);
    const canMedbok = isMedic(u);
    const q = (document.getElementById('passports-search')?.value || '').toLowerCase().trim();
    const filterType = document.getElementById('passports-filter')?.value || 'all';
    const matchQ = r => !q || (r.username||'').toLowerCase().includes(q) || (r.char_name||'').toLowerCase().includes(q);
    let html = '', total = 0;
    DOC_TYPES.forEach(cfg => {
        const allowed = canSeeAll || (cfg.medOk && canMedbok);
        if (!allowed) return;
        if (filterType !== 'all' && filterType !== cfg.type) return;
        const list = (window._passportsCache[cfg.type] || []).filter(matchQ);
        total += list.length;
        html += `<div style="font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:3px;color:#fff;margin-bottom:16px">${cfg.icon} ${cfg.title}</div>`;
        html += !list.length
            ? '<div class="loading-text" style="opacity:0.5;margin-bottom:32px">Ничего не найдено</div>'
            : '<div style="display:grid;gap:12px;margin-bottom:40px">' + list.map(r => renderDocCard(r, docFieldsHtml(r), cfg.icon, 'passports')).join('') + '</div>';
    });
    if (countEl) countEl.textContent = total + (total === 1 ? ' документ' : ' документов');
    listEl.innerHTML = html || '<div class="loading-text" style="opacity:0.5">Ничего не найдено</div>';
}

window.filterPassports = function() { renderPassportsList(); };

// ─── RULES ────────────────────────────────────

const RULES_DATA = {
    // FIX 2: Полный текст всех правил Discord — каждый пункт с полным описанием
    discord: [
        { title:'Неадекватное поведение, токсичность', text:'Запрещено неадекватное поведение, токсичность, спам, флуд, агрессия, угрозы, оскорбление родных.', punishment:'Предупреждение → мут (30 мин – 24 ч) → кик → перм бан', color:'red' },
        { title:'Реклама сторонних проектов', text:'Запрещена реклама сторонних проектов, других платформ, ссылок или скам-ссылок.', punishment:'Предупреждение → мут (1 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Выдавать себя за администратора', text:'Запрещено выдавать себя за администратора или модератора сервера Discord.', punishment:'Предупреждение → мут (1 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Оскорбления и неуважение', text:'Запрещены оскорбления и неуважение к игрокам, администрации и модерации.', punishment:'Предупреждение → мут (1 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Мат только в рамках РП', text:'Мат разрешён только в рамках РП и без оскорблений личности.', punishment:'Предупреждение → мут (30 мин – 24 ч) → кик → перм бан', color:'yellow' },
        { title:'Мешать другим участникам', text:'Запрещено кричать, перекрикивать, перебивать, включать музыку, мешать другим участникам играть.', punishment:'Предупреждение → мут (1 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Политические и религиозные темы', text:'Запрещено обсуждение пропагандных, национальных, политических и религиозных конфликтов.', punishment:'Предупреждение → мут (1 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Публикация приватных данных', text:'Запрещена публикация приватных данных: фотографии, контакты и т.д.', punishment:'Предупреждение → мут (12 – 24 ч) → кик → перм бан', color:'red' },
        { title:'Препятствовать работе администрации', text:'Запрещено препятствовать работе администрации и модерации: вмешательство, фейковые жалобы и тикеты.', punishment:'Предупреждение → мут (12 – 24 ч) → кик → перм бан', color:'red' },
        { title:'ℹ️ Общее положение', text:'Зайдя на сервер, ты автоматически соглашаешься с данным уставом и обязуешься соблюдать его. При нарушении правил 2–3 раза тебя ждёт бан на несколько дней, а за многократные нарушения — навсегда.\nПравила могут меняться — следите за новостями. Незнание не освобождает от ответственности.', punishment:'', color:'blue' },
    ],
    rp: [
        { title:'NON RP', text:'Неподобающее игровому миру поведение. Отыгрывайте роль максимально приближённо к реальной жизни. Для жалоб используйте знак /', punishment:'Бан от 2 дней до перм бана', color:'red' },
        { title:'Неподчинение старшему по званию', text:'Неподчинение командам старшего по званию', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Неадекватное поведение в суде', text:'Неадекватное поведение в суде', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Увольнение ради спасения', text:'Увольняться с работы ради спасения кого-то', punishment:'Бан от 3 дней', color:'red' },
        { title:'Не остановка при просьбе админа', text:'Не остановиться при просьбе администратора', punishment:'Бан от 2 дней', color:'red' },
        { title:'Перекрытие дороги', text:'Перекрывать дорогу машиной или телом', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Неподчинение полиции', text:'Не подчиняться указаниям полиции: сесть в полицейскую машину и т.д.', punishment:'Бан от 3 дней', color:'red' },
        { title:'Грабёж без полиции', text:'Грабить если полиции нет на сервере', punishment:'1 раз — предупреждение, 2 раз — бан от 4 дней', color:'yellow' },
        { title:'Притворяться админом', text:'Притворяться администратором', punishment:'Бан от 3 дней', color:'red' },
        { title:'Вмешательство в погони', text:'Участвовать в погонях или перестрелках если ты не пострадавший', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Троллинг и фейковые вызовы', text:'Заниматься троллингом, фейковыми вызовами без причины', punishment:'Бан от 5 дней', color:'red' },
        { title:'Бессмысленные действия', text:'Бег без причины, флуд сиренами, тараны, бессмысленные действия', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Тиминг', text:'Тиминг — полицейский не может помогать преступнику, скорая не должна помогать только преступникам', punishment:'Бан от 4 дней', color:'red' },
        { title:'Скутер при побеге', text:'Использование скутера во время побега от полиции', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Выход из игры в РП', text:'Выходить из игры во время RP процесса без весомой причины', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Грабёж свыше лимита', text:'Грабить у игрока больше 8К в день', punishment:'1 раз — предупреждение, 2 раз — бан от 3 дней', color:'yellow' },
        { title:'Преследование после ограбления', text:'Останавливать, угрожать, убивать и преследовать игрока после ограбления на сумму 8К', punishment:'1 раз — предупреждение, 2 раз — бан от 3 дней', color:'yellow' },
        { title:'Убийство ОПГ без причины', text:'Убивать ОПГшников без причины и преследовать их после ограбления на 8К', punishment:'1 раз — предупреждение, 2 раз — бан от 3 дней', color:'yellow' },
        { title:'КАФ без причины', text:'Проверять наручниками или арестовывать без причины', punishment:'1 раз — предупреждение, 2 раз — бан от 3 дней', color:'yellow' },
        { title:'Перестрелка ради фана', text:'Создавать перестрелку ради фана и убивать в большом количестве', punishment:'Бан от 4 дней', color:'red' },
        { title:'Цена выкупа', text:'Цена выкупа больше 18.000 Евро', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Размер ОПГ', text:'Больше 5 человек в ОПГ', punishment:'1 раз — предупреждение, 2 раз — бан от 3 дней', color:'yellow' },
        { title:'Убийство после лечения', text:'Убивать после лечения медика', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Неоплата штрафа', text:'Не оплата штрафа без розыска', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Блокировка машин', text:'Блокировать машины телом', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Игнорирование вызовов', text:'Не отвечать на вызовы диспетчера и игрока', punishment:'1 раз — предупреждение, 2 раз — бан от 2 дней', color:'yellow' },
        { title:'Бомбы на транспорте', text:'Клеить бомбы на транспортное средство и применять их как орудия убийства', punishment:'Бан от 4 дней', color:'red' },
    ],
    ic: [
        { num:'1',  title:'Поведение персонажа',       text:'Твой персонаж обязан вести себя как реальный человек. Запрещено играть супергероя, бога, нарочно вести себя нереалистично', punishment:'Бан 2 дня', color:'red' },
        { num:'2',  title:'Отыгрыш действий',          text:'Все ключевые действия персонажа отыгрываются через чат (/me, /do). Пример: /me достал кошелёк и передал деньги', punishment:'', color:'blue' },
        { num:'3',  title:'Совершеннолетие персонажа', text:'Твой персонаж должен быть совершеннолетним. RP детей и подростков без разрешения сервера — запрещён', punishment:'Бан 2 дня', color:'red' },
        { num:'4',  title:'Погоня окончена',           text:'Если преступник скрылся от полиции — полицейский прекращает задержание. Персонаж забывает номер, марку и цвет машины, и игрока которого преследовал', punishment:'', color:'blue' },
        { num:'5',  title:'Смерть персонажа',          text:'После смерти персонаж не помнит кто его убил и что произошло. Нельзя возвращаться на место смерти минимум 15 минут', punishment:'Бан 3 дня', color:'red' },
        { num:'6',  title:'IC жалобы',                 text:'IC-жалобы и разбирательства — через суд или мэрию, не в OOC-чате (Discord, микрофон, баги, реальная жизнь)', punishment:'', color:'blue' },
        { num:'7',  title:'Срыв мероприятий',          text:'Запрещено срывать мероприятия или ивенты', punishment:'Бан 4 дня + запрет на ивенты', color:'red' },
        { num:'8',  title:'NON RP SKINS',              text:'Запрещены скины которые слишком большие, маленькие или дают преимущество', punishment:'Предупреждение, бан 2 дня', color:'yellow' },
        { num:'9',  title:'SAVE ZONE',                 text:'Запрещены убийства и перестрелки в безопасных зонах: больница, полицейский участок, пожарная часть, суд, автобусная станция, СТО', punishment:'Предупреждение, бан 2 дня', color:'yellow' },
        { num:'10', title:'Save Live RP',              text:'Бойтесь за свою сохранность и делайте всё возможное чтобы выжить. Подчиняйтесь если вас окружили', punishment:'Бан 2 дня', color:'red' },
        { num:'11', title:'Cheating',                  text:'Использование читов — строжайший запрет', punishment:'Перм бан', color:'red' },
        { num:'12', title:'Токсичность на сервере',    text:'Токсичное и оскорбительное поведение в сторону игроков на сервере', punishment:'Бан 2 дня', color:'red' },
        { num:'13', title:'Spawn Kemp',                text:'Не выжидайте игроков на их спавне когда они не вышли из него', punishment:'Бан 2 дня', color:'red' },
        { num:'14', title:'MG (Metagaming)',            text:'Нельзя использовать информацию из Discord, стрима, OOC-чата если персонаж IC это не знает', punishment:'Бан 3 дня', color:'red' },
        { num:'15', title:'RDM (Random Deathmatch)',   text:'Убийство без причины и отыгровки', punishment:'Бан 2 дня', color:'red' },
        { num:'16', title:'VDM (Vehicle Deathmatch)',  text:'Убийство машиной без причины и RP-ситуации', punishment:'Бан 2 дня', color:'red' },
        { num:'17', title:'Раздражение структур',      text:'Нельзя специально раздражать полицию, медиков или другие государственные структуры ради внимания', punishment:'Бан 2 дня', color:'red' },
        { num:'18', title:'Powergaming',               text:'Запрещены невозможные действия или не давать другим реагировать. Пример: /me быстро обездвижил 3 человек и убежал', punishment:'Бан 2 дня', color:'red' },
        { num:'19', title:'Реальные угрозы в IC',      text:'RP — это игра. Любые реальные угрозы, даже сказанные IC — запрещены', punishment:'Бан 3 дня', color:'red' },
    ],
    uk: [
        { num:'1',  title:'Убийство (1 степень)',                  text:'Умышленное лишение жизни другого персонажа', punishment:'от 8 до 20 лет тюрьмы', color:'red' },
        { num:'2',  title:'Покушение на убийство (2 степень)',     text:'Попытка убить другого без успеха', punishment:'от 6 до 15 лет тюрьмы', color:'red' },
        { num:'3',  title:'Причинение тяжкого вреда здоровью',    text:'Серьёзные телесные повреждения, нанесённые умышленно', punishment:'от 6 до 10 лет тюрьмы', color:'red' },
        { num:'4',  title:'Побои / нападение без оружия',          text:'Избиение без использования оружия', punishment:'от 15 суток или исправительные работы', color:'yellow' },
        { num:'5',  title:'Кража',                                 text:'Похищение чужого имущества (без насилия)', punishment:'Зависит от квалификации', color:'yellow' },
        { num:'6',  title:'Разбой',                                text:'Грабёж с применением оружия или угроз', punishment:'от 5 до 15 лет тюрьмы', color:'red' },
        { num:'7',  title:'Неоплата штрафа',                      text:'Всё зависит от суммы общего штрафа', punishment:'от 6 до 10 лет тюрьмы', color:'yellow' },
        { num:'8',  title:'Хулиганство',                           text:'Грубое нарушение общественного порядка', punishment:'от 5 лет тюрьмы', color:'yellow' },
        { num:'9',  title:'Неподчинение полиции',                 text:'Отказ подчиняться приказам офицера', punishment:'от 15 суток или штраф 6000€', color:'yellow' },
        { num:'10', title:'Побег из-под стражи',                  text:'Попытка сбежать из-под ареста или тюрьмы', punishment:'от 4 лет тюрьмы', color:'red' },
        { num:'11', title:'Уход от погони',                       text:'Попытка скрыться от полиции на транспорте', punishment:'от 15 суток тюрьмы', color:'yellow' },
        { num:'12', title:'Нелегальное оружие',                   text:'Хранение или использование незарегистрированного оружия', punishment:'от 3 до 15 лет тюрьмы', color:'red' },
        { num:'13', title:'Опасное вождение',                     text:'Таран, дрифт, опасная езда', punishment:'Штраф 5000€', color:'yellow' },
        { num:'14', title:'Клевета',                               text:'Распространение заведомо ложных сведений', punishment:'от 5 лет тюрьмы', color:'yellow' },
        { num:'15', title:'Захват заложника',                     text:'Захват или удержание лица в качестве заложника', punishment:'от 5 до 8 лет тюрьмы', color:'red' },
        { num:'16', title:'Вандализм',                            text:'Осквернение или порча имущества', punishment:'от 2 лет тюрьмы', color:'yellow' },
        { num:'17', title:'Уход с места ДТП',                    text:'Покидание места Дорожно-Транспортного Происшествия', punishment:'Штраф 5000€ и от 2 лет тюрьмы', color:'yellow' },
        { num:'18', title:'Незаконное проникновение',             text:'Незаконное проникновение на охраняемый объект', punishment:'от 3 до 4 лет тюрьмы', color:'yellow' },
        { num:'19', title:'Получение взятки',                     text:'Получение должностным лицом взятки', punishment:'от 4 до 6 лет тюрьмы', color:'red' },
        { num:'20', title:'Дача взятки',                          text:'Дача взятки должностному лицу', punishment:'от 5 лет тюрьмы', color:'red' },
        { num:'21', title:'Превышение должностных полномочий',    text:'Действия должностного лица явно выходящие за пределы его полномочий', punishment:'от 6 до 8 лет тюрьмы', color:'red' },
        { num:'22', title:'Похищение человека',                   text:'Похищение человека', punishment:'от 5 лет тюрьмы', color:'red' },
        { num:'23', title:'Угрозы',                               text:'Угрозы насилием или физической расправой', punishment:'от 2 до 3 лет тюрьмы', color:'yellow' },
        { num:'24', title:'Мошенничество (скам)',                 text:'Скам на деньги', punishment:'Штраф 3000€ + вернуть деньги или 3 года тюрьмы', color:'red' },
        { num:'25', title:'Неподчинение и неоплата штрафа',       text:'Неподчинение и неоплата штрафа', punishment:'7 лет тюрьмы', color:'red' },
        { num:'26', title:'Соучастие в преступлении',             text:'Зависит от преступления, срок немного уменьшен', punishment:'Зависит от преступления', color:'yellow' },
        { num:'27', title:'Самоуправство',                        text:'Самовольное совершение действий правомерность которых оспаривается', punishment:'По решению суда', color:'yellow' },
    ],
    police: [
        { title:'Права задержанного', text:'Каждый задержанный имеет право: на один звонок (до 3 минут), на молчание, на адвоката, на расшифровку статей, на отказ от судебного заседания', color:'blue' },
        { title:'Основания для задержания', text:'1) Лицо застигнуто при совершении преступления\n2) Потерпевшие или очевидцы укажут на лицо как совершившее преступление\n3) На лице или его вещах обнаружены явные следы преступления', color:'blue' },
        { title:'Порядок задержания', text:'1) Представиться (имя, фамилия, звание, ведомство)\n2) Сказать причину задержания\n3) Разъяснить права\n4) Установить личность в участке\n5) Реализовать законные права задержанного\n6) Вызвать судью (тикет)', color:'blue' },
        { title:'Ожидание судьи и адвоката', text:'Если судья не прибыл в течение 5 минут — разрешается доставить подозреваемого в тюрьму. Сотрудник обязан ждать адвоката 5 минут после его вызова', color:'yellow' },
        { title:'Права защитника', text:'1) Конфиденциальный разговор с задержанным (не более 7 минут)\n2) Присутствовать при предъявлении обвинения\n3) Знакомиться с материалами уголовного дела\n4) Участвовать в допросе подозреваемого', color:'blue' },
        { title:'Судебное разбирательство', text:'Начинается только после начала заседания судьёй. Обязаны быть выслушаны обе стороны. Если ответчик не прибыл — суд рассматривает доказательства истца без него.', color:'blue' },
        { title:'Гражданский арест', text:'Сила при гражданском аресте соразмерна нарушению. После ареста — вызвать полицию или доставить преступника в суд.', color:'yellow' },
        { title:'Следственные действия', text:'Обыск, выемка, контроль и запись переговоров, допрос, проверка показаний на месте, осмотр', color:'blue' },
    ],
    admin: [
        { num:'1.1', title:'Лицо сервера', text:'Администрация/Модерация — лицо сервера. Каждый администратор обязан соблюдать нормы поведения, уважительно относиться к игрокам и коллегам', color:'blue' },
        { num:'1.2', title:'Равенство перед правилами', text:'Все администраторы равны перед правилами, независимо от ранга и стажа', color:'blue' },
        { num:'1.3', title:'Задача администрации', text:'Поддерживать RP-атмосферу, порядок и справедливость', color:'blue' },
        { num:'1.5', title:'Транспорт', text:'Администратор на сервере при использовании должностных полномочий обязан строго брать свою машину', color:'yellow' },
        { num:'2.1', title:'Злоупотребление полномочиями', text:'Запрещено злоупотребление полномочиями в личных целях: наказания «по знакомству», помощь друзьям, выдача преимуществ', punishment:'Предупреждение → понижение → снятие', color:'red' },
        { num:'2.2', title:'Провокации', text:'Запрещено провоцировать игроков или участвовать в конфликтах вне административных рамок', punishment:'Предупреждение → понижение', color:'red' },
        { num:'2.3', title:'Нейтралитет', text:'Администратор должен сохранять нейтралитет во всех RP-ситуациях. Личные симпатии не должны влиять на решения', color:'blue' },
        { num:'3.2', title:'Обращения игроков', text:'Не игнорируй обращения в репорт без причины', color:'yellow' },
        { num:'4.3', title:'Fly запрещён', text:'Запрещено использовать fly', punishment:'Предупреждение', color:'red' },
        { num:'4.5', title:'Строительство', text:'Не строй без согласования главного администратора', punishment:'Предупреждение → снятие', color:'red' },
        { num:'5.1', title:'Субординация', text:'Соблюдай субординацию — уважай старших по рангу и помогай младшим', color:'blue' },
        { num:'5.2', title:'Конфиденциальность', text:'Не выноси внутренние обсуждения и конфликты за пределы администрации', punishment:'Понижение ранга или снятие', color:'red' },
        { num:'6.1', title:'Ответственность', text:'Нарушение правил влечёт предупреждение, понижение или снятие с должности.', color:'red' },
    ],
    pdd: [
        { num:'1',  title:'Езда по встречной полосе',        text:'Движение строго по правой полосе', punishment:'Штраф 2000€ или 3000€ дискорд валютой', color:'red' },
        { num:'2',  title:'Обгон по двойной сплошной',       text:'Запрещён обгон по второй сплошной линии', punishment:'Штраф 2500€ или 3500€ дискорд валютой', color:'red' },
        { num:'3',  title:'Разворот не в положенном месте',  text:'Разворот разрешён только в специально отведённых местах', punishment:'Штраф 2000€ или 3000€ дискорд валютой', color:'yellow' },
        { num:'4',  title:'Езда по тротуарам',               text:'Запрещено движение по тротуарам', punishment:'Штраф 1000€ или 2000€ дискорд валютой', color:'yellow' },
        { num:'5',  title:'Езда на красный сигнал',          text:'Запрещено проезжать на красный сигнал светофора', punishment:'Штраф 1500€ или 2500€ дискорд валютой', color:'red' },
        { num:'6',  title:'Превышение скорости',             text:'Соблюдайте установленные скоростные ограничения', punishment:'Штраф 2000€ или 3000€ дискорд валютой', color:'yellow' },
        { num:'7',  title:'Езда с выключенными фарами',      text:'Фары должны быть включены в тёмное время суток', punishment:'Штраф 1700€ или 2700€ дискорд валютой', color:'yellow' },
        { num:'8',  title:'Неиспользование поворотников',    text:'Обязательно использовать поворотники при маневрировании', punishment:'Штраф 1000€ или 2000€ дискорд валютой', color:'yellow' },
        { num:'9',  title:'Несоблюдение знаков',             text:'Соблюдение знаков дорожного движения обязательно', punishment:'Штраф 1600€ или 2600€ дискорд валютой', color:'yellow' },
        { num:'10', title:'Виновник — патрульный полицейский', text:'Если виновник ДТП является патрульным полицейским', punishment:'Штраф от 1000€–4000€ + оплатить ремонт', color:'red' },
        { num:'11', title:'Остановка в неположенном месте',  text:'Запрещена остановка на железных путях, тоннелях, мостах или на остановках для автобусов', punishment:'Штраф 2500€ или 3500€ дискорд валютой', color:'red' },
        { num:'12', title:'Вождение в нетрезвом виде',       text:'Езда в алкогольном опьянении строго запрещена', punishment:'Арест на 15 суток', color:'red' },
        { num:'13', title:'Парковка в неположенном месте',   text:'Парковаться только в разрешённых местах', punishment:'Штраф 1500€ + машина на штраф-стоянку (ХАРС)', color:'yellow' },
        { num:'14', title:'Алкотест и обыск',                text:'Водитель обязан по требованию полиции или ФСБ пройти алкотест, наркотест и обыск', color:'blue' },
        { num:'15', title:'Предъявление документов',         text:'Водитель обязан показать документы при наличии весомых причин у сотрудника', color:'blue' },
        { num:'16', title:'Беспричинный сигнал',             text:'Запрещено сигналить без причины', punishment:'Штраф 1000€ или 2000€ дискорд валютой', color:'yellow' },
    ]
};

const RULE_COLORS = {
    red:    { text:'#f87171', bg:'rgba(239,68,68,0.15)' },
    yellow: { text:'#fbbf24', bg:'rgba(251,191,36,0.15)' },
    blue:   { text:'#38bdf8', bg:'rgba(56,189,248,0.15)' },
    green:  { text:'#22c55e', bg:'rgba(34,197,94,0.15)' },
};
const RULE_CATEGORIES = [
    { key:'discord', label:'Discord' }, { key:'rp', label:'Правила РП' }, { key:'ic', label:'IC Правила' },
    { key:'uk', label:'УК РФ' }, { key:'police', label:'Закон о полиции' }, { key:'admin', label:'Для администрации' },
    { key:'pdd', label:'Правила ПДД' },
];

window._rulesCache = null; // { category: [ {id,category,num,title,body,punishment,color,sort_order} ] }
window._rulesLoading = null;

// Правила теперь хранятся в таблице Supabase `rules` и редактируются администрацией прямо на сайте.
// При самом первом обращении (если таблица ещё пустая) переносим туда встроенный набор правил —
// дальше всё живёт в базе, а не в коде.
async function loadRulesFromDB() {
    if (window._rulesCache) return window._rulesCache;
    if (window._rulesLoading) return window._rulesLoading;
    window._rulesLoading = (async () => {
        let rows = null;
        try { rows = await db('rules?select=*&order=category.asc,sort_order.asc,id.asc'); }
        catch(e) { console.warn('rules load error', e); }
        if (Array.isArray(rows) && !rows.length) {
            const seed = [];
            Object.keys(RULES_DATA).forEach(cat => {
                RULES_DATA[cat].forEach((r, i) => seed.push({ category:cat, num:r.num||null, title:r.title||'', body:r.text||'', punishment:r.punishment||'', color:r.color||'blue', sort_order:i }));
            });
            try {
                await db('rules', { method:'POST', body: JSON.stringify(seed) });
                rows = await db('rules?select=*&order=category.asc,sort_order.asc,id.asc');
            } catch(e) { console.warn('rules seed error', e); }
        }
        const cache = {};
        RULE_CATEGORIES.forEach(c => cache[c.key] = []);
        (Array.isArray(rows) ? rows : []).forEach(r => { (cache[r.category] = cache[r.category] || []).push(r); });
        try { const m = await db('site_settings?key=eq.rules_meta&select=value'); window._rulesMeta = (m && m[0] && m[0].value) || null; } catch(e) { window._rulesMeta = null; }
        window._rulesCache = cache;
        window._rulesLoading = null;
        return cache;
    })();
    return window._rulesLoading;
}

function renderRuleCard(r, key, idx, total, isSearching) {
    const c = RULE_COLORS[r.color] || RULE_COLORS.blue;
    const num = r.num ? `<span class="rule-card-num" style="--rule-c:${c.text};--rule-c-bg:${c.bg}">§${escHtml(r.num)}</span>` : '';
    const punishment = r.punishment ? `<div class="rule-card-punish" style="--rule-c:${c.text};--rule-c-bg:${c.bg}">⚠️ ${escHtml(r.punishment)}</div>` : '';
    const titleHtml = r.title ? `<div class="rule-card-title">${num}${escHtml(r.title)}</div>` : '';
    const dateHtml = r.updated_at ? `<div class="rule-card-date">🕒 Изменено: ${fmtRuleDate(r.updated_at)}${r.updated_by ? ' · ' + escHtml(r.updated_by) : ''}</div>` : '';
    const bodyHtml  = r.body  ? `<div class="rule-card-body">${escHtml(r.body)}</div>` : '';
    let adminBtns = '';
    if (isAdmin(window.currentUser)) {
        let moveBtns = '';
        // Стрелки для перестановки правил не показываем во время поиска — там позиции не совпадают с реальным порядком
        if (!isSearching) {
            const upBtn   = idx > 0            ? `<button onclick="moveRule('${key}',${r.id},'up')" title="Переместить выше">⬆️</button>`   : `<button disabled style="opacity:0.25;cursor:default">⬆️</button>`;
            const downBtn = idx < total - 1    ? `<button onclick="moveRule('${key}',${r.id},'down')" title="Переместить ниже">⬇️</button>` : `<button disabled style="opacity:0.25;cursor:default">⬇️</button>`;
            moveBtns = upBtn + downBtn;
        }
        adminBtns = `<div class="rule-card-admin-btns">${moveBtns}<button onclick="startEditRule(${r.id})" title="Изменить">✏️</button><button onclick="deleteRule(${r.id})" title="Удалить">🗑</button></div>`;
    }
    return `<div class="rule-card" id="rule-card-${r.id}" style="--rule-c:${c.text}">${adminBtns}${titleHtml}${bodyHtml}${punishment}${dateHtml}</div>`;
}

async function renderRuleSection(key, targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = '<div class="rule-empty">Загрузка правил...</div>';
    const cache = await loadRulesFromDB();
    renderRuleAdminPanel(key);
    paintRuleList(key, targetId, cache[key] || []);
}

function paintRuleList(key, targetId, rules) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const q = (document.getElementById(`rules-${key}-search`)?.value || '').toLowerCase().trim();
    const sorted = rules.slice().sort((a, b) => (a.sort_order||0) - (b.sort_order||0));
    const filtered = q ? sorted.filter(r => (r.title||'').toLowerCase().includes(q) || (r.body||'').toLowerCase().includes(q)) : sorted;
    el.innerHTML = (filtered.length ? filtered.map((r, idx) => renderRuleCard(r, key, idx, filtered.length, !!q)).join('') : '<div class="rule-empty">Правил пока нет.</div>') + rulesUpdatedFooter(rules);
}

// Дата последнего изменения правил — внизу каждого раздела, видна всем
function fmtRuleDate(iso) {
    try { return new Date(iso).toLocaleString('ru-RU', { day:'2-digit', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }); } catch(e) { return ''; }
}
function rulesUpdatedFooter(rules) {
    let at = window._rulesMeta && window._rulesMeta.at;
    if (!at) { (rules || []).forEach(r => { if (r.updated_at && (!at || r.updated_at > at)) at = r.updated_at; }); }
    if (!at) return '';
    const m = window._rulesMeta || {};
    return `<div class="rules-updated">🕒 Правила последний раз изменены: <b>${fmtRuleDate(at)}</b>${m.by ? ' · изменил(а) <b>' + escHtml(m.by) + '</b>' : ''}${m.what ? ' · ' + escHtml(m.what) : ''}</div>`;
}

// Уведомление ВСЕМ посетителям, что правила изменились (пока не нажмут «Читать» / ✕)
async function checkRulesChanged() {
    try {
        const m = await db('site_settings?key=eq.rules_meta&select=value');
        const meta = m && m[0] && m[0].value; if (!meta || !meta.at) return;
        window._rulesMeta = meta;
        const seen = localStorage.getItem('nrp_rules_seen');
        const dot = document.getElementById('nav-rules');
        if (seen && seen >= meta.at) { document.getElementById('rules-notice')?.remove(); return; }
        if (document.getElementById('rules-notice')) return;
        const el = document.createElement('div'); el.id = 'rules-notice';
        el.innerHTML = `<span style="font-size:22px">📜</span><div style="flex:1"><b>Правила сервера были изменены</b><br><span style="opacity:.75;font-size:12px">${fmtRuleDate(meta.at)}${meta.what ? ' · ' + escHtml(meta.what) : ''}</span></div><button>Читать</button><button class="rn-x" title="Закрыть">✕</button>`;
        const done = () => { localStorage.setItem('nrp_rules_seen', meta.at); el.remove(); };
        el.querySelector('button').onclick = () => { done(); navigateTo('rules'); };
        el.querySelector('.rn-x').onclick = done;
        document.body.appendChild(el);
    } catch(e) { /* таблицы/строки ещё нет — молчим */ }
}
document.addEventListener('DOMContentLoaded', () => { setTimeout(checkRulesChanged, 1500); setInterval(checkRulesChanged, 60000); });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#nav-rules, #mnav-rules') && window._rulesMeta) { localStorage.setItem('nrp_rules_seen', window._rulesMeta.at); document.getElementById('rules-notice')?.remove(); } });

window.filterRuleSection = function(key) {
    const cache = window._rulesCache || {};
    paintRuleList(key, `rules-${key}-list`, cache[key] || []);
};

// Переставляет правило выше/ниже внутри своей категории и сохраняет sort_order в базе,
// чтобы порядок был одинаковым у всех посетителей сайта.
window.moveRule = async function(key, id, direction) {
    if (!isAdmin(window.currentUser)) return;
    const cache = window._rulesCache || {};
    const list = (cache[key] || []).slice().sort((a, b) => (a.sort_order||0) - (b.sort_order||0));
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= list.length) return;
    const a = list[idx], b = list[swapIdx];
    const soA = a.sort_order, soB = b.sort_order;
    a.sort_order = soB; b.sort_order = soA;
    cache[key] = list;
    window._rulesCache = cache;
    // применяем сразу на экране, не дожидаясь ответа сервера
    paintRuleList(key, `rules-${key}-list`, list);
    try {
        await callSiteApi('moveRule', { a: { id: a.id, sort_order: a.sort_order }, b: { id: b.id, sort_order: b.sort_order } });
    } catch(e) { console.error('moveRule error', e); notify('Не удалось сохранить порядок правил: ' + (e.message||e), false); }
};

function renderRuleAdminPanel(key) {
    const el = document.getElementById(`rules-${key}-admin`);
    if (!el) return;
    if (!isAdmin(window.currentUser)) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="rule-admin-panel">
        <div style="font-size:12px;color:var(--cyan);letter-spacing:1px;text-transform:uppercase;margin-bottom:10px">➕ Добавить правило в «${RULE_CATEGORIES.find(c=>c.key===key)?.label||key}»</div>
        <input type="hidden" id="rule-form-${key}-editid">
        <div style="display:grid;grid-template-columns:80px 1fr 140px;gap:10px" class="form-group">
            <input type="text" id="rule-form-${key}-num" class="form-input" placeholder="№ (необяз.)">
            <input type="text" id="rule-form-${key}-title" class="form-input" placeholder="Название правила">
            <select id="rule-form-${key}-color" class="form-input">
                <option value="blue">🔵 Инфо</option>
                <option value="yellow">🟡 Предупреждение</option>
                <option value="red">🔴 Серьёзное</option>
                <option value="green">🟢 Разрешено</option>
            </select>
        </div>
        <div class="form-group"><textarea id="rule-form-${key}-body" class="form-input" placeholder="Описание правила"></textarea></div>
        <div class="form-group"><input type="text" id="rule-form-${key}-punish" class="form-input" placeholder="Наказание (необязательно)"></div>
        <div style="display:flex;gap:8px">
            <button class="form-submit" style="width:auto;padding:10px 20px" onclick="saveRuleForm('${key}')">Сохранить правило</button>
            <button style="background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--text);padding:10px 16px;border-radius:10px;cursor:pointer;display:none" id="rule-form-${key}-cancel" onclick="cancelEditRule('${key}')">Отменить</button>
        </div>
    </div>`;
}

window.saveRuleForm = async function(key) {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    const editId = document.getElementById(`rule-form-${key}-editid`)?.value;
    const num = document.getElementById(`rule-form-${key}-num`)?.value.trim();
    const title = document.getElementById(`rule-form-${key}-title`)?.value.trim();
    const body = document.getElementById(`rule-form-${key}-body`)?.value.trim();
    const punishment = document.getElementById(`rule-form-${key}-punish`)?.value.trim();
    const color = document.getElementById(`rule-form-${key}-color`)?.value || 'blue';
    if (!title) return notify('Введите название правила', false);
    try {
        if (editId) {
            await callSiteApi('saveRule', { id: editId, category: key, num, title, body, punishment, color });
            notify('Правило обновлено — всем придёт уведомление об изменении');
        } else {
            await callSiteApi('saveRule', { category: key, num, title, body, punishment, color });
            notify('Правило добавлено — всем придёт уведомление об изменении');
        }
    } catch(e) { console.error(e); notify('Не удалось сохранить правило: ' + (e.message||'неизвестная ошибка'), false); return; }
    window._rulesCache = null; // сброс кэша — перечитаем актуальные данные
    localStorage.setItem('nrp_rules_seen', new Date(Date.now() + 5000).toISOString()); // автору уведомление не показываем
    cancelEditRule(key);
    await renderRuleSection(key, `rules-${key}-list`);
};

window.startEditRule = function(id) {
    const cache = window._rulesCache || {};
    let rule = null, key = null;
    Object.keys(cache).forEach(k => { const found = (cache[k]||[]).find(r => r.id === id); if (found) { rule = found; key = k; } });
    if (!rule) return;
    document.getElementById(`rule-form-${key}-editid`).value = rule.id;
    document.getElementById(`rule-form-${key}-num`).value = rule.num || '';
    document.getElementById(`rule-form-${key}-title`).value = rule.title || '';
    document.getElementById(`rule-form-${key}-body`).value = rule.body || '';
    document.getElementById(`rule-form-${key}-punish`).value = rule.punishment || '';
    document.getElementById(`rule-form-${key}-color`).value = rule.color || 'blue';
    const cancelBtn = document.getElementById(`rule-form-${key}-cancel`);
    if (cancelBtn) cancelBtn.style.display = '';
    document.getElementById(`rules-${key}-admin`)?.scrollIntoView({ behavior:'smooth', block:'center' });
};

window.cancelEditRule = function(key) {
    const editEl = document.getElementById(`rule-form-${key}-editid`);
    if (editEl) editEl.value = '';
    ['num','title','body','punish'].forEach(f => { const el = document.getElementById(`rule-form-${key}-${f}`); if (el) el.value = ''; });
    const colorEl = document.getElementById(`rule-form-${key}-color`);
    if (colorEl) colorEl.value = 'blue';
    const cancelBtn = document.getElementById(`rule-form-${key}-cancel`);
    if (cancelBtn) cancelBtn.style.display = 'none';
};

window.deleteRule = async function(id) {
    if (!isAdmin(window.currentUser)) return notify('Нет доступа', false);
    if (!confirm('Удалить это правило?')) return;
    try {
        await callSiteApi('deleteRule', { id });
        notify('Правило удалено');
        localStorage.setItem('nrp_rules_seen', new Date(Date.now() + 5000).toISOString());
    } catch(e) { notify('Не удалось удалить: ' + (e.message||'неизвестная ошибка'), false); return; }
    window._rulesCache = null;
    const activeSection = document.querySelector('.rules-section:not([style*="display: none"])');
    const key = activeSection ? activeSection.id.replace('rules-','') : 'discord';
    await renderRuleSection(key, `rules-${key}-list`);
};

window.switchRules = function(section) {
    document.querySelectorAll('.rules-section').forEach(el => el.style.display = 'none');
    document.querySelectorAll('[data-rules]').forEach(b => b.classList.remove('active'));
    const el = document.getElementById('rules-' + section);
    if (el) el.style.display = 'block';
    document.querySelectorAll(`[data-rules="${section}"]`).forEach(b => b.classList.add('active'));
    renderRuleSection(section, 'rules-' + section + '-list');
};

// ─── UTILS ────────────────────────────────────

function escHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── INIT ─────────────────────────────────────

// ─── DISCORD STATS (участники / онлайн по публичному инвайту, без бота) ──
const DISCORD_INVITE_CODE = 'rp9btukQV5';
async function loadDiscordStats() {
    const membersEl = document.getElementById('stat-discord-members');
    const onlineEl  = document.getElementById('stat-discord-online');
    if (!membersEl && !onlineEl) return;
    try {
        const res = await fetch(`https://discord.com/api/v10/invites/${DISCORD_INVITE_CODE}?with_counts=true`);
        if (!res.ok) throw new Error('bad status ' + res.status);
        const data = await res.json();
        if (membersEl && typeof data.approximate_member_count === 'number') membersEl.textContent = data.approximate_member_count.toLocaleString('ru-RU');
        if (onlineEl && typeof data.approximate_presence_count === 'number') onlineEl.textContent = data.approximate_presence_count.toLocaleString('ru-RU');
    } catch (e) {
        console.warn('Discord stats error', e);
        if (membersEl) membersEl.textContent = '—';
        if (onlineEl) onlineEl.textContent = '—';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateAuthZone();
    renderProfile();
    loadCriminalCounters();
    loadTeamPublic();
    loadSiteSettings();
    loadDiscordStats();
    setInterval(loadDiscordStats, 60000);

    document.getElementById('login-password')?.addEventListener('keydown', e => { if(e.key==='Enter') handleLogin(); });
    document.getElementById('reg-password2')?.addEventListener('keydown',  e => { if(e.key==='Enter') handleRegister(); });

    if (location.hash) readHash();
});
window._updateCountdownInterval = null;
function startUpdateCountdown(targetIso) {
    if (window._updateCountdownInterval) { clearInterval(window._updateCountdownInterval); window._updateCountdownInterval = null; }
    const timerElement = document.getElementById("countdown-timer");
    if (!timerElement) return;
    // сбрасываем зелёный цвет «ОБНОВЛЕНИЕ ВЫШЛО!», который оставался после прошлого окончания таймера
    timerElement.style.color = "";
    timerElement.style.textShadow = "";
    const targetDate = new Date(targetIso || "2026-07-10T21:00:00+03:00").getTime();
    const pad = (n) => (n < 10 ? "0" + n : String(n));

    // возвращает true, когда таймер больше не нужен
    const tick = () => {
        if (isNaN(targetDate)) { timerElement.textContent = "—"; return true; }
        const distance = targetDate - Date.now();
        if (distance < 0) {
            timerElement.textContent = "ОБНОВЛЕНИЕ ВЫШЛО! 🔥";
            timerElement.style.color = "#4ade80";
            timerElement.style.textShadow = "0 0 12px rgba(74, 222, 128, 0.5)";
            return true;
        }
        const days = Math.floor(distance / 86400000);
        const hours = Math.floor((distance % 86400000) / 3600000);
        const minutes = Math.floor((distance % 3600000) / 60000);
        const seconds = Math.floor((distance % 60000) / 1000);
        timerElement.textContent = (days > 0 ? days + "д " : "") + pad(hours) + "ч " + pad(minutes) + "м " + pad(seconds) + "с";
        return false;
    };
    if (tick()) return;
    window._updateCountdownInterval = setInterval(() => {
        if (tick()) { clearInterval(window._updateCountdownInterval); window._updateCountdownInterval = null; }
    }, 1000);
}
