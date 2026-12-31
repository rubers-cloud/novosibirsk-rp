<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Novosibirsk RP | Официальный сайт</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
    <link href="style.css?v=20261216" rel="stylesheet">
    <style>
        :root{--cyan:#00f5ff;--blue:#0ea5e9;--dark:#030712;--card:#0d1117;--border:rgba(0,245,255,0.12);--text:#94a3b8}
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Rajdhani',sans-serif;background:var(--dark);color:#e2e8f0;min-height:100vh;overflow-x:hidden}
        body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(0,245,255,0.07) 0%,transparent 60%);pointer-events:none;z-index:0}
        body::after{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px);pointer-events:none;z-index:0}
        nav{position:sticky;top:0;z-index:100;background:rgba(3,7,18,0.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--border)}
        .nav-inner{max-width:1280px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:72px}
        .logo{display:flex;align-items:center;gap:10px;cursor:pointer}
        .logo-text{font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:3px;background:linear-gradient(90deg,var(--cyan),var(--blue));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
        .nav-links{display:flex;gap:2px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:999px;padding:5px}
        .nav-btn{position:relative;display:inline-flex;align-items:center;gap:7px;background:none;border:none;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:14px;font-weight:600;padding:10px 18px;border-radius:999px;cursor:pointer;transition:color 0.25s,background 0.25s,transform 0.15s;letter-spacing:0.5px;text-transform:uppercase}
        .nav-btn-ic{font-size:14px;filter:grayscale(1);opacity:0.7;transition:filter 0.25s,opacity 0.25s}
        .nav-btn:hover{color:#fff;background:rgba(255,255,255,0.06)}
        .nav-btn:active{transform:scale(0.96)}
        .nav-btn.active{color:#030712;background:linear-gradient(135deg,var(--cyan),var(--blue));box-shadow:0 4px 18px rgba(0,245,255,0.3);font-weight:700}
        .nav-btn.active .nav-btn-ic{filter:none;opacity:1}
        .btn-primary{background:linear-gradient(135deg,var(--cyan),var(--blue));color:#030712;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:14px;letter-spacing:1px;text-transform:uppercase;border:none;padding:10px 22px;border-radius:10px;cursor:pointer;transition:all 0.2s}
        .btn-primary:hover{opacity:0.85;transform:translateY(-1px);box-shadow:0 8px 25px rgba(0,245,255,0.25)}
        .tab{display:none;position:relative;z-index:1}
        .tab.active{display:block;animation:fadeUp 0.35s ease}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .container{max-width:1280px;margin:0 auto;padding:40px 24px}
        .hero{position:relative;border-radius:24px;border:1px solid var(--border);overflow:hidden;padding:80px 48px;text-align:center;margin-bottom:64px;background:radial-gradient(ellipse 60% 80% at 20% 0%,rgba(0,245,255,0.06),transparent 60%),radial-gradient(ellipse 60% 80% at 80% 100%,rgba(14,165,233,0.06),transparent 60%)}
        .hero::before{content:'';position:absolute;inset:-1px;border-radius:24px;padding:1px;background:linear-gradient(135deg,rgba(0,245,255,0.25),transparent 40%,transparent 60%,rgba(14,165,233,0.25));-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
        .hero-bg{position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,245,255,0.04) 0%,transparent 50%,rgba(14,165,233,0.04) 100%)}
        .hero-grid{position:absolute;inset:0;background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px);background-size:40px 40px;opacity:0.4;mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000 30%,transparent 90%)}
        .hero-tag{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:100px;border:1px solid rgba(0,245,255,0.25);background:rgba(0,245,255,0.05);color:var(--cyan);font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;margin-bottom:24px}
        .hero-tag::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);animation:pulseDot 1.6s infinite ease-in-out}
        @keyframes pulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.8)}}
        .hero h1{font-family:'Bebas Neue',sans-serif;font-size:clamp(48px,8vw,96px);letter-spacing:4px;line-height:1;color:#fff;margin-bottom:20px}
        .hero h1 span{background:linear-gradient(90deg,var(--cyan),var(--blue));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
        .hero p{color:var(--text);font-size:18px;max-width:560px;margin:0 auto 36px;line-height:1.6}
        .hero-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
        .btn-discord{display:inline-flex;align-items:center;gap:10px;background:#5865f2;color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:16px;letter-spacing:1px;text-transform:uppercase;padding:16px 32px;border-radius:14px;text-decoration:none;transition:all 0.2s;border:none;cursor:pointer}
        .btn-discord:hover{background:#4752c4;transform:translateY(-2px);box-shadow:0 12px 30px rgba(88,101,242,0.4)}
        .btn-why{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;font-family:'Rajdhani',sans-serif;font-weight:600;font-size:15px;letter-spacing:1px;text-transform:uppercase;padding:16px 28px;border-radius:14px;cursor:pointer;transition:all 0.2s}
        .btn-why:hover{background:rgba(255,255,255,0.1);transform:translateY(-2px)}
        .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:64px}
        .stat-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px;text-align:center;position:relative;overflow:hidden;transition:transform 0.25s,border-color 0.25s}
        .stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--cyan),var(--blue));transform:scaleX(0);transition:transform 0.3s;transform-origin:left}
        .stat-card:hover{transform:translateY(-3px);border-color:rgba(0,245,255,0.25)}
        .stat-card:hover::before{transform:scaleX(1)}
        .stat-num{font-family:'Bebas Neue',sans-serif;font-size:48px;color:var(--cyan);line-height:1}
        .stat-label{color:var(--text);font-size:13px;letter-spacing:2px;text-transform:uppercase;margin-top:4px}
        .section-title{font-family:'Bebas Neue',sans-serif;font-size:36px;letter-spacing:3px;color:#fff;display:flex;align-items:center;gap:12px}
        .section-title::before{content:'';width:5px;height:28px;border-radius:3px;background:linear-gradient(180deg,var(--cyan),var(--blue))}
        .section-sub{color:var(--text);font-size:15px;margin-top:4px;margin-left:17px}
        .factions-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
        .faction-card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:22px;transition:all 0.3s;position:relative;overflow:hidden;cursor:pointer}
        .faction-card::before{content:'';position:absolute;inset:0;opacity:0;transition:opacity 0.3s;background:linear-gradient(135deg,rgba(0,245,255,0.05),transparent)}
        .faction-card:hover{border-color:rgba(0,245,255,0.35);transform:translateY(-5px);box-shadow:0 20px 40px rgba(0,0,0,0.5)}
        .faction-card:hover::before{opacity:1}
        .faction-icon{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px;border:1px solid var(--border)}
        .faction-name{font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff;margin-bottom:6px}
        .faction-desc{color:var(--text);font-size:13px;line-height:1.6}
        .faction-tag{display:inline-block;margin-top:12px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--cyan);border:1px solid rgba(0,245,255,0.2);padding:3px 10px;border-radius:4px;letter-spacing:1px}
        .faction-tag.criminal{color:#f87171;border-color:rgba(248,113,113,0.2)}
        .faction-tag.mafia{color:#c084fc;border-color:rgba(192,132,252,0.2)}
        .faction-arrow{position:absolute;bottom:16px;right:16px;color:rgba(0,245,255,0.3);font-size:18px;transition:all 0.2s}
        .faction-card:hover .faction-arrow{color:var(--cyan);transform:translateX(3px)}
        .faction-category{margin-bottom:40px}
        .portal-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px}
        .portal-card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:28px 20px;cursor:pointer;transition:all 0.25s;position:relative;overflow:hidden;text-align:center}
        .portal-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--cyan),var(--blue));transform:scaleX(0);transition:transform 0.3s}
        .portal-card:hover{border-color:rgba(0,245,255,0.3);transform:translateY(-4px);box-shadow:0 20px 40px rgba(0,0,0,0.5)}
        .portal-card:hover::after{transform:scaleX(1)}
        .portal-icon{font-size:40px;margin-bottom:16px;display:block}
        .portal-title{font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:6px}
        .portal-desc{color:var(--text);font-size:12px;line-height:1.5}
        .faction-portal-header{display:flex;align-items:center;gap:16px;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px 24px;margin-bottom:20px}
        .faction-portal-name{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:3px;color:#fff}
        .faction-portal-sub{color:var(--text);font-size:13px}
        .faction-portal-back{margin-left:auto;background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--text);font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:600;padding:8px 16px;border-radius:10px;cursor:pointer;transition:all 0.2s}
        .faction-portal-back:hover{color:#fff;background:rgba(255,255,255,0.1)}
        .opg-counter{display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap}
        .opg-counter-item{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 18px;text-align:center;flex:1;min-width:120px}
        .opg-counter-num{font-family:'Bebas Neue',sans-serif;font-size:32px;color:var(--cyan);line-height:1}
        .opg-counter-num.red{color:#f87171}
        .opg-counter-label{color:var(--text);font-size:11px;letter-spacing:1px;text-transform:uppercase;margin-top:4px}
        .modal-overlay{position:fixed;inset:0;z-index:100001;background:rgba(3,7,18,0.92);backdrop-filter:blur(12px);display:none;align-items:center;justify-content:center;padding:20px}
        .modal-overlay.open{display:flex;animation:fadeIn 0.2s ease}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        .fullscreen-cs{position:fixed;inset:0;z-index:600;background:radial-gradient(ellipse 80% 60% at 50% 30%,rgba(0,245,255,0.08) 0%,var(--dark) 70%);display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px}
        .fullscreen-cs.open{display:flex;animation:fadeIn 0.25s ease}
        .fullscreen-cs-icon{font-size:88px;margin-bottom:24px}
        .fullscreen-cs-title{font-family:'Bebas Neue',sans-serif;font-size:56px;letter-spacing:5px;color:#fff;margin-bottom:14px}
        .fullscreen-cs-desc{color:var(--text);font-size:17px;max-width:520px;line-height:1.7;margin-bottom:32px}
        .fullscreen-cs-close{background:rgba(255,255,255,0.05);border:1px solid var(--border);color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:14px;letter-spacing:1px;text-transform:uppercase;padding:14px 32px;border-radius:14px;cursor:pointer;transition:all 0.2s}
        .fullscreen-cs-close:hover{background:rgba(255,255,255,0.1)}
        .fullscreen-cs-x{position:absolute;top:24px;right:24px;width:44px;height:44px;padding:0;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:16px}
        .portal-card.highlight{border-color:rgba(56,189,248,0.4);box-shadow:0 0 0 1px rgba(56,189,248,0.15) inset}
        .portal-badge-new{position:absolute;top:12px;right:12px;background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.35);font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;padding:3px 8px;border-radius:6px}
        .requests-toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:18px}
        .requests-toolbar .form-input{margin-bottom:0}
        .requests-count-pill{background:rgba(0,245,255,0.08);border:1px solid var(--border);color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:12px;padding:11px 16px;border-radius:12px;white-space:nowrap}
        .request-card{transition:border-color 0.2s,box-shadow 0.2s}
        .request-card:hover{border-color:rgba(0,245,255,0.25);box-shadow:0 10px 24px rgba(0,0,0,0.35)}
        .request-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .request-time{color:#334155;font-family:'JetBrains Mono',monospace;font-size:11px;white-space:nowrap}
        @media(max-width:768px){
            .fullscreen-cs-title{font-size:32px;letter-spacing:3px}
            .fullscreen-cs-icon{font-size:56px;margin-bottom:16px}
            .fullscreen-cs-desc{font-size:15px}
        }
        .modal-box{background:#0d1117;border:1px solid var(--border);border-radius:24px;width:100%;max-width:520px;position:relative;max-height:90vh;overflow-y:auto;scrollbar-width:thin}
        .modal-header{padding:28px 28px 0;border-bottom:1px solid var(--border)}
        .modal-title{font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:3px;color:#fff;margin-bottom:4px}
        .modal-sub{color:var(--text);font-size:13px;margin-bottom:20px}
        .modal-close{position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--text);width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;transition:all 0.2s}
        .modal-close:hover{color:#fff;background:rgba(255,255,255,0.1)}
        .modal-body{padding:24px 28px 28px}
        .form-group{margin-bottom:14px}
        .form-label{display:block;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--text);margin-bottom:7px}
        .form-input{width:100%;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:12px;padding:12px 16px;color:#fff;font-family:'Rajdhani',sans-serif;font-size:15px;outline:none;transition:border-color 0.2s}
        .form-input:focus{border-color:rgba(0,245,255,0.4);background:rgba(0,245,255,0.03)}
        .form-input::placeholder{color:#334155}
        select.form-input option{background:#0d1117}
        textarea.form-input{resize:vertical;min-height:90px}
        .form-submit{width:100%;background:linear-gradient(135deg,var(--cyan),var(--blue));color:#030712;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:15px;letter-spacing:2px;text-transform:uppercase;border:none;padding:14px;border-radius:12px;cursor:pointer;margin-top:6px;transition:all 0.2s}
        .form-submit:hover{opacity:0.85;transform:translateY(-1px);box-shadow:0 8px 25px rgba(0,245,255,0.3)}
        .auth-tabs{display:flex;border-bottom:1px solid var(--border)}
        .auth-tab{flex:1;padding:14px;background:none;border:none;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:600;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:all 0.2s;border-bottom:2px solid transparent;margin-bottom:-1px}
        .auth-tab.active{color:var(--cyan);border-bottom-color:var(--cyan)}
        .badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:100px;font-size:11px;font-weight:600;letter-spacing:1px}
        .badge-pending{background:rgba(251,191,36,0.1);color:#fbbf24;border:1px solid rgba(251,191,36,0.2)}
        .badge-approved{background:rgba(34,197,94,0.1);color:#22c55e;border:1px solid rgba(34,197,94,0.2)}
        .badge-rejected{background:rgba(239,68,68,0.1);color:#f87171;border:1px solid rgba(239,68,68,0.2)}
        .doc-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:10px;transition:border-color 0.2s,box-shadow 0.2s}
        .doc-card:hover{border-color:rgba(0,245,255,0.25);box-shadow:0 10px 26px rgba(0,0,0,0.35)}
        .doc-icon{width:46px;height:46px;border-radius:13px;background:rgba(0,245,255,0.08);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:21px;flex-shrink:0}
        .salary-table{width:100%;border-collapse:collapse}
        .salary-table th{padding:12px 16px;text-align:left;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--text);border-bottom:1px solid var(--border)}
        .salary-table td{padding:13px 16px;border-bottom:1px solid rgba(255,255,255,0.03);font-size:15px}
        .salary-table tr:hover td{background:rgba(255,255,255,0.02)}
        .salary-amount{font-family:'JetBrains Mono',monospace;color:#22c55e;font-weight:700}
        .rank-section{margin-bottom:32px}
        .rank-section-title{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:var(--cyan);margin-bottom:14px;padding-bottom:8px;border-bottom:1px solid var(--border)}
        .rank-item{display:flex;align-items:center;justify-content:space-between;padding:11px 16px;border-radius:10px;margin-bottom:5px;background:rgba(255,255,255,0.02);border:1px solid var(--border)}
        .rank-name{font-size:14px;font-weight:600;color:#fff}
        .rank-xp{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--cyan)}
        .admin-requests{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(360px,1fr))}
        .notify-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#f87171;margin-left:6px;vertical-align:middle;animation:dotPulse 1.6s infinite}
        @keyframes dotPulse{0%{box-shadow:0 0 0 0 rgba(248,113,113,0.55)}70%{box-shadow:0 0 0 8px rgba(248,113,113,0)}100%{box-shadow:0 0 0 0 rgba(248,113,113,0)}}
        .owner-panel-banner{background:linear-gradient(135deg,rgba(56,189,248,0.14),rgba(0,245,255,0.03));border:1px solid rgba(56,189,248,0.3);border-radius:16px;padding:16px 20px;margin-bottom:18px;animation:ownerGlow 2.4s ease-in-out infinite}
        @keyframes ownerGlow{0%,100%{box-shadow:0 0 0 rgba(56,189,248,0)}50%{box-shadow:0 0 26px rgba(56,189,248,0.22)}}
        .owner-toggle{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:10px;padding:9px 12px;font-size:13px;color:var(--text);cursor:pointer;transition:all 0.2s}
        .owner-toggle:hover{border-color:rgba(0,245,255,0.25)}
        .owner-toggle input{accent-color:var(--cyan);width:16px;height:16px;flex-shrink:0}
        .request-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px}
        .request-type{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--cyan);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px}
        .request-player{font-size:18px;font-weight:700;color:#fff;margin-bottom:6px}
        .request-data{color:var(--text);font-size:14px;line-height:1.7}
        .request-actions{display:flex;gap:10px;margin-top:14px}
        .btn-approve{flex:1;background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);color:#22c55e;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:1px;text-transform:uppercase;padding:10px;border-radius:10px;cursor:pointer;transition:all 0.2s}
        .btn-approve:hover{background:rgba(34,197,94,0.2)}
        .btn-reject{flex:1;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:1px;text-transform:uppercase;padding:10px;border-radius:10px;cursor:pointer;transition:all 0.2s}
        .btn-reject:hover{background:rgba(239,68,68,0.2)}
        .profile-card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:24px;margin-bottom:18px}
        .profile-row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid var(--border)}
        .profile-row:last-child{border-bottom:none}
        .profile-label{color:var(--text);font-size:12px;letter-spacing:1px;text-transform:uppercase}
        .profile-value{color:#fff;font-weight:600;font-size:15px}
        .profile-avatar-big{width:80px;height:80px;border-radius:20px;background:rgba(0,245,255,0.1);border:2px solid rgba(0,245,255,0.3);display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:38px;color:var(--cyan);cursor:pointer;transition:all 0.2s;overflow:hidden;position:relative}
        .profile-avatar-big:hover{border-color:var(--cyan);box-shadow:0 0 20px rgba(0,245,255,0.2)}
        .profile-avatar-big img{width:100%;height:100%;object-fit:cover;border-radius:18px}
        .profile-stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px}
        .profile-stat{background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:14px;padding:16px;text-align:center}
        .profile-stat-num{font-family:'Bebas Neue',sans-serif;font-size:28px;color:var(--cyan);line-height:1}
        .profile-stat-label{color:var(--text);font-size:11px;letter-spacing:1px;text-transform:uppercase;margin-top:4px}
        .profile-action-btn{background:rgba(255,255,255,0.03);border:1px solid var(--border);color:var(--text);font-family:'Rajdhani',sans-serif;font-weight:600;font-size:14px;padding:12px 18px;border-radius:12px;cursor:pointer;transition:all 0.2s;width:100%;text-align:left;display:flex;align-items:center;gap:12px;margin-bottom:8px}
        .profile-action-btn:hover{color:#fff;background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.15)}
        .profile-action-btn span{font-size:18px}
        .why-item{display:flex;gap:16px;margin-bottom:20px;align-items:flex-start}
        .why-num{font-family:'Bebas Neue',sans-serif;font-size:36px;color:var(--cyan);line-height:1;flex-shrink:0;width:32px}
        .why-text{color:var(--text);font-size:15px;line-height:1.6;padding-top:6px}
        .why-text strong{color:#fff}
        .portal-nav{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px}
        .portal-nav-btn{background:rgba(255,255,255,0.03);border:1px solid var(--border);color:var(--text);font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:9px 18px;border-radius:11px;cursor:pointer;transition:all 0.2s cubic-bezier(0.4,0,0.2,1)}
        .portal-nav-btn:hover{background:rgba(0,245,255,0.06);border-color:rgba(0,245,255,0.2);color:#fff;transform:translateY(-1px)}
        .portal-nav-btn.active{background:rgba(0,245,255,0.12);border-color:rgba(0,245,255,0.35);color:var(--cyan);box-shadow:0 4px 16px rgba(0,245,255,0.12)}
        .sep{height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);margin:32px 0}
        /* ── Редизайн карточек правил ── */
        .rule-search{width:100%;padding:12px 16px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border);color:#fff;font-family:'Rajdhani',sans-serif;font-size:14px;margin-bottom:18px}
        .rule-search:focus{outline:none;border-color:rgba(0,245,255,0.35)}
        .rule-card{position:relative;background:rgba(255,255,255,0.025);border:1px solid var(--border);border-left:3px solid var(--rule-c,#38bdf8);border-radius:12px;padding:16px 18px 16px 20px;margin-bottom:10px;transition:transform 0.18s ease,border-color 0.18s ease;}
        .rule-card:hover{transform:translateX(2px);border-color:var(--rule-c,#38bdf8)}
        .rule-card-title{font-size:15px;font-weight:700;color:#fff;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
        .rule-card-num{font-family:'JetBrains Mono',monospace;font-size:11px;padding:2px 8px;border-radius:6px;background:var(--rule-c-bg,rgba(56,189,248,0.15));color:var(--rule-c,#38bdf8)}
        .rule-card-body{color:var(--text);font-size:14px;line-height:1.7;white-space:pre-line;margin-top:6px}
        .rule-card-punish{margin-top:10px;display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--rule-c,#38bdf8);background:var(--rule-c-bg,rgba(56,189,248,0.12));padding:4px 12px;border-radius:20px}
        .rule-card-admin-btns{position:absolute;top:12px;right:14px;display:flex;gap:6px;opacity:0;transition:opacity 0.15s}
        .rule-card:hover .rule-card-admin-btns{opacity:1}
        .rule-card-admin-btns button{background:rgba(255,255,255,0.06);border:1px solid var(--border);color:var(--text);width:26px;height:26px;border-radius:7px;cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center}
        .rule-card-admin-btns button:hover{color:#fff;border-color:rgba(0,245,255,0.3)}
        .rule-admin-panel{background:rgba(0,245,255,0.04);border:1px dashed rgba(0,245,255,0.25);border-radius:14px;padding:16px;margin-bottom:22px}
        .rule-admin-panel .form-group{margin-bottom:10px}
        .rule-empty{text-align:center;padding:30px;color:var(--text);opacity:0.6;font-size:14px}
        .empty{text-align:center;padding:60px 20px;color:var(--text)}
        .empty-icon{font-size:48px;margin-bottom:16px;opacity:0.5}
        .loading-text{text-align:center;padding:40px;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:13px}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:var(--dark)}
        ::-webkit-scrollbar-thumb{background:rgba(0,245,255,0.2);border-radius:3px}
        .mobile-menu-btn{display:none;background:none;border:1px solid var(--border);color:var(--text);width:38px;height:38px;border-radius:10px;align-items:center;justify-content:center;cursor:pointer;font-size:18px;flex-shrink:0}
        @media(max-width:768px){
            .stats{grid-template-columns:repeat(2,1fr);gap:10px}
            .stat-card{padding:16px 10px}
            .stat-num{font-size:32px}
            .hero{padding:36px 16px;margin-bottom:32px;border-radius:16px}
            .hero p{font-size:15px}
            .hero-btns{flex-direction:column;align-items:center;gap:10px}
            .btn-discord,.btn-why{width:100%;max-width:300px;justify-content:center;padding:14px 20px;font-size:14px}
            .nav-links{display:none}
            .container{padding:20px 14px}
            .portal-grid{grid-template-columns:repeat(2,1fr);gap:10px}
            .factions-grid{grid-template-columns:1fr 1fr;gap:10px}
            .faction-card{padding:16px}
            .modal-box{border-radius:16px;max-height:95vh}
            .modal-body{padding:16px 18px 20px}
            .modal-header{padding:18px 18px 0}
            .portal-nav{gap:6px}
            .portal-nav-btn{font-size:11px;padding:7px 10px}
            .request-actions{flex-direction:column}
            .doc-card{flex-direction:column;align-items:flex-start;gap:10px}
            .profile-card{padding:16px}
            .mobile-menu-btn{display:flex !important}
            .mobile-nav{display:none;position:fixed;inset:0;top:72px;background:rgba(3,7,18,0.98);backdrop-filter:blur(20px);z-index:99;flex-direction:column;padding:20px;gap:8px;border-top:1px solid var(--border)}
            .mobile-nav.open{display:flex}
            .mobile-nav-btn{background:none;border:none;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:18px;font-weight:600;padding:14px 16px;border-radius:10px;cursor:pointer;text-align:left;letter-spacing:1px;text-transform:uppercase;transition:all 0.2s;width:100%}
            .mobile-nav-btn:hover,.mobile-nav-btn.active{color:var(--cyan);background:rgba(0,245,255,0.08)}
        }
        @media(min-width:769px){.mobile-menu-btn{display:none !important}.mobile-nav{display:none !important}}
    </style>
<style>
/* ============================================================================
   NOVOSIBIRSK RP — РЕДИЗАЙН v1 (слой поверх старых стилей, логику не трогает)
   Подключается ПОСЛЕ style.css. Цвета берутся из --cyan / --blue, поэтому
   выбор цвета темы в профиле продолжает работать.
   ============================================================================ */
:root{
  --rd-radius:18px;
  --rd-glass:linear-gradient(160deg,rgba(255,255,255,.045),rgba(255,255,255,.012));
  --rd-ease:cubic-bezier(.22,.8,.24,1);
}
html{scroll-behavior:smooth}
::selection{background:color-mix(in srgb,var(--cyan) 35%,transparent);color:#fff}
*{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--cyan) 40%,#111) transparent}

/* ── Живой фон: медленные цветные «шары» вместо полосок ── */
body::after{
  background:
    radial-gradient(40vmax 40vmax at 12% 18%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 70%),
    radial-gradient(36vmax 36vmax at 88% 12%,color-mix(in srgb,var(--blue) 12%,transparent),transparent 70%),
    radial-gradient(44vmax 44vmax at 70% 92%,rgba(168,85,247,.10),transparent 70%) !important;
  background-size:140% 140%;
  animation:rdAurora 26s ease-in-out infinite alternate;
}
@keyframes rdAurora{
  0%{background-position:0% 0%}
  100%{background-position:100% 60%}
}

/* ── Вход на сайт (первая загрузка) ── */
html.rd-js nav{animation:rdNavIn .7s var(--rd-ease) both}
html.rd-js .tab.active{animation:rdTabIn .55s var(--rd-ease) both}
@keyframes rdNavIn{from{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:none}}
@keyframes rdTabIn{from{opacity:0;transform:translateY(18px) scale(.985);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}

/* ── Появление блоков (класс ставит redesign.js) ── */
html.rd-js .rd-reveal{opacity:0;transform:translateY(16px);transition:opacity .55s var(--rd-ease),transform .55s var(--rd-ease);transition-delay:var(--rd-delay,0s)}
html.rd-js .rd-reveal.rd-in{opacity:1;transform:none}

/* ── Навигация ── */
nav{background:rgba(3,7,18,.72)!important;backdrop-filter:blur(22px) saturate(160%)!important;box-shadow:0 8px 30px -12px rgba(0,0,0,.6)}
.nav-btn{transition:color .25s,background .25s,transform .25s var(--rd-ease),box-shadow .25s!important}
.nav-btn:hover{transform:translateY(-1px)}
.nav-btn.active{box-shadow:0 6px 22px -6px color-mix(in srgb,var(--cyan) 55%,transparent)}

/* ── Карточки и блоки: стекло, мягкая рамка, свечение при наведении ── */
.hero,.faction-card,.profile-card,[class*="card"]:not(.modal-box):not([class*="card-"]){
  background:var(--rd-glass),var(--card);
  border:1px solid rgba(255,255,255,.07);
  border-radius:var(--rd-radius);
  box-shadow:0 18px 40px -22px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.05);
  transition:transform .35s var(--rd-ease),border-color .3s,box-shadow .35s;
}
.faction-card:hover,.profile-card:hover,[class*="card"]:not(.modal-box):not([class*="card-"]):hover{
  transform:translateY(-4px);
  border-color:color-mix(in srgb,var(--cyan) 45%,transparent);
  box-shadow:0 22px 50px -20px color-mix(in srgb,var(--cyan) 35%,#000),inset 0 1px 0 rgba(255,255,255,.08);
}
.hero{border-radius:28px}
.hero h1{text-shadow:0 0 60px color-mix(in srgb,var(--cyan) 30%,transparent)}

/* ── Кнопки ── */
.btn-primary{position:relative;overflow:hidden;border-radius:12px;transition:transform .25s var(--rd-ease),box-shadow .25s,filter .25s}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 12px 28px -8px color-mix(in srgb,var(--cyan) 60%,transparent);filter:brightness(1.08)}
.btn-primary:active{transform:translateY(0) scale(.98)}
.btn-primary::after{content:'';position:absolute;top:0;left:-120%;width:60%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);transition:left .6s}
.btn-primary:hover::after{left:140%}

/* ── Поля ввода ── */
.form-input,input[type=text],input[type=password],textarea,select{transition:border-color .25s,box-shadow .25s,background .25s}
.form-input:focus,input:focus,textarea:focus,select:focus{outline:none;border-color:var(--cyan)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--cyan) 20%,transparent)}

/* ── Окна ── */
.modal-overlay{animation:rdFade .25s ease both}
.modal-box{border-radius:24px;box-shadow:0 40px 90px -30px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.06);animation:rdPop .4s var(--rd-ease) both}
@keyframes rdFade{from{opacity:0}to{opacity:1}}
@keyframes rdPop{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}

/* ── Уважение к настройке «уменьшить анимацию» ── */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  html.rd-js .rd-reveal{opacity:1;transform:none}
}

/* ===== РЕДИЗАЙН: ГЛАВНАЯ ===== */
#tab-main .hero{padding:104px 48px 96px;border-radius:30px}
#tab-main .hero h1{font-size:clamp(54px,9vw,112px)}
#tab-main .hero h1 span{background-size:220% 100%;animation:rdShine 7s linear infinite}
@keyframes rdShine{to{background-position:-220% 0}}
#tab-main .hero-bg::before,#tab-main .hero-bg::after{content:'';position:absolute;border-radius:50%;filter:blur(60px);opacity:.5;animation:rdFloat 12s ease-in-out infinite alternate}
#tab-main .hero-bg::before{width:340px;height:340px;left:-80px;top:-80px;background:color-mix(in srgb,var(--cyan) 30%,transparent)}
#tab-main .hero-bg::after{width:300px;height:300px;right:-60px;bottom:-90px;background:rgba(168,85,247,.28);animation-delay:-5s}
@keyframes rdFloat{to{transform:translate(50px,36px) scale(1.15)}}
#rd-quick-start{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:-28px 0 32px;position:relative;z-index:2}
.rd-qs{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:18px;cursor:pointer;text-align:left;font-family:'Rajdhani',sans-serif;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.015)),var(--card);border:1px solid rgba(255,255,255,.09);backdrop-filter:blur(14px);box-shadow:0 20px 40px -24px #000;transition:all .3s var(--rd-ease)}
.rd-qs:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--cyan) 55%,transparent)}
.rd-qs i{font-style:normal;font-size:26px;width:50px;height:50px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:color-mix(in srgb,var(--cyan) 14%,transparent)}
.rd-qs b{display:block;font-size:16px}
.rd-qs small{color:var(--text);font-size:12px}
#tab-main .stats{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}
#tab-main .stat-num{font-family:'Bebas Neue',sans-serif;font-size:46px!important;background:linear-gradient(135deg,var(--cyan),var(--blue));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
#tab-main .faction-category .section-title{display:flex;align-items:center;gap:12px}
#tab-main .faction-category .section-title::before{content:'';width:5px;height:30px;border-radius:4px;background:linear-gradient(180deg,var(--cyan),var(--blue))}
/* ===== ГЛАВНАЯ: шаги, новости, вопросы; ПОРТАЛ: категории ===== */
.rd-block{margin:0 0 36px}
.rd-h{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:3px;color:#fff;margin-bottom:14px;display:flex;align-items:center;gap:12px}
.rd-h::before{content:'';width:5px;height:28px;border-radius:4px;background:linear-gradient(180deg,var(--cyan),var(--blue))}
.rd-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.rd-step{position:relative;padding:20px;border-radius:18px;background:var(--rd-glass),var(--card);border:1px solid rgba(255,255,255,.07)}
.rd-step em{font-style:normal;font-family:'Bebas Neue',sans-serif;font-size:46px;line-height:1;color:color-mix(in srgb,var(--cyan) 70%,transparent)}
.rd-step b{display:block;font-size:17px;color:#fff;margin:6px 0 4px}
.rd-step span{color:var(--text);font-size:13px;line-height:1.45}
.rd-news{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.rd-nw{padding:18px;border-radius:18px;background:var(--rd-glass),var(--card);border:1px solid rgba(255,255,255,.07)}
.rd-nw .tg{display:inline-block;font-size:11px;font-weight:700;letter-spacing:1px;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--cyan) 14%,transparent);color:var(--cyan);margin-bottom:8px}
.rd-nw b{display:block;color:#fff;font-size:17px;margin-bottom:6px}
.rd-nw p{color:var(--text);font-size:13px;line-height:1.5}
.rd-nw small{display:block;margin-top:10px;color:#64748b;font-size:11px}
.rd-faq details{border-radius:14px;margin-bottom:8px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .25s}
.rd-faq details[open]{border-color:color-mix(in srgb,var(--cyan) 40%,transparent)}
.rd-faq summary{cursor:pointer;padding:14px 18px;font-weight:700;color:#fff;list-style:none}
.rd-faq summary::after{content:'+';float:right;color:var(--cyan)}
.rd-faq details[open] summary::after{content:'–'}
.rd-faq details p{padding:0 18px 16px;color:var(--text);font-size:14px;line-height:1.55}
#rd-pcats{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.rd-hide-cat{display:none!important}

/* ===== ПОЛНЫЙ РЕДИЗАЙН: ГЛАВНАЯ v2 ===== */
#tab-main .hero{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:36px;align-items:center;text-align:left;padding:72px 56px}
#tab-main .hero-bg,#tab-main .hero-grid{position:absolute!important;inset:0}
#tab-main .hero p{margin-left:0;max-width:560px}
#tab-main .hero-btns{justify-content:flex-start}
#tab-main .stats{display:none!important}
#rd-live{position:relative;z-index:2;padding:22px;border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.015)),rgba(8,12,24,.7);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(18px);box-shadow:0 30px 60px -30px #000}
#rd-live .lv-h{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:2px;color:var(--text);text-transform:uppercase;margin-bottom:16px}
#rd-live .lv-h i{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 10px #22c55e;animation:serverLiveDotPulse 1.4s ease-in-out infinite}
#rd-live .lv-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#rd-live .lv-t{padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}
#rd-live .lv-t:first-child{grid-column:1/-1}
#rd-live .lv-n{font-family:'Bebas Neue',sans-serif;font-size:40px;line-height:1;background:linear-gradient(135deg,var(--cyan),var(--blue));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
#rd-live .lv-l{font-size:12px;letter-spacing:1px;color:var(--text);margin-top:4px}
#rd-live .lv-b{display:block;margin-top:12px;text-align:center;padding:12px;border-radius:14px;font-weight:700;letter-spacing:1px;color:#030712;background:linear-gradient(135deg,var(--cyan),var(--blue));text-decoration:none;transition:transform .25s var(--rd-ease)}
#rd-live .lv-b:hover{transform:translateY(-2px)}
#rd-quick-start{margin:18px 0 34px}
#rd-fdir{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 20px;padding:12px;border-radius:18px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}
#rd-fdir input{flex:1;min-width:200px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);color:#fff;font-family:'Rajdhani',sans-serif;font-size:15px}
.factions-grid{grid-template-columns:repeat(auto-fill,minmax(270px,1fr))!important}
.faction-card{overflow:hidden}
.faction-card::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,var(--cyan),var(--blue));opacity:0;transition:opacity .3s}
.faction-card:hover::before{opacity:1}
@media (max-width:900px){#tab-main .hero{grid-template-columns:1fr;padding:44px 22px;gap:24px}}

/* ===== НОВОСТИ ===== */
#news-composer{margin-bottom:20px}
#news-composer .nc-grid{display:grid;grid-template-columns:1fr 200px;gap:10px;margin-bottom:10px}
#news-composer label{display:block;font-size:11px;font-weight:700;letter-spacing:1.5px;color:var(--text);text-transform:uppercase;margin:0 0 5px}
#news-composer input,#news-composer select,#news-composer textarea{width:100%;padding:11px 13px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);color:#fff;font-family:'Rajdhani',sans-serif;font-size:15px}
#news-composer textarea{min-height:130px;resize:vertical;margin-bottom:10px}
#news-composer .nc-row{margin-bottom:10px}
#news-composer .nc-badge{display:inline-block;font-size:12px;font-weight:700;letter-spacing:1px;padding:4px 12px;border-radius:99px;background:color-mix(in srgb,var(--cyan) 14%,transparent);color:var(--cyan);margin-bottom:12px}
.nw-card{border-radius:22px;overflow:hidden;margin-bottom:16px;background:var(--rd-glass),var(--card);border:1px solid rgba(255,255,255,.08)}
.nw-card img{display:block;width:100%;max-height:300px;object-fit:cover}
.nw-body{padding:20px 22px}
.nw-card .tg{display:inline-block;font-size:11px;font-weight:700;letter-spacing:1px;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--cyan) 14%,transparent);color:var(--cyan);margin-bottom:10px}
.nw-card h3{font-size:24px;color:#fff;margin-bottom:8px;font-family:'Rajdhani',sans-serif}
.nw-card .tx{color:#cbd5e1;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.nw-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;color:#64748b;font-size:12px}
.nw-del{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);color:#f87171;border-radius:10px;padding:6px 12px;cursor:pointer;font-family:'Rajdhani',sans-serif;font-weight:700}
@media (max-width:640px){#news-composer .nc-grid{grid-template-columns:1fr}}

/* ===== ИСПРАВЛЕНИЯ ===== */
/* Правила: меню разделов — обычная горизонтальная панель, без закрепления поверх формы */
#tab-rules .portal-nav{position:static!important;flex-wrap:wrap;overflow:visible;backdrop-filter:none;z-index:auto;margin-bottom:24px}
#tab-rules .portal-nav-btn{flex:0 0 auto;width:auto}
/* Выпадающие списки: тёмные, текст читается */
select{color-scheme:dark}
select option,select optgroup{background:#0f172a;color:#fff}

/* ===== ЧАТЫ ===== */
.chat-app{display:grid;grid-template-columns:330px minmax(0,1fr);height:74vh;min-height:480px;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:var(--card)}
.chat-side{display:flex;flex-direction:column;border-right:1px solid rgba(255,255,255,.07);min-height:0}
.cs-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;font-size:17px;color:#fff}
.cs-head button,.cr-head button{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:#fff;border-radius:10px;width:34px;height:34px;cursor:pointer;margin-left:6px;font-size:15px}
.cs-head button:hover,.cr-head button:hover{border-color:var(--cyan)}
#chat-newbox{padding:0 12px 12px;border-bottom:1px solid rgba(255,255,255,.07)}
#chat-newbox input{width:100%;margin-bottom:6px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);color:#fff;font-family:'Rajdhani',sans-serif;font-size:14px}
.cn-r{padding:8px 10px;border-radius:9px;cursor:pointer;color:#fff;font-size:14px}
.cn-r:hover{background:color-mix(in srgb,var(--cyan) 12%,transparent)}
.cn-r small{color:var(--text);margin-left:6px}
#cn-picked{display:flex;flex-wrap:wrap;gap:5px}
.cn-chip{padding:3px 9px;border-radius:99px;font-size:12px;background:color-mix(in srgb,var(--cyan) 18%,transparent);color:var(--cyan);cursor:pointer}
#chat-list{overflow-y:auto;flex:1}
.ci{display:flex;gap:11px;padding:11px 14px;cursor:pointer;transition:background .2s;border-left:3px solid transparent}
.ci:hover{background:rgba(255,255,255,.04)}
.ci.on{background:color-mix(in srgb,var(--cyan) 10%,transparent);border-left-color:var(--cyan)}
.ci-av{flex:0 0 44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;color:#030712;background:linear-gradient(135deg,var(--cyan),var(--blue))}
.ci-b{flex:1;min-width:0}
.ci-t{display:flex;justify-content:space-between;gap:8px;color:#fff;font-weight:700;font-size:15px}
.ci-t span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ci-t small{color:#64748b;font-weight:400;font-size:11px;flex:0 0 auto}
.ci-l{display:flex;justify-content:space-between;gap:8px;color:var(--text);font-size:13px}
.ci-l span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ci-u{flex:0 0 auto;min-width:20px;height:20px;padding:0 6px;border-radius:99px;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;color:#030712;background:var(--cyan)}
.chat-main{display:flex;flex-direction:column;min-height:0;min-width:0}
#chat-empty{margin:auto;text-align:center;color:#64748b;font-size:15px;line-height:2}
#chat-room{display:flex;flex-direction:column;height:100%;min-height:0}
.cr-head{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.07)}
.cr-t{flex:1;min-width:0;color:#fff}
.cr-t small{display:block;color:var(--text);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#cr-back{display:none}
#chat-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:6px}
.cm{max-width:72%;padding:8px 12px;border-radius:16px;background:rgba(255,255,255,.07);color:#e5e7eb;font-size:15px;line-height:1.45;white-space:pre-wrap;word-break:break-word;align-self:flex-start;border-bottom-left-radius:5px}
.cm.mine{align-self:flex-end;background:linear-gradient(135deg,color-mix(in srgb,var(--cyan) 70%,#000),color-mix(in srgb,var(--blue) 70%,#000));color:#fff;border-bottom-left-radius:16px;border-bottom-right-radius:5px}
.cm b{display:block;font-size:12px;color:var(--cyan);margin-bottom:2px}
.cm i{display:block;font-style:normal;font-size:10px;opacity:.55;text-align:right;margin-top:2px}
.cr-input{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.07)}
.cr-input textarea{flex:1;resize:none;max-height:120px;padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff;font-family:'Rajdhani',sans-serif;font-size:15px}
.cr-input .btn-primary{padding:0 18px;font-size:18px}
@media (max-width:760px){
  .chat-app{grid-template-columns:1fr;height:78vh}
  .chat-app .chat-main{display:none}
  .chat-app.in-room .chat-side{display:none}
  .chat-app.in-room .chat-main{display:flex}
  #cr-back{display:inline-block}
  .cm{max-width:86%}
}

/* ═══════════ МОБИЛЬНАЯ ВЕРСИЯ: страница не должна становиться шире экрана ═══════════
   Причина «поплывшего» дизайна на телефоне: полоса вкладок профиля (прокручиваемая) и сетки с колонкой «1fr»
   раздвигали страницу шире экрана, и Safari уменьшал всё вместе с шапкой. */
html{overflow-x:hidden;max-width:100%}
body{max-width:100%;overflow-x:hidden}
img,video,canvas,svg{max-width:100%}
.tab{overflow-x:clip}
.pf-layout>*,.pt-hero>*,.container>*{min-width:0}
@media (max-width:900px){
  html body .pf-layout{grid-template-columns:minmax(0,1fr)}
  html body .pt-hero{grid-template-columns:minmax(0,1fr)}
  html body .pf-side,html body .pf-nav{max-width:100%;min-width:0}
  html body .portal-grid,html body .factions-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:480px){
  html body .nav-inner{padding:0 14px}
  html body .logo-text{font-size:20px;letter-spacing:2px;white-space:nowrap}
  html body .update-banner-container{margin:10px 8px}
  html body .banner-value{font-size:.95rem}
  html body .timer-countdown{font-size:1.05rem!important}
  html body .modal-box,html body .au-box{max-width:100%}
}
</style>
</head>
<body>
<!-- НАЧАЛО БАННЕРА «СЕРВЕР ЗАПУЩЕН» (отдельный от баннера обновлений ниже,
     включается/выключается одной кнопкой из панели администратора,
     может крепиться сверху или снизу страницы) -->
<div class="server-live-banner pos-top" id="server-live-banner" style="display:none">
    <span class="server-live-dot"></span>
    <span class="server-live-text" id="server-live-text"><b>🟢 СЕРВЕР ЗАПУЩЕН!</b> Заходите играть прямо сейчас</span>
    <span class="server-live-timer" id="server-live-timer" style="display:none"></span>
    <button class="server-live-close" id="server-live-close" onclick="closeServerLiveBanner()" title="Скрыть у себя">✕</button>
</div>
<!-- КОНЕЦ БАННЕРА «СЕРВЕР ЗАПУЩЕН» -->
<!-- ЭКРАН ПОЛНОЙ ОСТАНОВКИ САЙТА (отдельный «большой рубильник» из панели Владельца —
     показывается всем обычным посетителям, если включён; Владелец/Зам видят сайт как обычно) -->
<div id="maintenance-overlay" style="display:none;position:fixed;inset:0;z-index:100000;background:radial-gradient(circle at 50% 20%,#111827 0%,#030712 70%);flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px">
    <div style="font-size:60px;margin-bottom:18px">🛠️</div>
    <div style="font-family:'Bebas Neue',sans-serif;font-size:30px;letter-spacing:3px;color:#f87171;margin-bottom:14px">ТЕХНИЧЕСКОЕ ОБСЛУЖИВАНИЕ</div>
    <div id="maintenance-overlay-text" style="color:var(--text);font-size:16px;max-width:520px;line-height:1.5">Сайт временно на техническом обслуживании. Мы скоро вернёмся!</div>
    <button onclick="openModal('auth')" style="margin-top:28px;background:transparent;border:1px solid rgba(255,255,255,0.15);color:#94a3b8;padding:8px 18px;border-radius:10px;cursor:pointer;font-size:13px">🔑 Вход для администрации</button>
</div>
<nav>
<!-- НАЧАЛО ПРЕМИУМ ИНФОРМАЦИОННОЙ ПАНЕЛИ -->
<div class="update-banner-container" id="site-banner">
    <div class="update-banner-glow"></div>
    <div class="update-banner-content">

        <div class="banner-section patch-version" id="banner-section-1">
            <div class="banner-icon-box" id="banner-icon-1">🚀</div>
            <div class="banner-text-box">
                <span class="banner-label" id="banner-version-label">ОБНОВЛЕНИЕ</span>
                <span class="banner-value text-cyan" id="banner-version-value">Версия V3.15</span>
            </div>
        </div>

        <div class="banner-divider" id="banner-divider-1"></div>

        <div class="banner-section patch-info" id="banner-section-2">
            <div class="banner-icon-box" id="banner-icon-2">💎</div>
            <div class="banner-text-box">
                <span class="banner-label" id="banner-info-label">ЧТО НОВОГО</span>
                <span class="banner-value" id="banner-info-value">Ювелирный магазин & Дальнобойщики</span>
            </div>
        </div>

        <div class="banner-divider" id="banner-divider-2"></div>

        <div class="banner-section patch-timer" id="banner-section-3">
            <div class="banner-icon-box pulse-icon" id="banner-icon-3">⏳</div>
            <div class="banner-text-box">
                <span class="banner-label" id="banner-timer-label">ДО ВЫХОДА </span>
                <span class="banner-value timer-countdown" id="countdown-timer">00ч 00м 00с</span>
            </div>
        </div>

        <div class="banner-divider" id="banner-divider-cta" style="display:none"></div>

        <div class="banner-section patch-cta" id="banner-section-cta" style="display:none;flex:0 0 auto">
            <a href="#" target="_blank" id="banner-cta-link" class="btn-primary" style="text-decoration:none;white-space:nowrap;font-size:12px;padding:9px 18px" id="banner-cta-btn">Подробнее</a>
        </div>

    </div>
</div>
<!-- КОНЕЦ ПРЕМИУМ ИНФОРМАЦИОННОЙ ПАНЕЛИ -->
  <div class="nav-inner">
    <div class="logo" onclick="navigateTo('main');closeMobileMenu()"><span class="logo-text">NOVOSIBIRSK RP</span></div>
    <div class="nav-links">
      <button class="nav-btn active" id="nav-main" onclick="navigateTo('main')"><span class="nav-btn-ic">🏠</span>Главная</button>
      <button class="nav-btn" id="nav-portal" data-flag-tab="portal" onclick="navigateTo('portal')"><span class="nav-btn-ic">🏛️</span>Портал</button>
      <button class="nav-btn" id="nav-rules" data-flag-tab="rules" onclick="navigateTo('rules')"><span class="nav-btn-ic">📋</span>Правила</button>
      <button class="nav-btn" id="nav-news" data-flag-tab="news" onclick="navigateTo('news')"><span class="nav-btn-ic">📰</span>Новости</button>
        <button class="nav-btn" id="nav-chat" data-flag-tab="chat" onclick="navigateTo('chat')"><span class="nav-btn-ic">💬</span>Чаты<span class="notify-dot" id="chat-dot" style="display:none"></span></button>
        <button class="nav-btn" id="nav-bank" data-flag-tab="bank" onclick="navigateTo('bank')"><span class="nav-btn-ic">🏦</span>Банк</button>
        <button class="nav-btn" id="nav-profile" data-flag-tab="profile" onclick="navigateTo('profile')"><span class="nav-btn-ic">👤</span>Профиль<span class="notify-dot" id="profile-notify-dot" style="display:none"></span><span class="notify-dot" id="profile-discord-missing-dot" style="display:none;background:#f87171" title="Не заполнены данные Discord"></span></button>
    </div>
    <div style="display:flex;align-items:center;gap:10px">
      <div class="auth-zone" id="auth-zone"><button class="btn-primary" onclick="openModal('auth')">Войти</button></div>
      <button class="mobile-menu-btn" onclick="toggleMobileMenu()" id="burger-btn">☰</button>
    </div>
  </div>
</nav>
<div class="mobile-nav" id="mobile-nav">
  <button class="mobile-nav-btn active" id="mnav-main" onclick="navigateTo('main');closeMobileMenu()">🏠 Главная</button>
  <button class="mobile-nav-btn" id="mnav-portal" data-flag-tab="portal" onclick="navigateTo('portal');closeMobileMenu()">🏛️ Портал</button>
  <button class="mobile-nav-btn" id="mnav-rules" data-flag-tab="rules" onclick="navigateTo('rules');closeMobileMenu()">📋 Правила</button>
  <button class="mobile-nav-btn" id="mnav-news" data-flag-tab="news" onclick="navigateTo('news');closeMobileMenu()">📰 Новости</button>
    <button class="mobile-nav-btn" id="mnav-chat" data-flag-tab="chat" onclick="navigateTo('chat');closeMobileMenu()">💬 Чаты</button>
    <button class="mobile-nav-btn" id="mnav-bank" data-flag-tab="bank" onclick="navigateTo('bank');closeMobileMenu()">🏦 Банк</button>
    <button class="mobile-nav-btn" id="mnav-profile" data-flag-tab="profile" onclick="navigateTo('profile');closeMobileMenu()">👤 Профиль<span class="notify-dot" id="profile-notify-dot-m" style="display:none"></span><span class="notify-dot" id="profile-discord-missing-dot-m" style="display:none;background:#f87171"></span></button>
</div>

<!-- ГЛАВНАЯ -->
<div class="tab active" id="tab-main"><div class="container">
  <div class="hero">
    <div class="hero-bg"></div><div class="hero-grid"></div>
    <div style="position:relative">
      <div class="hero-tag">🚀 Сибирь на усиленном режиме</div>
      <h1>Novosibirsk<br><span>Role Play</span></h1>
      <p>Суровый мегаполис, живые фракции, реальная экономика. Каждый выбор имеет последствия — стань частью города.</p>
      <div class="hero-btns">
        <a href="https://discord.gg/rp9btukQV5" target="_blank" class="btn-discord"><svg width="20" height="20" viewBox="0 0 71 55" fill="white"><path d="M60.1 4.9A58.6 58.6 0 0 0 45.5.4a.2.2 0 0 0-.2.1 40.8 40.8 0 0 0-1.8 3.7 54.1 54.1 0 0 0-16.2 0 37.4 37.4 0 0 0-1.8-3.7.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.5 4.9a.2.2 0 0 0-.1.1C1.5 18.1-1 30.9.3 43.5a.2.2 0 0 0 .1.2 58.9 58.9 0 0 0 17.7 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.8a.2.2 0 0 1 .2 0c11.5 5.3 24 5.3 35.4 0a.2.2 0 0 1 .2 0l1.1.8a.2.2 0 0 1 0 .4 36.3 36.3 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47.1 47.1 0 0 0 3.6 5.9.2.2 0 0 0 .2.1 58.7 58.7 0 0 0 17.8-9 .2.2 0 0 0 .1-.2C73.1 28.8 69.5 16 60.2 5a.2.2 0 0 0-.1-.1zM23.7 36.1c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2zm23.6 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2z"/></svg>Зайти в Discord</a>
        <button class="btn-why" onclick="openModal('why')">❓ Зачем заходить</button>
      </div>
    </div>
  </div>
  <div id="main-status-board" style="display:none;margin-bottom:24px">
    <div style="margin-bottom:12px"><div class="section-title" style="font-size:20px">Статус разделов</div></div>
    <div id="status-board-list" style="display:grid;gap:10px"></div>
  </div>
  <div id="main-poll-block" class="profile-card" style="display:none;margin-bottom:24px"></div>
  <div class="stats">
    <div class="stat-card"><div class="stat-num">14</div><div class="stat-label">Фракций</div></div>
    <div class="stat-card"><div class="stat-num">--/-</div><div class="stat-label">Онлайн</div></div>
    <div class="stat-card"><div class="stat-num" id="stat-discord-members">--</div><div class="stat-label">Участников в Дискорд</div></div>
    <div class="stat-card"><div class="stat-num" id="stat-discord-online">--</div><div class="stat-label">🟢 Онлайн в Discord</div></div>
  </div>
  <div class="faction-category">
    <div style="margin-bottom:16px"><div class="section-title">Государственные Структуры</div><div class="section-sub">Правопорядок, правосудие и государственное управление</div></div>
    <div class="factions-grid" id="grid-government">
      <div class="faction-card" onclick="goToFaction('fsb')"><div class="faction-icon" style="background:rgba(234,179,8,0.08);border-color:rgba(234,179,8,0.2)">🕵️</div><div class="faction-name">ФСБ</div><div class="faction-desc">Федеральная служба безопасности. Контрразведка, оперативная работа и надзор за государственной безопасностью.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('fso')"><div class="faction-icon" style="background:rgba(234,179,8,0.08);border-color:rgba(234,179,8,0.2)">🛡️</div><div class="faction-name">ФСО</div><div class="faction-desc">Федеральная служба охраны. Обеспечение безопасности государственных объектов и VIP-персон.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('sobr')"><div class="faction-icon" style="background:rgba(239,68,68,0.08);border-color:rgba(239,68,68,0.2)">🪖</div><div class="faction-name">СОБР</div><div class="faction-desc">Специальный отряд быстрого реагирования. Штурмы, захват преступников, поддержка силовых операций.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('police')"><div class="faction-icon" style="background:rgba(59,130,246,0.08);border-color:rgba(59,130,246,0.2)">🚔</div><div class="faction-name">Патрульная Полиция</div><div class="faction-desc">Обеспечение правопорядка, патрулирование улиц, перехват нарушителей и организация блокпостов.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('prokuratura')"><div class="faction-icon" style="background:rgba(59,130,246,0.08);border-color:rgba(59,130,246,0.2)">⚖️</div><div class="faction-name">Прокуратура</div><div class="faction-desc">Надзор за законностью, возбуждение уголовных дел, представление обвинения в суде.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('advokatura')"><div class="faction-icon" style="background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.2)">👨‍⚖️</div><div class="faction-name">Адвокатура</div><div class="faction-desc">Защита прав граждан, юридическая помощь и представление интересов подзащитных в суде.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('court')"><div class="faction-icon" style="background:rgba(168,85,247,0.08);border-color:rgba(168,85,247,0.2)">🏛️</div><div class="faction-name">Верховный Суд</div><div class="faction-desc">Высшая судебная инстанция. Рассмотрение уголовных и гражданских дел, вынесение приговоров.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('gtrk')"><div class="faction-icon" style="background:rgba(14,165,233,0.08);border-color:rgba(14,165,233,0.2)">📺</div><div class="faction-name">ГТРК</div><div class="faction-desc">Государственная телерадиокомпания. Прямые эфиры, журналистские расследования и репортажи.</div><span class="faction-tag">ГОСУДАРСТВЕННАЯ</span><div class="faction-arrow">→</div></div>
    </div>
  </div>
  <div class="faction-category">
    <div style="margin-bottom:16px"><div class="section-title">Службы Спасения</div><div class="section-sub">Медицина, спасение и техническая помощь</div></div>
    <div class="factions-grid">
      <div class="faction-card" onclick="goToFaction('mchs')"><div class="faction-icon" style="background:rgba(239,68,68,0.08);border-color:rgba(239,68,68,0.2)">🚑</div><div class="faction-name">МЧС</div><div class="faction-desc">Министерство чрезвычайных ситуаций. Медицинская помощь, пожарные и спасательные операции.</div><span class="faction-tag" style="color:#22c55e;border-color:rgba(34,197,94,0.2)">ЭКСТРЕННАЯ СЛУЖБА</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('hospital')"><div class="faction-icon" style="background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.2)">🏥</div><div class="faction-name">Городская Больница</div><div class="faction-desc">Стационарное лечение, выдача медицинских книжек, оказание плановой помощи гражданам.</div><span class="faction-tag" style="color:#22c55e;border-color:rgba(34,197,94,0.2)">ЭКСТРЕННАЯ СЛУЖБА</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('hars')"><div class="faction-icon" style="background:rgba(251,191,36,0.08);border-color:rgba(251,191,36,0.2)">🔧</div><div class="faction-name">ХАРС (HARS/ADAC)</div><div class="faction-desc">Служба дорожной помощи и эвакуации. Буксировка, техобслуживание, эвакуация на штраф-стоянку.</div><span class="faction-tag" style="color:#fbbf24;border-color:rgba(251,191,36,0.2)">ТЕХНИЧЕСКАЯ СЛУЖБА</span><div class="faction-arrow">→</div></div>
    </div>
  </div>
  <div class="faction-category">
    <div style="margin-bottom:16px"><div class="section-title">Вакансии</div><div class="section-sub">Новые рабочие места города — стабильный доход и своя техника</div></div>
    <div class="factions-grid">
      <div class="faction-card" onclick="showComingSoon('trucker')"><div class="faction-icon" style="background:rgba(0,245,255,0.08);border-color:rgba(0,245,255,0.2)">🚛</div><div class="faction-name">Дальнобойщик</div><div class="faction-desc">Междугородние грузоперевозки на собственном тягаче. Маршруты, топливо и оплата за рейс.</div><span class="faction-tag" style="color:#22d3ee;border-color:rgba(34,211,238,0.25)">НОВАЯ РАБОТА</span><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="showComingSoon('busdriver')"><div class="faction-icon" style="background:rgba(14,165,233,0.08);border-color:rgba(14,165,233,0.2)">🚌</div><div class="faction-name">Водитель автобуса</div><div class="faction-desc">Регулярные городские маршруты, посадка пассажиров и стабильная почасовая ставка.</div><span class="faction-tag" style="color:#22d3ee;border-color:rgba(34,211,238,0.25)">НОВАЯ РАБОТА</span><div class="faction-arrow">→</div></div>
    </div>
  </div>
  <div class="faction-category">
    <div style="margin-bottom:16px"><div class="section-title">Криминальный Мир</div><div class="section-sub">Организованная преступность Новосибирска</div></div>
    <div class="factions-grid" id="grid-criminal">
      <div class="faction-card" onclick="goToFaction('opg')"><div class="faction-icon" style="background:rgba(239,68,68,0.08);border-color:rgba(239,68,68,0.2)">💀</div><div class="faction-name">ОПГ</div><div class="faction-desc">Организованная преступная группировка. Теневой бизнес, уличный контроль, криминальные операции.</div><span class="faction-tag criminal">КРИМИНАЛЬНАЯ</span><div id="opg-counter-badge" style="margin-top:8px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text)">Загрузка...</div><div class="faction-arrow">→</div></div>
      <div class="faction-card" onclick="goToFaction('mafia')"><div class="faction-icon" style="background:rgba(168,85,247,0.08);border-color:rgba(168,85,247,0.2)">🤵</div><div class="faction-name">Мафия</div><div class="faction-desc">Итальянская организованная преступность. Контроль над бизнесом, коррупция и серые схемы.</div><span class="faction-tag mafia">КРИМИНАЛЬНАЯ</span><div id="mafia-counter-badge" style="margin-top:8px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text)">Загрузка...</div><div class="faction-arrow">→</div></div>
    </div>
  </div>
  <div class="faction-category" id="other-factions-category" style="display:none">
    <div style="margin-bottom:16px"><div class="section-title">Другое</div><div class="section-sub">Дополнительные фракции, добавленные администрацией</div></div>
    <div class="factions-grid" id="grid-other"></div>
  </div>
  <div class="faction-category" id="main-team-section" data-flag-service="team">
    <div style="margin-bottom:16px"><div class="section-title">Команда &amp; О Сервере</div><div class="section-sub">Администрация Novosibirsk RP</div></div>
    <div style="background:var(--card);border:1px solid var(--border);border-radius:20px;padding:28px;margin-bottom:24px">
      <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:var(--cyan);margin-bottom:8px">О СЕРВЕРЕ</div>
      <div style="color:var(--text);font-size:15px;line-height:1.8">Novosibirsk RP — ролевой сервер в Roblox с проработанной системой фракций, реальной экономикой и живым комьюнити.</div>
      <a href="https://discord.gg/rp9btukQV5" target="_blank" class="btn-discord" style="display:inline-flex;margin-top:20px;text-decoration:none"><svg width="18" height="18" viewBox="0 0 71 55" fill="white"><path d="M60.1 4.9A58.6 58.6 0 0 0 45.5.4a.2.2 0 0 0-.2.1 40.8 40.8 0 0 0-1.8 3.7 54.1 54.1 0 0 0-16.2 0 37.4 37.4 0 0 0-1.8-3.7.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.5 4.9a.2.2 0 0 0-.1.1C1.5 18.1-1 30.9.3 43.5a.2.2 0 0 0 .1.2 58.9 58.9 0 0 0 17.7 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.8a.2.2 0 0 1 .2 0c11.5 5.3 24 5.3 35.4 0a.2.2 0 0 1 .2 0l1.1.8a.2.2 0 0 1 0 .4 36.3 36.3 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47.1 47.1 0 0 0 3.6 5.9.2.2 0 0 0 .2.1 58.7 58.7 0 0 0 17.8-9 .2.2 0 0 0 .1-.2C73.1 28.8 69.5 16 60.2 5a.2.2 0 0 0-.1-.1zM23.7 36.1c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2zm23.6 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.3 6.4 7.2 0 4-2.8 7.2-6.4 7.2z"/></svg>Зайти в Discord</a>
    </div>
    <div style="font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:3px;color:#fff;margin-bottom:20px">Состав Администрации</div>
    <div id="team-list" style="display:grid;gap:14px"><div class="loading-text" style="opacity:0.5">Загрузка состава администрации...</div></div>
  </div>
</div></div>
<!-- ПОРТАЛ -->
<div class="tab" id="tab-portal"><div class="container">
  <div id="portal-main-view">
    <section class="pt-hero">
      <div class="pt-hero-main">
        <span class="pt-eyebrow">🏛️ NOVOSIBIRSK RP</span>
        <h2>Городской портал</h2>
        <p>Документы, договоры, обращения и финансы — всё, что нужно жителю города, в одном месте.</p>
        <label class="pt-search"><span>🔍</span><input id="pt-search" placeholder="Найти услугу: паспорт, права, кредит, коммуналка…" autocomplete="off"></label>
      </div>
      <div class="pt-me" id="pt-me"></div>
    </section>
    <div class="portal-nav pt-tabs">
      <button class="portal-nav-btn active" data-section="services" onclick="switchPortal('services')"><i>🏛️</i>Услуги</button>
      <button class="portal-nav-btn" data-section="mydocs" onclick="switchPortal('mydocs')"><i>📄</i>Мои документы</button>
      <button class="portal-nav-btn" data-section="salary" onclick="switchPortal('salary')"><i>💰</i>Зарплаты</button>
      <button class="portal-nav-btn" data-section="ranks" onclick="switchPortal('ranks')"><i>🏆</i>Звания</button>
      <button class="portal-nav-btn" data-section="admin-requests" id="btn-admin-requests" style="display:none" onclick="switchPortal('admin-requests')"><i>⚙️</i>Заявки</button>
      <button class="portal-nav-btn" data-section="passports" id="btn-passports" style="display:none" onclick="switchPortal('passports')"><i>📋</i>Документы</button>
    </div>
    <div id="portal-services">
      <div class="pt-quick">
        <button onclick="switchPortal('mydocs')"><i>📄</i><span><b>Мои документы</b><small>Статус заявлений</small></span></button>
        <button onclick="navigateTo('bank')"><i>🏦</i><span><b>Банк</b><small>Счёт, карты, переводы</small></span></button>
        <button onclick="navigateTo('chat')"><i>💬</i><span><b>Чаты</b><small>Личные и группы</small></span></button>
        <button onclick="navigateTo('rules')"><i>📋</i><span><b>Правила</b><small>Прочитайте перед игрой</small></span></button>
      </div>

      <section class="pt-sec">
        <header><i>🪪</i><div><h3>Личные документы</h3><p>Паспорт, медицинская книжка, лицензии и права</p></div></header>
        <div class="pt-grid">
          <div class="portal-card pt-tile" data-tone="cyan" data-flag-service="passport" onclick="requireAuth(function(){openModal('passport')})"><span class="portal-icon">🪪</span><div class="pt-t"><div class="portal-title">Паспорт</div><div class="portal-desc">Оформить гражданский паспорт Новосибирска</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="green" data-flag-service="medbook" onclick="requireAuth(function(){openModal('medbook')})"><span class="portal-icon">🏥</span><div class="pt-t"><div class="portal-title">Мед. книжка</div><div class="portal-desc">Получить медицинскую книжку для работы</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="red" data-flag-service="license" onclick="requireAuth(function(){openModal('license')})"><span class="portal-icon">🔫</span><div class="pt-t"><div class="portal-title">Лицензия на оружие</div><div class="portal-desc">Подать заявку на владение оружием</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="amber" data-flag-service="driving-license" onclick="requireAuth(function(){openModal('driving-license')})"><span class="portal-icon">🚗</span><div class="pt-t"><div class="portal-title">Права на вождение</div><div class="portal-desc">Заявка на водительские права любой категории</div></div><span class="pt-go">→</span></div>
        </div>
      </section>

      <section class="pt-sec">
        <header><i>⚖️</i><div><h3>Государство и право</h3><p>Фракции, суд, адвокаты и обращения в Правительство</p></div></header>
        <div class="pt-grid">
          <div class="portal-card pt-tile" data-tone="purple" data-flag-service="faction-join" onclick="requireAuth(function(){openModal('faction-join')})"><span class="portal-icon">🏛️</span><div class="pt-t"><div class="portal-title">Вступить во фракцию</div><div class="portal-desc">Заявление в государственную структуру</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="blue" data-flag-service="court" onclick="requireAuth(function(){openModal('court')})"><span class="portal-icon">⚖️</span><div class="pt-t"><div class="portal-title">Подать в суд</div><div class="portal-desc">Открыть судебное дело против игрока</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="cyan" data-flag-service="government" onclick="requireAuth(function(){openModal('government')})"><span class="portal-icon">📋</span><div class="pt-t"><div class="portal-title">Обращение в Правительство</div><div class="portal-desc">Официальная жалоба или предложение</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="green" data-flag-service="lawyer" onclick="requireAuth(function(){openModal('lawyer')})"><span class="portal-icon">👨‍⚖️</span><div class="pt-t"><div class="portal-title">К Адвокату</div><div class="portal-desc">Запросить юридическую помощь</div></div><span class="pt-go">→</span></div>
        </div>
      </section>

      <section class="pt-sec">
        <header><i>🏠</i><div><h3>Имущество и финансы</h3><p>Дома, кредиты, коммуналка и ваш банковский счёт</p></div></header>
        <div class="pt-grid">
          <div class="portal-card pt-tile" data-tone="amber" data-flag-service="home" onclick="requireAuth(function(){openModal('home')})"><span class="portal-icon">🏠</span><div class="pt-t"><div class="portal-title">Дома</div><div class="portal-desc">Приобретение недвижимости (номер дома из Discord-канала)</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="purple" data-flag-service="credit" onclick="requireAuth(function(){openModal('credit')})"><span class="portal-icon">💳</span><div class="pt-t"><div class="portal-title">Кредиты</div><div class="portal-desc">Заявка на кредит: жильё, авто или бизнес</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile pt-new" data-tone="cyan" data-flag-service="utility" onclick="requireAuth(function(){window.NRPBank&&NRPBank.openUtility()})"><span class="portal-icon">🏙️</span><div class="pt-t"><div class="portal-title">Коммуналка</div><div class="portal-desc">Договор с городом: свет, вода, отопление — платёж с карты автоматически</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="green" onclick="navigateTo('bank')"><span class="portal-icon">🏦</span><div class="pt-t"><div class="portal-title">Банк</div><div class="portal-desc">Счёт, карты, переводы, кредиты и аренда</div></div><span class="pt-go">→</span></div>
        </div>
      </section>

      <section class="pt-sec">
        <header><i>🗳️</i><div><h3>Обращения к администрации</h3><p>Вотум доверия или недоверия, жалоба, похвала</p></div></header>
        <div class="pt-grid">
          <div class="portal-card pt-tile" data-tone="red" data-flag-service="vote-no-confidence" onclick="requireAuth(function(){openAppealModal('Вотум недоверия')})"><span class="portal-icon">🔴</span><div class="pt-t"><div class="portal-title">Вотум недоверия</div><div class="portal-desc">Выразить недоверие сотруднику или фракции</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="green" data-flag-service="vote-confidence" onclick="requireAuth(function(){openAppealModal('Вотум доверия')})"><span class="portal-icon">🟢</span><div class="pt-t"><div class="portal-title">Вотум доверия</div><div class="portal-desc">Выразить доверие сотруднику или фракции</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="amber" data-flag-service="complaint" onclick="requireAuth(function(){openAppealModal('Жалоба')})"><span class="portal-icon">⚠️</span><div class="pt-t"><div class="portal-title">Жалоба</div><div class="portal-desc">Пожаловаться на игрока, фракцию или сотрудника</div></div><span class="pt-go">→</span></div>
          <div class="portal-card pt-tile" data-tone="blue" data-flag-service="praise" onclick="requireAuth(function(){openAppealModal('Похвала')})"><span class="portal-icon">👍</span><div class="pt-t"><div class="portal-title">Похвала</div><div class="portal-desc">Отметить хорошую работу игрока или сотрудника</div></div><span class="pt-go">→</span></div>
        </div>
      </section>
      <div class="pt-empty" id="pt-empty" style="display:none">😕 Ничего не найдено — попробуйте другое слово</div>
    </div>
    <div id="portal-mydocs" style="display:none">
      <div id="mydocs-guest" class="empty" style="display:none"><div class="empty-icon">🔒</div><p style="margin-bottom:16px">Войдите чтобы увидеть ваши документы</p><button class="btn-primary" onclick="openModal('auth')">Войти</button></div>
      <div id="mydocs-list"></div>
    </div>
    <div id="portal-salary" style="display:none">
      <div class="profile-card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px"><span style="font-size:28px">💰</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:2px;color:#fff">Зарплаты фракций</div><div style="color:var(--text);font-size:13px">Актуальные ставки</div></div></div>
        <table class="salary-table"><thead><tr><th>Фракция</th><th>Зарплата / час</th></tr></thead><tbody>
<tr><td>🚑 МЧС</td><td class="salary-amount">1285€</td></tr>
<tr><td>💀 ОПГ</td><td class="salary-amount">1350€</td></tr>
<tr><td>🕵️ ФСБ</td><td class="salary-amount">1428€</td></tr>
<tr><td>🛡️ ФСО</td><td class="salary-amount">1485€</td></tr>
<tr><td>📺 ГТРК</td><td class="salary-amount">1100€</td></tr>
<tr><td>🪖 СОБР</td><td class="salary-amount">1571€</td></tr>
<tr><td>🔧 ХАРС</td><td class="salary-amount">1100€</td></tr>
<tr><td>🤵 Мафия</td><td class="salary-amount">1300€</td></tr>
<tr><td>👨‍⚖️ Адвокатура</td><td class="salary-amount">1428€</td></tr>
<tr><td>⚖️ Прокуратура</td><td class="salary-amount">1485€</td></tr>
<tr><td>🏛️ Верховный Суд</td><td class="salary-amount">1542€</td></tr>
<tr><td>🏛️ Правительство</td><td class="salary-amount">2000€</td></tr>
<tr><td>🏥 Городская Больница</td><td class="salary-amount">1142€</td></tr>
<tr><td>🚔 Патрульная Полиция (ДПС)</td><td class="salary-amount">1200€</td></tr>
</tbody></table>
      </div>
    </div>
    <div id="portal-ranks" style="display:none">
      <div class="rank-section">
        <div class="rank-section-title">🚔 Патрульная Полиция (ДПС)</div>
        <div class="rank-item"><span class="rank-name">Офицер-стажёр</span><span class="rank-xp">0–299 XP</span></div>
        <div class="rank-item"><span class="rank-name">Полицейский (Police Constable)</span><span class="rank-xp">300–599 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший констебль</span><span class="rank-xp">600–899 XP</span></div>
        <div class="rank-item"><span class="rank-name">Главный констебль</span><span class="rank-xp">900–1199 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший начальник констебль</span><span class="rank-xp">1200–1499 XP</span></div>
        <div class="rank-item"><span class="rank-name">Инспектор (Inspector)</span><span class="rank-xp">1500–2199 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший инспектор</span><span class="rank-xp">2200–2899 XP</span></div>
        <div class="rank-item"><span class="rank-name">Главный инспектор</span><span class="rank-xp">2900–3599 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший главный инспектор</span><span class="rank-xp">3600–4299 XP</span></div>
        <div class="rank-item"><span class="rank-name">Суперинтендант</span><span class="rank-xp">4300–4999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Главный суперинтендант</span><span class="rank-xp">5000–7499 XP</span></div>
        <div class="rank-item"><span class="rank-name">Директор</span><span class="rank-xp">7500–9999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший директор</span><span class="rank-xp">10000–12499 XP</span></div>
        <div class="rank-item"><span class="rank-name">Заместитель начальника</span><span class="rank-xp">12500–14999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Начальник полиции</span><span class="rank-xp">15000–19999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Президент государственной полиции</span><span class="rank-xp">20000–24999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Инспектора полиции</span><span class="rank-xp">25000–29999 XP</span></div>
        <div class="rank-item"><span class="rank-name">Генеральный инспектор</span><span class="rank-xp">30000+ XP</span></div>
        <div class="rank-item" style="border-color:rgba(234,179,8,0.3)"><span class="rank-name" style="color:#fbbf24">ФСБ — геймпасс Undercover</span><span class="rank-xp">0+ XP</span></div>
        <div class="rank-item" style="border-color:rgba(234,179,8,0.3)"><span class="rank-name" style="color:#fbbf24">СОБР — геймпасс S.E.K</span><span class="rank-xp">0+ XP</span></div>
      </div>
      <div class="rank-section">
        <div class="rank-section-title">🚑 Медики (МЧС)</div>
        <div class="rank-item"><span class="rank-name">Врач-ординатор</span><span class="rank-xp">0–500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший врач</span><span class="rank-xp">500–1500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Врач скорой помощи</span><span class="rank-xp">1500+ XP</span></div>
      </div>
      <div class="rank-section">
        <div class="rank-section-title">🚒 Пожарные (МЧС)</div>
        <div class="rank-item"><span class="rank-name">Рядовой внутренней службы</span><span class="rank-xp">0–250 XP</span></div>
        <div class="rank-item"><span class="rank-name">Сержант внутренней службы</span><span class="rank-xp">250–500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Младший Лейтенант</span><span class="rank-xp">500–1500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший Лейтенант</span><span class="rank-xp">1500–2500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Младший Майор</span><span class="rank-xp">2500–4000 XP</span></div>
        <div class="rank-item"><span class="rank-name">Старший Майор</span><span class="rank-xp">4000–7500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Подполковник</span><span class="rank-xp">7500–9500 XP</span></div>
        <div class="rank-item"><span class="rank-name">Полковник</span><span class="rank-xp">9500–15000 XP</span></div>
        <div class="rank-item"><span class="rank-name">Генерал МЧС (Fire Commander)</span><span class="rank-xp">15000+ XP</span></div>
      </div>
    </div>
    <div id="portal-admin-requests" style="display:none">
      <div class="requests-toolbar">
        <input type="text" id="requests-search" class="form-input" placeholder="🔍 Поиск по нику..." style="flex:2;min-width:200px" oninput="filterRequests()">
        <select id="requests-filter" class="form-input" style="flex:1;min-width:180px" onchange="filterRequests()">
          <option value="all">Все типы заявок</option>
          <option value="passport">🪪 Паспорт</option>
          <option value="medbook">🏥 Мед. книжка</option>
          <option value="license">🔫 Лицензия на оружие</option>
          <option value="driving-license">🚗 Права на вождение</option>
          <option value="faction-join">🏛️ Вступление во фракцию</option>
          <option value="court">⚖️ Суд</option>
          <option value="government">📋 Обращение в Правительство</option>
          <option value="lawyer">👨‍⚖️ К адвокату</option>
          <option value="appeal">🗳️ Админская заявка (вотум/жалоба/похвала)</option>
          <option value="home-purchase">🏠 Покупка дома</option>
          <option value="credit">💳 Кредит</option>
        </select>
        <div class="requests-count-pill" id="requests-count">Загрузка...</div>
      </div>
      <div class="loading-text" id="requests-loading">Загрузка заявок...</div>
      <div class="admin-requests" id="admin-requests-list"></div>
    </div>
    <div id="portal-passports" style="display:none">
      <div class="requests-toolbar">
        <input type="text" id="passports-search" class="form-input" placeholder="🔍 Поиск по нику..." style="flex:2;min-width:200px" oninput="filterPassports()">
        <select id="passports-filter" class="form-input" style="flex:1;min-width:180px" onchange="filterPassports()">
          <option value="all">Все типы документов</option>
          <option value="passport">🪪 Паспорт</option>
          <option value="license">🔫 Лицензия на оружие</option>
          <option value="driving_license">🚗 Права на вождение</option>
          <option value="medbook">🏥 Мед. книжка</option>
          <option value="faction_join">🏛️ Вступление во фракцию</option>
          <option value="court">⚖️ Судебный иск</option>
          <option value="government">📋 Обращение в Правительство</option>
          <option value="lawyer">👨‍⚖️ К адвокату</option>
          <option value="opg_create">💀 Создание ОПГ</option>
          <option value="opg_join">💀 Вступление в ОПГ</option>
          <option value="mafia_create">🤵 Создание Мафии</option>
          <option value="mafia_join">🤵 Вступление в Мафию</option>
          <option value="appeal">🗳️ Админская заявка</option>
          <option value="home_purchase">🏠 Покупка дома</option>
          <option value="credit">💳 Кредит</option>
        </select>
        <div class="requests-count-pill" id="passports-count">Загрузка...</div>
      </div>
      <div class="loading-text" id="passports-loading" style="display:none">Загрузка...</div>
      <div id="passports-list"></div>
    </div>
  </div>
  <div id="portal-faction-view" style="display:none">
    <div class="faction-portal-header">
      <div id="faction-portal-icon" style="font-size:32px;width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border)">🏛️</div>
      <div><div class="faction-portal-name" id="faction-portal-name">Фракция</div><div class="faction-portal-sub" id="faction-portal-sub">Выберите действие</div></div>
      <button class="faction-portal-back" onclick="closeFactionPortal()">← Назад</button>
    </div>
    <div id="faction-portal-content"></div>
  </div>
</div></div>

<!-- ПРОФИЛЬ -->
<div class="tab" id="tab-profile"><div class="container" style="max-width:720px">
  <div style="margin-bottom:24px"><div class="section-title">Профиль</div></div>
  <div id="profile-guest" style="display:none" class="empty"><div class="empty-icon">🔒</div><p style="margin-bottom:16px">Войдите в аккаунт для доступа к профилю</p><button class="btn-primary" onclick="openModal('auth')">Войти / Зарегистрироваться</button></div>
  <div id="profile-user" style="display:none">
    <div class="profile-card">
      <div style="display:flex;align-items:flex-start;gap:20px;margin-bottom:20px">
        <div style="position:relative;display:inline-block">
          <div class="profile-avatar-big" onclick="triggerAvatarUpload()" title="Нажмите чтобы изменить фото"><span id="profile-avatar-letter">?</span><img id="profile-avatar-img" src="" alt="" style="display:none;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:18px"></div>
          <div style="position:absolute;bottom:-4px;right:-4px;background:var(--cyan);color:#030712;border-radius:6px;font-size:10px;padding:2px 6px;font-family:'JetBrains Mono',monospace;font-weight:700">ФОТО</div>
          <input type="file" id="avatar-file-input" accept="image/*" style="display:none" onchange="handleAvatarUpload(this)">
        </div>
        <div style="flex:1">
          <div style="font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:2px;color:#fff;margin-bottom:6px" id="profile-username"></div>
          <div id="profile-role-badge" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,245,255,0.1);border:1px solid rgba(0,245,255,0.25);color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:11px;padding:4px 12px;border-radius:8px;letter-spacing:1px;margin-bottom:6px"></div><br>
          <div id="profile-faction-badge" style="display:none;align-items:center;gap:6px;background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.25);color:#c084fc;font-family:'JetBrains Mono',monospace;font-size:11px;padding:4px 12px;border-radius:8px;letter-spacing:1px;margin-top:2px"></div>
          <div id="profile-gang-badge" style="display:none;align-items:center;gap:6px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#f87171;font-family:'JetBrains Mono',monospace;font-size:11px;padding:4px 12px;border-radius:8px;letter-spacing:1px;margin-top:2px"></div>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">О себе</label>
        <textarea id="profile-bio-input" class="form-input" maxlength="300" placeholder="Пара слов о вашем персонаже или о себе (до 300 символов)" style="min-height:70px" onblur="saveBio()"></textarea>
      </div>
      <div id="discord-missing-banner" style="display:none;background:linear-gradient(135deg,rgba(248,113,113,0.12),rgba(248,113,113,0.03));border:1px solid rgba(248,113,113,0.35);border-radius:12px;padding:16px 18px;margin-bottom:16px">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:1px;color:#f87171;margin-bottom:4px">⚠️ Заполните данные Discord</div>
        <div style="color:var(--text);font-size:13px">Без этого сайт не сможет выдать вам роль в Discord при одобрении заявок. Заполните юзернейм ниже.</div>
      </div>
      <div class="form-group">
        <label class="form-label">Discord Юзернейм <span style="color:#f87171">*</span></label>
        <input type="text" id="profile-discord-id" class="form-input" placeholder="Например: deirexrey_legit" onblur="saveDiscordId()">
        <div style="color:var(--text);font-size:11px;margin-top:6px">Ваш @юзернейм из настроек профиля Discord (без символа @) — по нему сайт выдаёт роли.</div>
      </div>
      <div class="profile-row"><span class="profile-label">Роль</span><span class="profile-value" id="profile-role-value">—</span></div>
      <div class="profile-row"><span class="profile-label">Фракция</span><span class="profile-value" id="profile-faction-value">—</span></div>
      <div class="profile-row"><span class="profile-label">Пароль</span><div style="display:flex;align-items:center;gap:10px"><span class="profile-value" style="font-family:'JetBrains Mono',monospace" id="profile-password">••••••••</span><span style="color:var(--text);font-size:11px">защищён (хэш)</span></div></div>
      <div class="profile-row"><span class="profile-label">Аккаунт создан</span><span class="profile-value" id="profile-created">—</span></div>
      <div class="profile-row" style="border-bottom:none"><span class="profile-label">Последний вход</span><span class="profile-value" id="profile-last-login">—</span></div>
    </div>
    <div class="profile-card">
      <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:12px">🎨 Цвет темы</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <div class="accent-swatch" data-color="#00f5ff" onclick="pickAccentColor('#00f5ff')" style="width:32px;height:32px;border-radius:10px;background:#00f5ff;cursor:pointer"></div>
        <div class="accent-swatch" data-color="#a855f7" onclick="pickAccentColor('#a855f7')" style="width:32px;height:32px;border-radius:10px;background:#a855f7;cursor:pointer"></div>
        <div class="accent-swatch" data-color="#22c55e" onclick="pickAccentColor('#22c55e')" style="width:32px;height:32px;border-radius:10px;background:#22c55e;cursor:pointer"></div>
        <div class="accent-swatch" data-color="#fbbf24" onclick="pickAccentColor('#fbbf24')" style="width:32px;height:32px;border-radius:10px;background:#fbbf24;cursor:pointer"></div>
        <div class="accent-swatch" data-color="#ef4444" onclick="pickAccentColor('#ef4444')" style="width:32px;height:32px;border-radius:10px;background:#ef4444;cursor:pointer"></div>
        <div class="accent-swatch" data-color="#f472b6" onclick="pickAccentColor('#f472b6')" style="width:32px;height:32px;border-radius:10px;background:#f472b6;cursor:pointer"></div>
      </div>
    </div>
    <div id="profile-notifications"></div>
    <div class="profile-stats-grid">
      <div class="profile-stat"><div class="profile-stat-num" id="stat-docs">0</div><div class="profile-stat-label">Документов</div></div>
      <div class="profile-stat"><div class="profile-stat-num" id="stat-approved">0</div><div class="profile-stat-label">Одобрено</div></div>
      <div class="profile-stat"><div class="profile-stat-num" id="stat-pending">0</div><div class="profile-stat-label">На рассмотрении</div></div>
    </div>
    <div class="profile-card">
      <div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff;margin-bottom:14px">⚡ Быстрые действия</div>
      <button class="profile-action-btn" onclick="navigateTo('portal');switchPortal('mydocs')"><span>📄</span> Мои документы</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('passport')})"><span>🪪</span> Оформить паспорт</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('medbook')})"><span>🏥</span> Мед. книжка</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('license')})"><span>🔫</span> Лицензия на оружие</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('driving-license')})"><span>🚗</span> Права на вождение</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('faction-join')})"><span>🏛️</span> Вступить во фракцию</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('court')})"><span>⚖️</span> Подать в суд</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('government')})"><span>📋</span> Обращение в Правительство</button>
      <button class="profile-action-btn" onclick="requireAuth(function(){openModal('lawyer')})"><span>👨‍⚖️</span> К адвокату</button>
      <button class="profile-action-btn" onclick="navigateTo('rules')"><span>📋</span> Правила сервера</button>
      <button class="profile-action-btn" onclick="copyProfileLink()"><span>🔗</span> Скопировать ссылку на профиль</button>
    </div>
    <div class="profile-card">
      <div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff;margin-bottom:14px">🔑 Сменить пароль</div>
      <div class="form-group"><input type="password" id="new-password" placeholder="Новый пароль" class="form-input"></div>
      <div class="form-group"><input type="password" id="confirm-password" placeholder="Подтвердите пароль" class="form-input"></div>
      <button class="form-submit" onclick="changePassword()">Сохранить</button>
    </div>
    <button onclick="logout()" style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:#f87171;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:14px;letter-spacing:2px;text-transform:uppercase;padding:12px 24px;border-radius:12px;cursor:pointer;width:100%;margin-bottom:24px">Выйти из аккаунта</button>
    <div id="owner-panel" style="display:none">
      <div class="sep"></div>
      <div class="owner-panel-banner">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="font-size:22px">👑</span><div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:#38bdf8">Панель Владельца</div><span class="portal-badge-new" style="position:static">NEW</span></div>
        <div style="color:var(--text);font-size:13px">Расширенные инструменты — доступны только Главному Владельцу и Заместителю Главного Владельца</div>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">✏️ Сменить никнейм пользователю</div>
        <div style="color:var(--text);font-size:12px;margin-bottom:12px">Меняет ник сразу, без подтверждения игрока</div>
        <div class="form-group"><label class="form-label">Текущий никнейм</label><input type="text" id="owner-rename-current" class="form-input" placeholder="Ivan_Ivanov"></div>
        <div class="form-group"><label class="form-label">Новый никнейм</label><input type="text" id="owner-rename-new" class="form-input" placeholder="NewNickname"></div>
        <button class="form-submit" onclick="ownerRenameUser()">Сменить никнейм</button>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">📨 Запросить смену никнейма</div>
        <div style="color:var(--text);font-size:12px;margin-bottom:12px">Игроку придёт уведомление в профиле, и он сам сменит ник</div>
        <div class="form-group"><label class="form-label">Никнейм игрока</label><input type="text" id="notify-target-username" class="form-input" placeholder="Ivan_Ivanov"></div>
        <div class="form-group"><label class="form-label">Текст сообщения</label><textarea id="notify-target-text" class="form-input" placeholder="Например: смените никнейм, он не соответствует правилам сервера"></textarea></div>
        <button class="form-submit" onclick="sendRenameRequest()">Отправить запрос</button>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">👥 Состав администрации</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Добавляйте сотрудников и управляйте их статусом (на месте / в отпуске / отсутствует) — изменения сразу видны во вкладке «Команда»</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:8px">
          <input type="text" id="team-add-name" class="form-input" placeholder="Ник (RUBERS_SQ)">
          <input type="text" id="team-add-role" class="form-input" placeholder="Должность (Секретарь)">
        </div>
        <div style="display:grid;grid-template-columns:1fr auto;gap:10px;margin-bottom:10px;align-items:center">
          <input type="text" id="team-add-roblox" class="form-input" placeholder="Roblox User ID (необязательно)">
          <input type="color" id="team-add-color" value="#00f5ff" style="width:48px;height:40px;border:none;border-radius:8px;background:none;cursor:pointer">
        </div>
        <button class="form-submit" onclick="addTeamMember()" style="margin-bottom:16px">Добавить в команду</button>
        <div id="admin-team-list"><div class="loading-text" style="opacity:0.5">Загрузка...</div></div>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">💀 Управление ОПГ / Мафией</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Расформировать существующую банду или организацию (удаляет её из списка активных)</div>
        <div id="admin-gangs-list"><div class="loading-text" style="opacity:0.5">Загрузка...</div></div>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">🧯 Управление разделами</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Включайте, ставьте «Скоро» или «Техработы» и скрывайте любые вкладки, услуги и функции банка — <b>на нужное время</b> (от 15 минут до недели или по своим датам). Когда срок истечёт, раздел включится сам. Данные при этом никуда не удаляются. Владелец и Зам. всегда видят сайт полностью.</div>
        <div id="flags-ui"></div>
        <div class="sep"></div>
        <div style="font-size:12px;color:var(--cyan);letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">✏️ Тексты для статусов «Скоро» / «Техработы»</div>
        <div style="color:var(--text);font-size:12px;margin-bottom:10px">Этот текст видят посетители, когда нажимают на раздел со статусом «Скоро» или «Техработы». Можно использовать <b>{name}</b> — он автоматически заменится на название раздела.</div>
        <div class="form-group"><label class="form-label">Текст для статуса «Скоро»</label><textarea id="status-msg-soon" class="form-input" placeholder="Раздел «{name}» скоро откроется — следите за новостями." style="min-height:60px"></textarea></div>
        <div class="form-group" style="margin-bottom:20px"><label class="form-label">Текст для статуса «Техработы»</label><textarea id="status-msg-maintenance" class="form-input" placeholder="Раздел «{name}» временно закрыт по техническим причинам. Пожалуйста, загляните позже." style="min-height:60px"></textarea></div>
        <div class="sep"></div>
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">➕ Свои категории</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Добавляйте собственные пункты, не привязанные к конкретной кнопке на сайте, — например, статус Discord-сервера, донат-магазина или отдельного мероприятия. Они появятся табло на Главной странице у всех посетителей, каждый со своим статусом и описанием.</div>
        <div id="custom-toggles-list" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px"></div>
        <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
          <input type="text" id="custom-toggle-new-name" class="form-input" placeholder="Название новой категории (например: Discord-сервер)" style="flex:1;min-width:200px">
          <button type="button" class="form-submit" style="width:auto;padding:10px 18px;white-space:nowrap;margin-bottom:0" onclick="addCustomToggleRow()">➕ Добавить</button>
        </div>
        <label class="owner-toggle" style="margin-bottom:10px;max-width:340px"><input type="checkbox" id="owner-toggle-registration" checked> ✅ Регистрация новых пользователей разрешена</label>
        <label class="owner-toggle" style="margin-bottom:10px;max-width:340px"><input type="checkbox" id="owner-toggle-login" checked> ✅ Вход в аккаунт разрешён</label>
        <label class="owner-toggle" style="margin-bottom:16px;max-width:340px"><input type="checkbox" id="owner-toggle-webhooks" checked> ✅ Отправка уведомлений в Discord (вебхуки) включена</label>
        <button class="form-submit" onclick="saveOwnerSettings()">Сохранить настройки</button>
      </div>
      <div class="profile-card" style="border:1px solid rgba(239,68,68,0.4);background:rgba(239,68,68,0.05)">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#f87171;margin-bottom:4px">🚨 Полная остановка сайта</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Отдельный «большой рубильник» — специально вынесен отдельно от «Экстренного отключения» выше. Полностью закрывает сайт для ВСЕХ обычных посетителей экраном «Техническое обслуживание», независимо от того, что настроено в разделах и услугах выше. Владелец и Заместитель Главного Владельца по-прежнему видят и могут пользоваться сайтом (в том числе чтобы включить всё обратно). Используйте только при реальной аварии.</div>
        <div class="form-group"><label class="form-label">Текст на экране техобслуживания</label><textarea id="maintenance-message" class="form-input" placeholder="Сайт временно на техническом обслуживании. Мы скоро вернёмся!"></textarea></div>
        <div class="form-group"><label class="form-label">На сколько включить остановку</label><select id="maintenance-duration" class="form-input"><option value="0">Пока не выключу сам</option><option value="10">10 минут</option><option value="30">30 минут</option><option value="60">1 час</option><option value="180">3 часа</option><option value="720">12 часов</option><option value="1440">Сутки</option></select></div>
        <button class="form-submit" id="maintenance-toggle-btn" style="background:linear-gradient(135deg,#b91c1c,#ef4444);border-color:#ef4444" onclick="toggleMaintenanceMode()">🚨 Включить полную остановку сайта</button>
      </div>
      <div class="profile-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">🗳️ Опросник на Главной</div>
        <div style="color:var(--text);font-size:13px;margin-bottom:14px">Полностью в ваших руках: меняйте вопрос и варианты ответа, смотрите живой счёт голосов у каждого варианта и сбрасывайте результаты в любой момент — без обращения за правками.</div>
        <label class="owner-toggle" style="margin-bottom:12px;max-width:340px"><input type="checkbox" id="poll-active"> ✅ Показывать опрос на Главной</label>
        <div class="form-group"><label class="form-label">Вопрос</label><input type="text" id="poll-question" class="form-input" placeholder="Например: Какое обновление добавить следующим?"></div>
        <div style="font-size:12px;color:var(--cyan);letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">Варианты ответа</div>
        <div id="poll-options-list" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px"></div>
        <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
          <input type="text" id="poll-new-option" class="form-input" placeholder="Текст нового варианта ответа" style="flex:1;min-width:180px">
          <button type="button" class="form-submit" style="width:auto;padding:10px 18px;white-space:nowrap;margin-bottom:0" onclick="addPollOptionRow()">➕ Добавить вариант</button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="form-submit" style="width:auto;padding:10px 20px;margin-bottom:0" onclick="savePoll()">💾 Сохранить опрос</button>
          <button type="button" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.4);color:#f87171;padding:10px 20px;border-radius:10px;cursor:pointer;font-family:'Rajdhani',sans-serif;font-weight:700" onclick="resetPollVotes()">🔄 Сбросить все голоса</button>
        </div>
      </div>
    </div>
    <div id="admin-banner-panel" style="display:none">
      <div class="sep"></div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:#38bdf8;margin-bottom:4px">🚀 Баннер обновлений</div>
      <div style="color:var(--text);font-size:13px;margin-bottom:16px">Текст, который видят все посетители сайта наверху страницы. Просто заполните поля — без выбора из списков.</div>
      <div class="profile-card">
        <label class="owner-toggle" style="margin-bottom:14px;max-width:340px"><input type="checkbox" id="banner-admin-active" checked> ✅ Показывать баннер на сайте</label>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:6px">
          <div class="form-group" style="margin-bottom:6px"><label class="form-label">Иконка блока 1</label><input type="text" id="banner-admin-icon1" class="form-input" placeholder="🚀"></div>
          <div class="form-group" style="margin-bottom:6px"><label class="form-label">Иконка блока 2</label><input type="text" id="banner-admin-icon2" class="form-input" placeholder="💎"></div>
          <div class="form-group" style="margin-bottom:6px"><label class="form-label">Иконка блока 3</label><input type="text" id="banner-admin-icon3" class="form-input" placeholder="⏳"></div>
        </div>
        <div class="form-group"><label class="form-label">Метка (например: ОБНОВЛЕНИЕ)</label><input type="text" id="banner-admin-label" class="form-input" placeholder="ОБНОВЛЕНИЕ"></div>
        <div class="form-group"><label class="form-label">Версия / значение</label><input type="text" id="banner-admin-version" class="form-input" placeholder="Версия V3.16"></div>
        <label class="owner-toggle" style="margin-bottom:10px"><input type="checkbox" id="banner-admin-show1" checked> Показывать блок 1 (метка/версия)</label>
        <div class="form-group"><label class="form-label">Метка второго блока (например: ЧТО НОВОГО)</label><input type="text" id="banner-admin-infolabel" class="form-input" placeholder="ЧТО НОВОГО"></div>
        <div class="form-group"><label class="form-label">Что нового — текст</label><input type="text" id="banner-admin-info" class="form-input" placeholder="Дальнобойщики & Водители автобуса"></div>
        <label class="owner-toggle" style="margin-bottom:10px"><input type="checkbox" id="banner-admin-show2" checked> Показывать блок 2 (что нового)</label>
        <div class="form-group"><label class="form-label">Метка таймера (например: ДО ВЫХОДА)</label><input type="text" id="banner-admin-timerlabel" class="form-input" placeholder="ДО ВЫХОДА"></div>
        <div class="form-group"><label class="form-label">Дата и время окончания отсчёта (необязательно)</label><input type="datetime-local" id="banner-admin-timer" class="form-input"></div>
        <label class="owner-toggle" style="margin-bottom:14px"><input type="checkbox" id="banner-admin-show3" checked> Показывать блок 3 (таймер)</label>
        <div class="sep" style="margin:8px 0 14px"></div>
        <div style="font-size:12px;color:var(--cyan);letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">Кнопка-ссылка (необязательно)</div>
        <div class="form-group"><label class="form-label">Текст кнопки</label><input type="text" id="banner-admin-cta-text" class="form-input" placeholder="Подробнее"></div>
        <div class="form-group"><label class="form-label">Ссылка (URL)</label><input type="text" id="banner-admin-cta-url" class="form-input" placeholder="https://discord.gg/..."></div>
        <div style="color:var(--text);font-size:11px;margin-bottom:10px">Кнопка появится в баннере автоматически, если заполнены оба поля выше.</div>
        <button class="form-submit" onclick="saveBannerSettings()">Сохранить баннер</button>
      </div>
    </div>
    <div id="admin-server-banner-panel" style="display:none">
      <div class="sep"></div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:#4ade80;margin-bottom:4px">🟢 Баннер «Сервер запущен»</div>
      <div style="color:var(--text);font-size:13px;margin-bottom:16px">Отдельный баннер, гораздо заметнее баннера обновлений выше — со свечением и пульсацией. Включается и выключается ОДНОЙ кнопкой ниже. Виден сразу всем посетителям сайта.</div>
      <div class="profile-card">
        <div class="form-group"><label class="form-label">Текст баннера</label><input type="text" id="server-banner-text" class="form-input" placeholder="🟢 СЕРВЕР ЗАПУЩЕН! Заходите играть прямо сейчас"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px">
          <div class="form-group" style="margin-bottom:6px">
            <label class="form-label">Автозакрытие через, мин (необязательно)</label>
            <input type="number" min="1" step="1" id="server-banner-minutes" class="form-input" placeholder="Например: 5 (минимум 1)">
          </div>
          <div class="form-group" style="margin-bottom:6px">
            <label class="form-label">Расположение баннера</label>
            <select id="server-banner-position" class="form-input">
              <option value="top">⬆️ Сверху страницы</option>
              <option value="bottom">⬇️ Снизу страницы</option>
            </select>
          </div>
        </div>
        <div style="color:var(--text);font-size:11px;margin-bottom:16px">Если поле «Автозакрытие» пустое — баннер будет висеть на сайте, пока вы не выключите его этой же кнопкой. Если указать, например, 5 — баннер сам скроется через 5 минут после включения.</div>
        <button class="form-submit" id="server-banner-toggle-btn" style="background:linear-gradient(135deg,#16a34a,#22c55e);border-color:#22c55e" onclick="toggleServerLiveBanner()">🟢 Включить баннер «Сервер запущен»</button>
      </div>
    </div>
    <div id="admin-users-panel" style="display:none">
      <div class="sep"></div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:#f87171;margin-bottom:4px">⚙️ Все пользователи</div>
      <div style="color:var(--text);font-size:13px;margin-bottom:16px">Только для администрации. Пароли хранятся в защищённом виде (хэш) и никому не показываются — при необходимости используйте «Сбросить», чтобы выдать пользователю новый временный пароль. Управление доступно только для пользователей ниже вас по рангу.</div>
      <div class="profile-card" id="admin-tools-card">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;color:#fff;margin-bottom:4px">📢 Объявление игрокам</div>
        <div style="color:var(--text);font-size:12px;margin-bottom:12px">Придёт уведомлением в профиле. Оставьте ник пустым — получат ВСЕ игроки.</div>
        <div class="form-group"><input type="text" id="bc-user" class="form-input" placeholder="Ник игрока (необязательно)"></div>
        <div class="form-group"><textarea id="bc-text" class="form-input" maxlength="500" placeholder="Текст объявления"></textarea></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="form-submit" style="width:auto;padding:10px 20px" onclick="sendBroadcast()">📢 Отправить</button><button class="form-submit" style="width:auto;padding:10px 20px;background:rgba(255,255,255,.06);color:#cbd5e1" onclick="showAdminLog()">📜 Журнал действий администрации</button></div>
        <div id="admin-log-box" style="margin-top:12px;display:none;max-height:300px;overflow:auto;font-size:12px;font-family:'JetBrains Mono',monospace;color:#94a3b8"></div>
      </div>
      <div class="profile-card" style="padding:0;overflow:auto">
        <table class="salary-table" style="width:100%"><thead><tr><th style="padding:12px 14px">Ник (сайт)</th><th style="padding:12px 14px">Discord юзернейм</th><th style="padding:12px 14px">Пароль</th><th style="padding:12px 14px">В Discord?</th><th style="padding:12px 14px">Роль</th><th style="padding:12px 14px">Фракция</th><th style="padding:12px 14px">Действие</th></tr></thead><tbody id="users-table-body"></tbody></table>
      </div>
    </div>
    <div id="admin-discord-request-panel" style="display:none">
      <div class="sep"></div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:#38bdf8;margin-bottom:4px">📨 Запрос на исправление Discord-данных</div>
      <div style="color:var(--text);font-size:13px;margin-bottom:16px">Если игрока не удаётся найти в Discord — отправьте ему запрос на сайт с просьбой исправить никнейм или юзернейм.</div>
      <div class="profile-card">
        <div class="form-group"><label class="form-label">Игрок (ник на сайте)</label><input type="text" id="discord-req-username" class="form-input" placeholder="ivan_ivanov"></div>
        <div class="form-group"><label class="form-label">Комментарий игроку</label><input type="text" id="discord-req-message" class="form-input" placeholder="Например: не могу найти вас в Discord, проверьте юзернейм"></div>
        <button class="form-submit" onclick="sendDiscordFixRequest()">Отправить запрос игроку</button>
      </div>
    </div>
  </div>
</div></div>
<!-- ПРАВИЛА -->
<div class="tab" id="tab-news"><div class="container">
    <div style="margin-bottom:20px"><div class="section-title">Новости</div><div class="section-sub">События города и объявления администрации</div></div>
    <div id="news-composer" class="profile-card" style="display:none">
        <div class="nc-badge">✍️ У вас есть право публиковать новости</div>
        <div class="nc-grid">
            <div><label>Заголовок</label><input id="nc-title" maxlength="120" placeholder="О чём новость?"></div>
            <div><label>Тег</label><select id="nc-tag"><option>Объявление</option><option>Обновление</option><option>Событие</option><option>Фракции</option><option>Другое</option></select></div>
        </div>
        <div class="nc-row" id="nc-custom-wrap" style="display:none"><label>Свой тег</label><input id="nc-custom" maxlength="24" placeholder="Например: Выборы"></div>
        <label>Текст</label><textarea id="nc-text" maxlength="4000" placeholder="Текст новости…"></textarea>
        <div class="nc-row"><label>Картинка (ссылка, необязательно)</label><input id="nc-img" placeholder="https://…"></div>
        <button class="btn-primary" id="nc-send">📢 Опубликовать</button>
    </div>
    <div id="news-feed"><div style="text-align:center;color:#64748b;padding:40px">Загрузка…</div></div>
</div></div>
<div class="tab" id="tab-chat"><div class="container" style="max-width:1100px">
    <div style="margin-bottom:18px"><div class="section-title">Чаты</div><div class="section-sub">Личные сообщения и группы</div></div>
    <div id="chat-guest" class="profile-card" style="display:none;text-align:center">🔒 Войдите в аккаунт, чтобы пользоваться чатами<br><button class="btn-primary" style="margin-top:12px" onclick="openModal('auth')">Войти</button></div>
    <div id="chat-app" class="chat-app" style="display:none">
        <aside class="chat-side">
            <div class="cs-head"><b>Чаты</b><span><button id="cs-dm" title="Личное сообщение">✉️</button><button id="cs-group" title="Новая группа">👥</button></span></div>
            <div id="chat-newbox" style="display:none">
                <input id="cn-title" placeholder="Название группы" maxlength="40" style="display:none">
                <input id="cn-user" placeholder="🔍 Ник игрока…" autocomplete="off">
                <div id="cn-res"></div><div id="cn-picked"></div>
                <button id="cn-go" class="btn-primary" style="display:none;width:100%;margin-top:8px">Создать группу</button>
            </div>
            <div id="chat-list"></div>
        </aside>
        <section class="chat-main">
            <div id="chat-empty">💬<br>Выберите чат слева или начните новый</div>
            <div id="chat-room" style="display:none">
                <div class="cr-head"><button id="cr-back">←</button><div class="cr-t"><b id="cr-title"></b><small id="cr-sub"></small></div><span><button id="cr-add" title="Добавить в группу">➕</button><button id="cr-leave" title="Выйти">🚪</button></span></div>
                <div class="cr-offline" id="cr-offline">⚠️ Нет связи с сервером — пытаюсь переподключиться…</div>
                <div id="chat-msgs"></div>
                <div class="cr-input"><textarea id="chat-text" rows="1" maxlength="2000" placeholder="Сообщение…"></textarea><button id="chat-send" class="btn-primary">➤</button></div>
            </div>
        </section>
    </div>
</div></div>
<div class="tab" id="tab-bank"><div class="container" style="max-width:1100px">
    <div style="margin-bottom:18px"><div class="section-title">Банк</div><div class="section-sub">Ваш счёт в евро · переводы · кредиты · недвижимость · карты</div></div>
    <div id="bank-guest" class="profile-card" style="display:none;text-align:center">🔒 Войдите в аккаунт, чтобы пользоваться банком<br><button class="btn-primary" style="margin-top:12px" onclick="openModal('auth')">Войти</button></div>
    <div id="bank-app" style="display:none"><div id="bank-me"><div class="bk-empty">Загрузка…</div></div><div id="bank-staff"></div></div>
</div></div>
<div class="tab" id="tab-rules"><div class="container" style="max-width:900px">
  <div style="margin-bottom:24px"><div class="section-title">Правила Сервера</div><div class="section-sub">Обязательно к прочтению — незнание не освобождает от ответственности</div></div>
  <div class="portal-nav" style="margin-bottom:28px">
    <button class="portal-nav-btn active" data-rules="discord" onclick="switchRules('discord')">📕 Discord</button>
    <button class="portal-nav-btn" data-rules="rp" onclick="switchRules('rp')">📄 Правила РП</button>
    <button class="portal-nav-btn" data-rules="ic" onclick="switchRules('ic')">📘 IC Правила</button>
    <button class="portal-nav-btn" data-rules="uk" onclick="switchRules('uk')">📗 УК РФ</button>
    <button class="portal-nav-btn" data-rules="police" onclick="switchRules('police')">📙 Закон о полиции</button>
    <button class="portal-nav-btn" data-rules="admin" onclick="switchRules('admin')">📜 Для администрации</button>
    <button class="portal-nav-btn" data-rules="pdd" onclick="switchRules('pdd')">🚗 Правила ПДД</button>
  </div>
  <div id="rules-discord" class="rules-section">
    <div style="background:rgba(88,101,242,0.08);border:1px solid rgba(88,101,242,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📕</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Правила Discord сервера</div><div style="color:var(--text);font-size:13px">Нарушение = предупреждение → мут → кик → перм бан</div></div></div>
    <input type="text" class="rule-search" id="rules-discord-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('discord')"><div id="rules-discord-admin"></div><div id="rules-discord-list"></div>
  </div>
  <div id="rules-rp" class="rules-section" style="display:none">
    <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📄</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Правила по РП</div><div style="color:var(--text);font-size:13px">NON RP — неподобающее игровому миру поведение</div></div></div>
    <input type="text" class="rule-search" id="rules-rp-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('rp')"><div id="rules-rp-admin"></div><div id="rules-rp-list"></div>
  </div>
  <div id="rules-ic" class="rules-section" style="display:none">
    <div style="background:rgba(14,165,233,0.08);border:1px solid rgba(14,165,233,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📘</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">IC Правила</div><div style="color:var(--text);font-size:13px">Все игроки ведут себя как реальные люди в городе</div></div></div>
    <input type="text" class="rule-search" id="rules-ic-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('ic')"><div id="rules-ic-admin"></div><div id="rules-ic-list"></div>
  </div>
  <div id="rules-uk" class="rules-section" style="display:none">
    <div style="background:rgba(34,197,94,0.08);border:1px solid rgba(34,197,94,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📗</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Уголовный Кодекс</div><div style="color:var(--text);font-size:13px">1 год = 1 минута &nbsp;•&nbsp; 1 сутки = 10 секунд</div></div></div>
    <input type="text" class="rule-search" id="rules-uk-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('uk')"><div id="rules-uk-admin"></div><div id="rules-uk-list"></div>
  </div>
  <div id="rules-police" class="rules-section" style="display:none">
    <div style="background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📙</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Федеральный закон о полиции</div><div style="color:var(--text);font-size:13px">Уголовно-процессуальный кодекс</div></div></div>
    <input type="text" class="rule-search" id="rules-police-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('police')"><div id="rules-police-admin"></div><div id="rules-police-list"></div>
  </div>
  <div id="rules-admin" class="rules-section" style="display:none">
    <div style="background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.25);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📜</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Правила для администрации</div><div style="color:var(--text);font-size:13px">Администрация — лицо сервера</div></div></div>
    <input type="text" class="rule-search" id="rules-admin-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('admin')"><div id="rules-admin-admin"></div><div id="rules-admin-list"></div>
  </div>
  <div id="rules-pdd" class="rules-section" style="display:none">
    <div style="background:rgba(0,245,255,0.06);border:1px solid rgba(0,245,255,0.2);border-radius:16px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">🚗</span><div><div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#fff">Правила дорожного движения</div><div style="color:var(--text);font-size:13px">Движение строго по правой полосе</div></div></div>
    <input type="text" class="rule-search" id="rules-pdd-search" placeholder="🔍 Поиск по правилам..." oninput="filterRuleSection('pdd')"><div id="rules-pdd-admin"></div><div id="rules-pdd-list"></div>
  </div>
</div></div>

<!-- ===== MODALS ===== -->
<div class="modal-overlay" id="modal-auth"><div class="modal-box">
  <button class="modal-close" onclick="closeModal('auth')">&#10005;</button>
  <div class="modal-header"><div class="auth-tabs"><button class="auth-tab active" id="auth-tab-login" onclick="switchAuthTab('login')">&#1042;&#1086;&#1081;&#1090;&#1080;</button><button class="auth-tab" id="auth-tab-register" onclick="switchAuthTab('register')">&#1056;&#1077;&#1075;&#1080;&#1089;&#1090;&#1088;&#1072;&#1094;&#1080;&#1103;</button></div></div>
  <div class="modal-body">
    <div id="auth-login-form"><div class="modal-title">&#1042;&#1093;&#1086;&#1076;</div><div class="modal-sub">&#1042;&#1074;&#1077;&#1076;&#1080;&#1090;&#1077; &#1076;&#1072;&#1085;&#1085;&#1099;&#1077; &#1072;&#1082;&#1082;&#1072;&#1091;&#1085;&#1090;&#1072;</div><div class="form-group"><label class="form-label">Discord Юзернейм</label><input type="text" id="login-username" placeholder="deirexrey_legit" class="form-input"><div style="color:var(--text);font-size:11px;margin-top:5px">Ваш @юзернейм в Discord — под ним вы регистрировались</div></div><div class="form-group"><label class="form-label">&#1055;&#1072;&#1088;&#1086;&#1083;&#1100;</label><input type="password" id="login-password" class="form-input"></div><button class="form-submit" onclick="handleLogin()">&#1042;&#1086;&#1081;&#1090;&#1080;</button></div>
    <div id="auth-register-form" style="display:none"><div class="modal-title">Регистрация</div><div class="form-group"><label class="form-label">Discord Юзернейм <span style="color:#f87171">*</span></label><input type="text" id="reg-discord-username" placeholder="deirexrey_legit" class="form-input" required><div style="color:var(--text);font-size:11px;margin-top:5px">Ваш @юзернейм из настроек профиля Discord (без символа @) — именно под этим именем вы будете заходить на сайт</div></div><div class="form-group"><label class="form-label">Пароль</label><input type="password" id="reg-password" class="form-input" oninput="renderPasswordStrength()"><div id="reg-password-strength" style="font-size:11px;margin-top:5px;color:var(--text)">Минимум 8 символов, буквы и цифры разных регистров</div></div><div class="form-group"><label class="form-label">Повторите</label><input type="password" id="reg-password2" class="form-input"></div><button class="form-submit" onclick="handleRegister()">Зарегистрироваться</button></div>
  </div>
</div></div>
<div class="modal-overlay" id="modal-why"><div class="modal-box"><button class="modal-close" onclick="closeModal('why')">&#10005;</button><div class="modal-body" style="padding-top:28px"><div class="modal-title">&#1047;&#1072;&#1095;&#1077;&#1084; &#1079;&#1072;&#1093;&#1086;&#1076;&#1080;&#1090;&#1100;?</div><div class="why-item"><div class="why-num">01</div><div class="why-text"><strong>&#1046;&#1080;&#1074;&#1086;&#1081; &#1075;&#1086;&#1088;&#1086;&#1076;.</strong> &#1056;&#1077;&#1072;&#1083;&#1100;&#1085;&#1072;&#1103; &#1101;&#1082;&#1086;&#1085;&#1086;&#1084;&#1080;&#1082;&#1072;, &#1073;&#1072;&#1085;&#1082;&#1080;, &#1073;&#1080;&#1079;&#1085;&#1077;&#1089;.</div></div><div class="why-item"><div class="why-num">02</div><div class="why-text"><strong>&#1060;&#1088;&#1072;&#1082;&#1094;&#1080;&#1080;.</strong> &#1054;&#1090; &#1087;&#1086;&#1083;&#1080;&#1094;&#1080;&#1080; &#1076;&#1086; &#1054;&#1055;&#1043;.</div></div><div class="why-item"><div class="why-num">03</div><div class="why-text"><strong>&#1057;&#1086;&#1073;&#1099;&#1090;&#1080;&#1103;.</strong> &#1055;&#1086;&#1075;&#1086;&#1085;&#1080;, &#1089;&#1091;&#1076;&#1099;, &#1088;&#1077;&#1081;&#1076;&#1099;.</div></div><a href="https://discord.gg/rp9btukQV5" target="_blank" class="btn-discord" style="width:100%;justify-content:center;margin-top:8px;text-decoration:none">&#1047;&#1072;&#1081;&#1090;&#1080; &#1074; Discord</a></div></div></div>

<div class="modal-overlay" id="modal-passport"><div class="modal-box"><button class="modal-close" onclick="closeModal('passport')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1054;&#1092;&#1086;&#1088;&#1084;&#1083;&#1077;&#1085;&#1080;&#1077; &#1087;&#1072;&#1089;&#1087;&#1086;&#1088;&#1090;&#1072;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;&#1085;&#1077;&#1081;&#1084;</label><input type="text" id="passport-username" class="form-input" placeholder="Ivan_Ivanov"></div><div class="form-group"><label class="form-label">&#1060;&#1048;&#1054; *</label><input type="text" id="passport-name" class="form-input" placeholder="&#1048;&#1074;&#1072;&#1085; &#1048;&#1074;&#1072;&#1085;&#1086;&#1074;&#1080;&#1095; &#1048;&#1074;&#1072;&#1085;&#1086;&#1074;"></div><div class="form-group"><label class="form-label">&#1044;&#1072;&#1090;&#1072; &#1088;&#1086;&#1078;&#1076;&#1077;&#1085;&#1080;&#1103; *</label><input type="date" id="passport-dob" class="form-input"></div><div class="form-group"><label class="form-label">&#1052;&#1077;&#1089;&#1090;&#1086; &#1088;&#1072;&#1073;&#1086;&#1090;&#1099; *</label><input type="text" id="passport-job" class="form-input" placeholder="&#1060;&#1088;&#1072;&#1082;&#1094;&#1080;&#1103; / &#1073;&#1077;&#1079;&#1088;&#1072;&#1073;&#1086;&#1090;&#1085;&#1099;&#1081;"></div><div class="form-group"><label class="form-label">&#1055;&#1086;&#1083; *</label><select id="passport-gender" class="form-input"><option value="&#1052;&#1091;&#1078;&#1089;&#1082;&#1086;&#1081;">&#1052;&#1091;&#1078;&#1089;&#1082;&#1086;&#1081;</option><option value="&#1046;&#1077;&#1085;&#1089;&#1082;&#1080;&#1081;">&#1046;&#1077;&#1085;&#1089;&#1082;&#1080;&#1081;</option></select></div><div class="form-group"><label class="form-label">&#1041;&#1080;&#1086;&#1075;&#1088;&#1072;&#1092;&#1080;&#1103;</label><textarea id="passport-bio" class="form-input"></textarea></div><div class="form-group"><label class="form-label">&#1040;&#1076;&#1088;&#1077;&#1089;</label><input type="text" id="passport-address" class="form-input"></div><div class="form-group"><label class="form-label">&#1055;&#1086;&#1076;&#1087;&#1080;&#1089;&#1100;</label><input type="text" id="passport-sign" class="form-input" placeholder="Ivan_Ivanov"></div><button class="form-submit" onclick="submitForm('passport')">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1082;&#1091;</button></div></div></div>

<div class="modal-overlay" id="modal-medbook"><div class="modal-box"><button class="modal-close" onclick="closeModal('medbook')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1052;&#1077;&#1076;&#1080;&#1094;&#1080;&#1085;&#1089;&#1082;&#1072;&#1103; &#1082;&#1085;&#1080;&#1078;&#1082;&#1072;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;&#1085;&#1077;&#1081;&#1084;</label><input type="text" id="medbook-username" class="form-input" placeholder="Ivan_Ivanov"></div><div class="form-group"><label class="form-label">&#1060;&#1048;&#1054; *</label><input type="text" id="medbook-name" class="form-input"></div><div class="form-group"><label class="form-label">&#1044;&#1072;&#1090;&#1072; &#1088;&#1086;&#1078;&#1076;&#1077;&#1085;&#1080;&#1103;</label><input type="date" id="medbook-dob" class="form-input"></div><div class="form-group"><label class="form-label">&#1052;&#1077;&#1089;&#1090;&#1086; &#1088;&#1072;&#1073;&#1086;&#1090;&#1099; *</label><input type="text" id="medbook-job" class="form-input"></div><div class="form-group"><label class="form-label">&#1044;&#1086;&#1083;&#1078;&#1085;&#1086;&#1089;&#1090;&#1100; *</label><input type="text" id="medbook-position" class="form-input"></div><div class="form-group"><label class="form-label">&#1062;&#1077;&#1083;&#1100; *</label><input type="text" id="medbook-goal" class="form-input"></div><div class="form-group"><label class="form-label">&#1041;&#1086;&#1083;&#1077;&#1079;&#1085;&#1100;</label><select id="medbook-disease" class="form-input"><option value="M0">M0 &mdash; &#1054;&#1090;&#1089;&#1091;&#1090;&#1089;&#1090;&#1074;&#1091;&#1077;&#1090;</option><option value="M1">M1 &mdash; &#1055;&#1089;&#1080;&#1093;&#1080;&#1095;&#1077;&#1089;&#1082;&#1086;&#1077; &#1088;&#1072;&#1089;&#1089;&#1090;&#1088;&#1086;&#1081;&#1089;&#1090;&#1074;&#1086;</option><option value="M2">M2 &mdash; &#1057;&#1077;&#1088;&#1076;&#1077;&#1095;&#1085;&#1086;-&#1089;&#1086;&#1089;&#1091;&#1076;&#1080;&#1089;&#1090;&#1099;&#1077;</option><option value="M3">M3 &mdash; &#1054;&#1087;&#1086;&#1088;&#1085;&#1086;-&#1076;&#1074;&#1080;&#1075;&#1072;&#1090;&#1077;&#1083;&#1100;&#1085;&#1099;&#1081;</option><option value="M4">M4 &mdash; &#1061;&#1088;&#1086;&#1085;&#1080;&#1095;&#1077;&#1089;&#1082;&#1080;&#1077;</option><option value="M5">M5 &mdash; &#1040;&#1083;&#1083;&#1077;&#1088;&#1075;&#1080;&#1103;</option></select></div><div class="form-group"><label class="form-label">&#1055;&#1088;&#1080;&#1084;&#1077;&#1095;&#1072;&#1085;&#1080;&#1077;</label><textarea id="medbook-note" class="form-input"></textarea></div><button class="form-submit" onclick="submitForm('medbook')">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1082;&#1091;</button></div></div></div>

<div class="modal-overlay" id="modal-license"><div class="modal-box"><button class="modal-close" onclick="closeModal('license')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1051;&#1080;&#1094;&#1077;&#1085;&#1079;&#1080;&#1103; &#1085;&#1072; &#1086;&#1088;&#1091;&#1078;&#1080;&#1077;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;&#1085;&#1077;&#1081;&#1084;</label><input type="text" id="license-username" class="form-input" placeholder="Ivan_Ivanov"></div><div class="form-group"><label class="form-label">&#1060;&#1048;&#1054; *</label><input type="text" id="license-name" class="form-input"></div><div class="form-group"><label class="form-label">&#1044;&#1072;&#1090;&#1072; &#1088;&#1086;&#1078;&#1076;&#1077;&#1085;&#1080;&#1103;</label><input type="date" id="license-dob" class="form-input"></div><div class="form-group"><label class="form-label">&#1052;&#1077;&#1089;&#1090;&#1086; &#1088;&#1072;&#1073;&#1086;&#1090;&#1099; *</label><input type="text" id="license-job" class="form-input"></div><div class="form-group"><label class="form-label">&#1060;&#1088;&#1072;&#1082;&#1094;&#1080;&#1103;</label><select id="license-faction" class="form-input"><option>&#1043;&#1088;&#1072;&#1078;&#1076;&#1072;&#1085;&#1089;&#1082;&#1080;&#1081;</option><option>&#1055;&#1072;&#1090;&#1088;&#1091;&#1083;&#1100;&#1085;&#1072;&#1103; &#1055;&#1086;&#1083;&#1080;&#1094;&#1080;&#1103; (&#1044;&#1055;&#1057;)</option><option>&#1060;&#1057;&#1041;</option><option>&#1060;&#1057;&#1054;</option><option>&#1057;&#1054;&#1041;&#1056;</option><option>&#1055;&#1088;&#1086;&#1082;&#1091;&#1088;&#1072;&#1090;&#1091;&#1088;&#1072;</option><option>&#1040;&#1076;&#1074;&#1086;&#1082;&#1072;&#1090;&#1091;&#1088;&#1072;</option><option>&#1042;&#1077;&#1088;&#1093;&#1086;&#1074;&#1085;&#1099;&#1081; &#1057;&#1091;&#1076;</option><option>&#1043;&#1058;&#1056;&#1050;</option><option>&#1052;&#1063;&#1057;</option><option>&#1043;&#1086;&#1088;&#1086;&#1076;&#1089;&#1082;&#1072;&#1103; &#1041;&#1086;&#1083;&#1100;&#1085;&#1080;&#1094;&#1072;</option><option>&#1061;&#1040;&#1056;&#1057;</option><option>&#1054;&#1055;&#1043;</option><option>&#1052;&#1072;&#1092;&#1080;&#1103;</option></select></div><div class="form-group"><label class="form-label">&#1047;&#1072;&#1095;&#1077;&#1084; &#1085;&#1091;&#1078;&#1085;&#1086; &#1086;&#1088;&#1091;&#1078;&#1080;&#1077;? *</label><textarea id="license-reason" class="form-input"></textarea></div>
<div class="form-group"><label class="form-label">&#1042;&#1099;&#1073;&#1077;&#1088;&#1080;&#1090;&#1077; &#1086;&#1088;&#1091;&#1078;&#1080;&#1077; *</label><div id="weapons-checkboxes" style="background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:4px">
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G1" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G1 &mdash; &#1061;&#1086;&#1083;&#1086;&#1076;&#1085;&#1086;&#1077; &#1086;&#1088;&#1091;&#1078;&#1080;&#1077;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G2" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G2 &mdash; &#1055;&#1080;&#1089;&#1090;&#1086;&#1083;&#1077;&#1090;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G3" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G3 &mdash; &#1044;&#1088;&#1086;&#1073;&#1086;&#1074;&#1080;&#1082;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G4" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G4 &mdash; &#1052;&#1055; 5</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G5" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G5 &mdash; M4 &#1050;&#1072;&#1088;&#1072;&#1073;&#1080;&#1085;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G6" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G6 &mdash; G36</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G7" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G7 &mdash; &#1057;&#1085;&#1072;&#1081;&#1087;&#1077;&#1088;&#1089;&#1082;&#1072;&#1103; &#1074;&#1080;&#1085;&#1090;&#1086;&#1074;&#1082;&#1072;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G8" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G8 &mdash; &#1055;&#1080;&#1089;&#1090;&#1086;&#1083;&#1077;&#1090;-&#1087;&#1091;&#1083;&#1077;&#1084;&#1105;&#1090;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G9" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G9 &mdash; &#1043;&#1088;&#1072;&#1085;&#1072;&#1090;&#1086;&#1084;&#1105;&#1090;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G10" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">G10 &mdash; &#1058;&#1103;&#1078;&#1105;&#1083;&#1086;&#1077; &#1074;&#1086;&#1086;&#1088;&#1091;&#1078;&#1077;&#1085;&#1080;&#1077;</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px;border-top:1px solid var(--border);margin-top:4px;padding-top:10px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="G+" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:var(--cyan);font-size:14px;font-weight:700">G+ &mdash; &#1042;&#1089;&#1105; &#1086;&#1088;&#1091;&#1078;&#1080;&#1077;</span></label>
</div><div style="color:var(--text);font-size:11px;margin-top:6px">&#1054;&#1090;&#1084;&#1077;&#1090;&#1100;&#1090;&#1077; &#1086;&#1076;&#1085;&#1086; &#1080;&#1083;&#1080; &#1085;&#1077;&#1089;&#1082;&#1086;&#1083;&#1100;&#1082;&#1086;</div></div>
<div class="form-group"><label class="form-label">&#1055;&#1086;&#1076;&#1087;&#1080;&#1089;&#1100;</label><input type="text" id="license-sign" class="form-input" placeholder="Ivan_Ivanov"></div>
<button class="form-submit" onclick="submitForm('license')">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1082;&#1091;</button></div></div></div>

<div class="modal-overlay" id="modal-driving-license"><div class="modal-box"><button class="modal-close" onclick="closeModal('driving-license')">✕</button><div class="modal-header"><div class="modal-title">Права на вождение</div></div><div class="modal-body">
<div class="form-group"><label class="form-label">Никнейм</label><input type="text" id="dl-username" class="form-input" placeholder="Ivan_Ivanov"></div>
<div class="form-group"><label class="form-label">ФИО *</label><input type="text" id="dl-name" class="form-input"></div>
<div class="form-group"><label class="form-label">Дата рождения *</label><input type="date" id="dl-dob" class="form-input"></div>
<div class="form-group"><label class="form-label">Место работы *</label><input type="text" id="dl-job" class="form-input"></div>
<div class="form-group"><label class="form-label">Зачем нужны права? *</label><textarea id="dl-reason" class="form-input"></textarea></div>
<div class="form-group"><label class="form-label">Выберите категории *</label><div id="dl-categories" style="background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:4px">
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="A" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">A — Мотоциклы</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="B" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">B — Легковой транспорт</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="C" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">C — Грузовой транспорт</span></label>
<label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:7px 4px;border-radius:8px" onmouseover="this.style.background='rgba(0,245,255,0.06)'" onmouseout="this.style.background=''"><input type="checkbox" value="D" style="accent-color:var(--cyan);width:16px;height:16px"><span style="color:#e2e8f0;font-size:14px">D — Автобусы</span></label>
</div><div style="color:var(--text);font-size:11px;margin-top:6px">Отметьте одну или несколько категорий</div></div>
<div class="form-group"><label class="form-label">Подпись</label><input type="text" id="dl-sign" class="form-input" placeholder="Ivan_Ivanov"></div>
<button class="form-submit" onclick="submitForm('driving-license')">Подать заявку</button>
</div></div></div>

<div class="modal-overlay" id="modal-faction-join"><div class="modal-box"><button class="modal-close" onclick="closeModal('faction-join')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1042;&#1089;&#1090;&#1091;&#1087;&#1083;&#1077;&#1085;&#1080;&#1077; &#1074;&#1086; &#1092;&#1088;&#1072;&#1082;&#1094;&#1080;&#1102;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;&#1085;&#1077;&#1081;&#1084;</label><input type="text" id="faction-username" class="form-input" placeholder="Ivan_Ivanov"></div><div class="form-group"><label class="form-label">Roblox Nickname | @Username *</label><input type="text" id="faction-roblox" class="form-input"></div><div class="form-group"><label class="form-label">&#1048;&#1084;&#1103; &#1080; &#1092;&#1072;&#1084;&#1080;&#1083;&#1080;&#1103; *</label><input type="text" id="faction-realname" class="form-input"></div><div class="form-group"><label class="form-label">&#1052;&#1077;&#1076;. &#1082;&#1085;&#1080;&#1078;&#1082;&#1072;?</label><select id="faction-medbook" class="form-input"><option value="&#1044;&#1072;">&#1044;&#1072;</option><option value="&#1053;&#1077;&#1090;">&#1053;&#1077;&#1090;</option></select></div><div class="form-group"><label class="form-label">&#1060;&#1088;&#1072;&#1082;&#1094;&#1080;&#1103; *</label><select id="faction-name" class="form-input"><option>&#1060;&#1057;&#1041;</option><option>&#1060;&#1057;&#1054;</option><option>&#1057;&#1054;&#1041;&#1056;</option><option>&#1055;&#1072;&#1090;&#1088;&#1091;&#1083;&#1100;&#1085;&#1072;&#1103; &#1055;&#1086;&#1083;&#1080;&#1094;&#1080;&#1103; (&#1044;&#1055;&#1057;)</option><option>&#1055;&#1088;&#1086;&#1082;&#1091;&#1088;&#1072;&#1090;&#1091;&#1088;&#1072;</option><option>&#1040;&#1076;&#1074;&#1086;&#1082;&#1072;&#1090;&#1091;&#1088;&#1072;</option><option>&#1042;&#1077;&#1088;&#1093;&#1086;&#1074;&#1085;&#1099;&#1081; &#1057;&#1091;&#1076;</option><option>&#1043;&#1058;&#1056;&#1050;</option><option>&#1052;&#1063;&#1057;</option><option>&#1043;&#1086;&#1088;&#1086;&#1076;&#1089;&#1082;&#1072;&#1103; &#1041;&#1086;&#1083;&#1100;&#1085;&#1080;&#1094;&#1072;</option><option>&#1061;&#1040;&#1056;&#1057;</option></select></div><div class="form-group"><label class="form-label">&#1041;&#1080;&#1086;</label><textarea id="faction-bio" class="form-input"></textarea></div><button class="form-submit" onclick="submitForm('faction-join')">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1083;&#1077;&#1085;&#1080;&#1077;</button></div></div></div>

<div class="modal-overlay" id="modal-court"><div class="modal-box"><button class="modal-close" onclick="closeModal('court')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1074; &#1089;&#1091;&#1076;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1042;&#1072;&#1096; &#1085;&#1080;&#1082;</label><input type="text" id="court-plaintiff" class="form-input"></div><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082; &#1086;&#1090;&#1074;&#1077;&#1090;&#1095;&#1080;&#1082;&#1072;</label><input type="text" id="court-defendant" class="form-input"></div><div class="form-group"><label class="form-label">&#1057;&#1091;&#1090;&#1100; &#1080;&#1089;&#1082;&#1072;</label><textarea id="court-claim" class="form-input"></textarea></div><div class="form-group"><label class="form-label">&#1044;&#1086;&#1082;&#1072;&#1079;&#1072;&#1090;&#1077;&#1083;&#1100;&#1089;&#1090;&#1074;&#1072;</label><textarea id="court-evidence" class="form-input"></textarea></div><button class="form-submit" onclick="submitForm('court')">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1080;&#1089;&#1082;</button></div></div></div>

<div class="modal-overlay" id="modal-government"><div class="modal-box"><button class="modal-close" onclick="closeModal('government')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1054;&#1073;&#1088;&#1072;&#1097;&#1077;&#1085;&#1080;&#1077; &#1074; &#1055;&#1088;&#1072;&#1074;&#1080;&#1090;&#1077;&#1083;&#1100;&#1089;&#1090;&#1074;&#1086;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="gov-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1058;&#1077;&#1084;&#1072;</label><select id="gov-type" class="form-input"><option>&#1046;&#1072;&#1083;&#1086;&#1073;&#1072;</option><option>&#1055;&#1088;&#1077;&#1076;&#1083;&#1086;&#1078;&#1077;&#1085;&#1080;&#1077;</option><option>&#1055;&#1088;&#1086;&#1089;&#1100;&#1073;&#1072;</option><option>&#1044;&#1088;&#1091;&#1075;&#1086;&#1077;</option></select></div><div class="form-group"><label class="form-label">&#1058;&#1077;&#1082;&#1089;&#1090;</label><textarea id="gov-text" class="form-input"></textarea></div><button class="form-submit" onclick="submitForm('government')">&#1054;&#1090;&#1087;&#1088;&#1072;&#1074;&#1080;&#1090;&#1100;</button></div></div></div>

<div class="modal-overlay" id="modal-lawyer"><div class="modal-box"><button class="modal-close" onclick="closeModal('lawyer')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1054;&#1073;&#1088;&#1072;&#1097;&#1077;&#1085;&#1080;&#1077; &#1082; &#1040;&#1076;&#1074;&#1086;&#1082;&#1072;&#1090;&#1091;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="lawyer-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1057;&#1080;&#1090;&#1091;&#1072;&#1094;&#1080;&#1103;</label><select id="lawyer-situation" class="form-input"><option>&#1040;&#1088;&#1077;&#1089;&#1090; / &#1047;&#1072;&#1076;&#1077;&#1088;&#1078;&#1072;&#1085;&#1080;&#1077;</option><option>&#1057;&#1091;&#1076;&#1077;&#1073;&#1085;&#1086;&#1077; &#1076;&#1077;&#1083;&#1086;</option><option>&#1053;&#1072;&#1088;&#1091;&#1096;&#1077;&#1085;&#1080;&#1077; &#1087;&#1088;&#1072;&#1074;</option><option>&#1044;&#1088;&#1091;&#1075;&#1086;&#1077;</option></select></div><div class="form-group"><label class="form-label">&#1054;&#1087;&#1080;&#1089;&#1072;&#1085;&#1080;&#1077;</label><textarea id="lawyer-text" class="form-input"></textarea></div><button class="form-submit" onclick="submitForm('lawyer')">&#1047;&#1072;&#1087;&#1088;&#1086;&#1089;&#1080;&#1090;&#1100; &#1087;&#1086;&#1084;&#1086;&#1097;&#1100;</button></div></div></div>

<div class="modal-overlay" id="modal-appeal"><div class="modal-box"><button class="modal-close" onclick="closeModal('appeal')">✕</button><div class="modal-header"><div class="modal-title" id="appeal-modal-title">Обращение к администрации</div></div><div class="modal-body">
  <input type="hidden" id="appeal-type-value">
  <div class="form-group"><label class="form-label">Ваш ник</label><input type="text" id="appeal-username" class="form-input"></div>
  <div class="form-group"><label class="form-label">На кого/на какую фракцию (ник или название)</label><input type="text" id="appeal-target" class="form-input" placeholder="Например: Иванов_Иван или ФСБ"></div>
  <div class="form-group"><label class="form-label">Причина <span style="color:#f87171">*</span></label><textarea id="appeal-text" class="form-input" placeholder="Опишите ситуацию подробно — что произошло и почему вы подаёте это обращение"></textarea></div>
  <div class="form-group"><label style="display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--text);cursor:pointer"><input type="checkbox" id="appeal-confirm" style="margin-top:3px;flex-shrink:0"> Подтверждаю, что указанная информация достоверна, и готов(а) предоставить доказательства при необходимости</label></div>
  <button class="form-submit" onclick="submitForm('appeal')">Отправить обращение</button>
</div></div></div>

<div class="modal-overlay" id="modal-home"><div class="modal-box"><button class="modal-close" onclick="closeModal('home')">✕</button><div class="modal-header"><div class="modal-title">Приобретение дома</div></div><div class="modal-body">
  <div class="form-group"><label class="form-label">Ваш ник</label><input type="text" id="home-username" class="form-input"></div>
  <div class="form-group"><label class="form-label">Номер дома <span style="color:#f87171">*</span></label><input type="text" id="home-house" class="form-input" placeholder="Номер дома из Discord-канала со списком домов"><div style="color:var(--text);font-size:11px;margin-top:5px">Посмотрите актуальный список свободных домов и их номера в соответствующем канале Discord</div></div>
  <div class="form-group"><label class="form-label">Комментарий (необязательно)</label><textarea id="home-comment" class="form-input" placeholder="Например, способ оплаты"></textarea></div>
  <button class="form-submit" onclick="submitForm('home')">Отправить заявку</button>
</div></div></div>

<div class="modal-overlay" id="modal-credit"><div class="modal-box"><button class="modal-close" onclick="closeModal('credit')">✕</button><div class="modal-header"><div class="modal-title">Оформление кредита</div></div><div class="modal-body">
  <div class="form-group"><label class="form-label">Ваш ник</label><input type="text" id="credit-username" class="form-input"></div>
  <div class="form-group"><label class="form-label">Тип кредита</label><select id="credit-type" class="form-input">
    <option>Жильё</option>
    <option>Авто</option>
    <option>Бизнес</option>
  </select></div>
  <div class="form-group"><label class="form-label">Для чего нужен кредит <span style="color:#f87171">*</span></label><textarea id="credit-purpose" class="form-input" placeholder="Опишите цель кредита"></textarea></div>
  <div class="form-group"><label class="form-label">Сумма кредита <span style="color:#f87171">*</span></label><input type="text" id="credit-amount" class="form-input" placeholder="Например: 50000"></div>
  <div class="form-group"><label class="form-label">Комментарий (необязательно)</label><textarea id="credit-comment" class="form-input"></textarea></div>
  <button class="form-submit" onclick="submitForm('credit')">Отправить заявку</button>
</div></div></div>

<div class="modal-overlay" id="modal-opg-create"><div class="modal-box"><button class="modal-close" onclick="closeModal('opg-create')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1057;&#1086;&#1079;&#1076;&#1072;&#1090;&#1100; &#1054;&#1055;&#1043;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="opg-create-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1053;&#1072;&#1079;&#1074;&#1072;&#1085;&#1080;&#1077; *</label><input type="text" id="opg-create-name" class="form-input"></div><div class="form-group"><label class="form-label">&#1054;&#1087;&#1080;&#1089;&#1072;&#1085;&#1080;&#1077;</label><textarea id="opg-create-desc" class="form-input"></textarea></div><div class="form-group"><label class="form-label">&#1058;&#1077;&#1075; (3-4 &#1089;&#1080;&#1084;&#1074;&#1086;&#1083;&#1072;)</label><input type="text" id="opg-create-tag" class="form-input" maxlength="4"></div><button class="form-submit" onclick="submitCreateOpg()">&#1057;&#1086;&#1079;&#1076;&#1072;&#1090;&#1100; &#1054;&#1055;&#1043;</button></div></div></div>

<div class="modal-overlay" id="modal-opg-join"><div class="modal-box"><button class="modal-close" onclick="closeModal('opg-join')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1042;&#1089;&#1090;&#1091;&#1087;&#1080;&#1090;&#1100; &#1074; &#1054;&#1055;&#1043;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="opg-join-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1042;&#1099;&#1073;&#1077;&#1088;&#1080;&#1090;&#1077; &#1054;&#1055;&#1043;</label><select id="opg-join-select" class="form-input"></select></div><div class="form-group"><label class="form-label">&#1055;&#1086;&#1095;&#1077;&#1084;&#1091; &#1093;&#1086;&#1090;&#1080;&#1090;&#1077; &#1074;&#1089;&#1090;&#1091;&#1087;&#1080;&#1090;&#1100;?</label><textarea id="opg-join-reason" class="form-input"></textarea></div><button class="form-submit" onclick="submitJoinOpg()">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1082;&#1091;</button></div></div></div>

<div class="modal-overlay" id="modal-mafia-create"><div class="modal-box"><button class="modal-close" onclick="closeModal('mafia-create')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1057;&#1086;&#1079;&#1076;&#1072;&#1090;&#1100; &#1052;&#1072;&#1092;&#1080;&#1102;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="mafia-create-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1053;&#1072;&#1079;&#1074;&#1072;&#1085;&#1080;&#1077; *</label><input type="text" id="mafia-create-name" class="form-input"></div><div class="form-group"><label class="form-label">&#1054;&#1087;&#1080;&#1089;&#1072;&#1085;&#1080;&#1077;</label><textarea id="mafia-create-desc" class="form-input"></textarea></div><button class="form-submit" onclick="submitCreateMafia()">&#1057;&#1086;&#1079;&#1076;&#1072;&#1090;&#1100; &#1052;&#1072;&#1092;&#1080;&#1102;</button></div></div></div>

<div class="modal-overlay" id="modal-mafia-join"><div class="modal-box"><button class="modal-close" onclick="closeModal('mafia-join')">&#10005;</button><div class="modal-header"><div class="modal-title">&#1042;&#1089;&#1090;&#1091;&#1087;&#1080;&#1090;&#1100; &#1074; &#1052;&#1072;&#1092;&#1080;&#1102;</div></div><div class="modal-body"><div class="form-group"><label class="form-label">&#1053;&#1080;&#1082;</label><input type="text" id="mafia-join-username" class="form-input"></div><div class="form-group"><label class="form-label">&#1055;&#1086;&#1095;&#1077;&#1084;&#1091; &#1093;&#1086;&#1090;&#1080;&#1090;&#1077; &#1074;&#1089;&#1090;&#1091;&#1087;&#1080;&#1090;&#1100;?</label><textarea id="mafia-join-reason" class="form-input"></textarea></div><button class="form-submit" onclick="submitJoinMafia()">&#1055;&#1086;&#1076;&#1072;&#1090;&#1100; &#1079;&#1072;&#1103;&#1074;&#1082;&#1091;</button></div></div></div>

<div class="modal-overlay" id="modal-credit"><div class="modal-box"><button class="modal-close" onclick="closeModal('credit')">&#10005;</button><div class="modal-header"><div class="modal-title">Заявка на кредит</div><div class="modal-sub">Кредитование граждан и организаций</div></div><div class="modal-body">
<div class="form-group"><label class="form-label">Ваш Nickname</label><input type="text" id="credit-username" class="form-input" placeholder="Ivan_Ivanov"></div>
<div class="form-group"><label class="form-label">Ваша фракция и занимаемая должность</label><input type="text" id="credit-faction" class="form-input" placeholder="Например: Горадминистрация, Мэр"></div>
<div class="form-group"><label class="form-label">Ксерокопия паспорта и трудовой книжки</label><input type="text" id="credit-docs" class="form-input" placeholder="Ссылка на скриншот документов (Imgur, Discord)"></div>
<div class="form-group"><label class="form-label">Желаемая сумма кредита (€)</label><input type="number" id="credit-amount" class="form-input" placeholder="10000"></div>
<div class="form-group"><label class="form-label">Срок кредита</label><select id="credit-term" class="form-input"><option value="1 неделя">1 неделя</option><option value="2 недели">2 недели</option><option value="3 недели">3 недели</option></select></div>
<div class="form-group"><label class="form-label">Цель получения кредита</label><input type="text" id="credit-purpose" class="form-input" placeholder="Покупка дома, авто, бизнес"></div>
<div class="form-group"><label class="form-label">Согласие с условиями</label><select id="credit-agree" class="form-input"><option value="Да">Да, согласен(а) — при неуплате имущество конфискуется, наступает уголовная ответственность</option><option value="Нет">Нет</option></select></div>
<div class="form-group"><label class="form-label">Подпись</label><input type="text" id="credit-sign" class="form-input" placeholder="Ivan_Ivanov"></div>
<div class="form-group"><label class="form-label">Дата</label><input type="date" id="credit-date" class="form-input"></div>
<button class="form-submit" onclick="submitForm('credit')">Подать заявку на кредит</button>
</div></div></div>

<div class="fullscreen-cs" id="fullscreen-cs">
  <button class="fullscreen-cs-close fullscreen-cs-x" onclick="closeComingSoon()">&#10005;</button>
  <div class="fullscreen-cs-icon" id="fs-cs-icon">🏠</div>
  <div class="fullscreen-cs-title" id="fs-cs-title">Скоро!</div>
  <div class="fullscreen-cs-desc" id="fs-cs-desc">Раздел в разработке.</div>
  <button class="fullscreen-cs-close" onclick="closeComingSoon()">← Вернуться в портал</button>
</div>

<script src="app.js?v=20261216"></script>
<script>
/* NOVOSIBIRSK RP — редизайн v1: плавное появление блоков при открытии вкладок.
   Логику сайта не меняет. Если скрипт сломается — через 2.5 с всё показывается. */
(function () {
  var root = document.documentElement;
  root.classList.add('rd-js');
  var SEL = '.hero, .faction-card, .profile-card, [class*="card"]:not(.modal-box), .tab.active > div > *';
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (items) {
    items.forEach(function (it) {
      if (it.isIntersecting) { it.target.classList.add('rd-in'); io.unobserve(it.target); }
    });
  }, { threshold: 0.08 }) : null;

  function prepare(scope) {
    var n = 0;
    (scope || document).querySelectorAll(SEL).forEach(function (el) {
      if (el.dataset.rd || el.closest('.modal-box, nav')) return;
      el.dataset.rd = '1';
      el.classList.add('rd-reveal');
      el.style.setProperty('--rd-delay', Math.min(n++, 10) * 0.05 + 's');
      if (io) io.observe(el); else el.classList.add('rd-in');
    });
  }

  var timer;
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { prepare(); }, 30); }

  function start() {
    prepare();
    // Блоки, которые сайт рисует позже (Портал, Профиль, правила и т.д.)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    // Запасной выход: если что-то не показалось — показываем всё
    setTimeout(function () {
      document.querySelectorAll('.rd-reveal').forEach(function (e) { e.classList.add('rd-in'); });
    }, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== v2: разметка профиля по блокам + быстрый старт на главной ===== */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function quickStart() {
    var tab = $('tab-main'), hero = tab && tab.querySelector('.hero'); if (!hero) return;
    var box = $('rd-quick-start');
    if (!box) { box = document.createElement('div'); box.id = 'rd-quick-start'; hero.parentNode.insertBefore(box, hero.nextSibling); }
    var u = window.currentUser;
    var t = u
      ? [['🪪', 'Оформить паспорт', 'Первый шаг в городе', "requireAuth(function(){openModal('passport')})"], ['📄', 'Мои документы', 'Статус заявлений', "navigateTo('portal');switchPortal('mydocs')"], ['📜', 'Правила сервера', 'Чтобы не словить наказание', "navigateTo('rules')"]]
      : [['🔑', 'Создать аккаунт', 'Это займёт минуту', "openModal('auth')"], ['🏛️', 'Городской портал', 'Документы и услуги', "navigateTo('portal')"], ['📜', 'Правила сервера', 'Прочитай перед игрой', "navigateTo('rules')"]];
    var html = t.map(function (x) { return '<button class="rd-qs" onclick="' + x[3] + '"><i>' + x[0] + '</i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></button>'; }).join('');
    if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
  }
  function tick() { try { quickStart(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 1500);
})();

/* ===== v3: профиль-обложка с вкладками, главная (шаги/новости/FAQ), категории портала ===== */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var store = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- ГЛАВНАЯ ---------- */
  var newsAt = 0;
  function mainExtras() {
    var tab = $('tab-main'), cont = tab && tab.querySelector('.container'), stats = cont && cont.querySelector('.stats'); if (!stats) return;
    if (!$('rd-steps')) {
      var s = document.createElement('div'); s.id = 'rd-steps'; s.className = 'rd-block';
      s.innerHTML = '<div class="rd-h">Как начать</div><div class="rd-steps"><div class="rd-step"><em>01</em><b>Создай аккаунт</b><span>Регистрация по Discord-юзернейму занимает минуту.</span></div><div class="rd-step"><em>02</em><b>Оформи паспорт</b><span>Это твой документ жителя города, без него дальше никак.</span></div><div class="rd-step"><em>03</em><b>Выбери путь</b><span>Вступай во фракцию, открой бизнес или живи как гражданин.</span></div></div>';
      stats.parentNode.insertBefore(s, stats.nextSibling);
      var n = document.createElement('div'); n.id = 'rd-news'; n.className = 'rd-block'; n.innerHTML = '<div class="rd-h">Последние новости <button class="ah-chip" style="margin-left:auto" onclick="navigateTo(\'news\')">Все новости →</button><button class="ah-chip" id="rd-news-write" style="display:none" onclick="navigateTo(\'news\')">✍️ Написать</button></div><div class="rd-news"><div class="rd-nw" style="opacity:.6">Загрузка…</div></div>';
      s.parentNode.insertBefore(n, s.nextSibling);
      var f = document.createElement('div'); f.id = 'rd-faq'; f.className = 'rd-block rd-faq';
      f.innerHTML = '<div class="rd-h">Частые вопросы</div><details><summary>Как вступить во фракцию?</summary><p>Открой Портал → «Вступить во фракцию», выбери организацию и заполни заявление. После одобрения роль в Discord выдастся автоматически.</p></details><details><summary>Где смотреть статус заявки?</summary><p>В Портале, раздел «Мои документы», а также в Профиле во вкладке «Обзор»: там виден счётчик заявок.</p></details><details><summary>Забыл пароль, что делать?</summary><p>Напиши администрации в Discord: пароль сбросят и выдадут временный, который потом можно сменить в Профиле → «Настройки».</p></details><details><summary>Почему не приходит роль в Discord?</summary><p>Проверь, что в Профиле указан правильный Discord-юзернейм и ты состоишь на сервере.</p></details>';
      cont.appendChild(f);
    }
    var wb = $('rd-news-write'), cu = window.currentUser;
    if (wb) wb.style.display = cu && (cu.role === 'Главный Владелец' || cu.role === 'Заместитель Главного Владельца' || cu.faction === 'ГТРК') ? '' : 'none';
    if (typeof db === 'function' && Date.now() - newsAt > 30000) {
      newsAt = Date.now();
      db('news?order=created_at.desc&limit=3').then(function (rows) {
        var box = $('rd-news'); if (!box || !rows) return;
        box.style.display = '';
        if (!rows.length) { box.querySelector('.rd-news').innerHTML = '<div class="rd-nw" style="opacity:.7">Пока новостей нет. Скоро здесь появятся свежие объявления.</div>'; return; }
        box.querySelector('.rd-news').innerHTML = rows.map(function (r) {
          var t = r.custom_tag || r.tag || 'Новость', d = r.created_at ? new Date(r.created_at).toLocaleDateString('ru-RU') : '';
          return '<div class="rd-nw" style="cursor:pointer" onclick="navigateTo(\'news\')"><span class="tg">' + esc(t) + '</span><b>' + esc(r.title) + '</b><p>' + esc(String(r.text || '').slice(0, 140)) + (String(r.text || '').length > 140 ? '…' : '') + '</p><small>' + esc(r.author || '') + (d ? ' · ' + d : '') + '</small></div>';
        }).join('');
      }).catch(function () {});
    }
  }

  function tick() { try { mainExtras(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 1200);
})();

/* ===== ПОЛНЫЙ РЕДИЗАЙН: живая панель в шапке, каталог фракций, порядок блоков, помощь в портале ===== */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var txt = function (id) { var e = $(id); return e ? e.textContent.trim() : '--'; };
  var DISCORD = 'https://discord.gg/rp9btukQV5';
  var cat = 'Все', q = '';

  function live() {
    var hero = document.querySelector('#tab-main .hero'); if (!hero) return;
    var box = $('rd-live');
    if (!box) { box = document.createElement('div'); box.id = 'rd-live'; hero.appendChild(box); }
    var html = '<div class="lv-h"><i></i>Город сейчас</div><div class="lv-g"><div class="lv-t"><div class="lv-n">' + txt('stat-discord-online') + '</div><div class="lv-l">🟢 ОНЛАЙН В DISCORD</div></div><div class="lv-t"><div class="lv-n">' + txt('stat-discord-members') + '</div><div class="lv-l">УЧАСТНИКОВ</div></div><div class="lv-t"><div class="lv-n">14</div><div class="lv-l">ФРАКЦИЙ</div></div></div><a class="lv-b" href="' + DISCORD + '" target="_blank" rel="noopener">ПРИСОЕДИНИТЬСЯ</a>';
    if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
  }

  function applyDir() {
    document.querySelectorAll('#tab-main .faction-category').forEach(function (c) {
      var title = (c.querySelector('.section-title') || {}).textContent || '', any = false;
      c.querySelectorAll('.faction-card').forEach(function (f) {
        var ok = !q || f.textContent.toLowerCase().indexOf(q) >= 0;
        f.classList.toggle('rd-hide-cat', !ok); if (ok) any = true;
      });
      c.classList.toggle('rd-hide-cat', !(any && (cat === 'Все' || title.trim() === cat)));
    });
  }

  function directory() {
    var cats = document.querySelectorAll('#tab-main .faction-category'); if (!cats.length) return;
    if (!$('rd-fdir')) {
      var bar = document.createElement('div'); bar.id = 'rd-fdir';
      var inp = document.createElement('input'); inp.placeholder = '🔍 Найти фракцию…';
      inp.addEventListener('input', function () { q = inp.value.trim().toLowerCase(); applyDir(); });
      bar.appendChild(inp);
      ['Все'].concat(Array.prototype.map.call(cats, function (c) { return (c.querySelector('.section-title') || {}).textContent.trim(); })).forEach(function (name) {
        var b = document.createElement('button'); b.className = 'ah-chip' + (name === 'Все' ? ' on' : ''); b.textContent = name;
        b.onclick = function () { cat = name; Array.prototype.forEach.call(bar.querySelectorAll('.ah-chip'), function (x) { x.classList.toggle('on', x === b); }); applyDir(); };
        bar.appendChild(b);
      });
      cats[0].parentNode.insertBefore(bar, cats[0]);
    }
  }

  function order() {
    var cont = document.querySelector('#tab-main .container'), faq = $('rd-faq'), st = $('rd-steps'), nw = $('rd-news'), qs = $('rd-quick-start');
    if (!cont || !faq || !st || !nw || !qs || cont.dataset.ord) return;
    cont.dataset.ord = '1';
    qs.parentNode.insertBefore(nw, qs.nextSibling);  // новости — сразу под быстрым стартом
    cont.appendChild(st); cont.appendChild(faq);      // «Как начать» и вопросы — в самом низу  // фракции выше, справочные блоки ниже
  }

  function tick() { try { live(); directory(); order(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 1200);
})();

/* ===== НОВОСТИ: вкладка, лента, публикация (Владелец, Зам. Владельца, ГТРК) ===== */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  try { if (VALID_TABS.indexOf('news') < 0) VALID_TABS.push('news'); delete LEGACY_TAB_REDIRECTS.news; } catch (e) {}
  if (/^#news/.test(location.hash)) { try { switchTab('news', false); } catch (e) {} }

  function canPost(u) { return !!u && (u.role === 'Главный Владелец' || u.role === 'Заместитель Главного Владельца' || u.faction === 'ГТРК'); }
  var loadedAt = 0, loading = false;

  function render(rows) {
    var feed = $('news-feed'); if (!feed) return;
    var can = canPost(window.currentUser);
    if (!rows.length) { feed.innerHTML = '<div class="empty" style="text-align:center;color:#64748b;padding:40px">Пока новостей нет' + (can ? ' — опубликуйте первую!' : '.') + '</div>'; return; }
    feed.innerHTML = rows.map(function (r) {
      var t = r.custom_tag || r.tag || 'Новость', d = r.created_at ? new Date(r.created_at).toLocaleString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      var img = r.image_url && /^https?:\/\//i.test(r.image_url) ? '<img src="' + esc(r.image_url) + '" alt="" loading="lazy" onerror="this.remove()">' : '';
      return '<div class="nw-card">' + img + '<div class="nw-body"><span class="tg">' + esc(t) + '</span><h3>' + esc(r.title) + '</h3><div class="tx">' + esc(r.text) + '</div><div class="nw-foot"><span>✍️ ' + esc(r.author || 'Администрация') + (d ? ' · ' + d : '') + '</span>' + (can ? '<button class="nw-del" data-id="' + esc(r.id) + '">🗑 Удалить</button>' : '') + '</div></div></div>';
    }).join('');
  }

  function load() {
    if (loading || typeof db !== 'function') return;
    loading = true; loadedAt = Date.now();
    db('news?order=created_at.desc&limit=50').then(render).catch(function () { var f = $('news-feed'); if (f) f.innerHTML = '<div style="text-align:center;color:#f87171;padding:30px">Не удалось загрузить новости</div>'; }).then(function () { loading = false; });
  }

  async function publish() {
    var title = $('nc-title').value.trim(), text = $('nc-text').value.trim(), sel = $('nc-tag').value, custom = $('nc-custom').value.trim(), img = $('nc-img').value.trim();
    if (!title || !text) return notify('Заполните заголовок и текст', false);
    if (img && !/^https?:\/\//i.test(img)) return notify('Ссылка на картинку должна начинаться с http(s)://', false);
    var btn = $('nc-send'); btn.disabled = true;
    try {
      await callSiteApi('createNews', { title: title, tag: sel, custom_tag: sel === 'Другое' ? custom : '', text: text, image_url: img });
      ['nc-title', 'nc-text', 'nc-custom', 'nc-img'].forEach(function (i) { $(i).value = ''; });
      notify('Новость опубликована', true); load();
    } catch (e) { notify('Не удалось: ' + (e.message || 'ошибка'), false); }
    btn.disabled = false;
  }

  function init() {
    var tab = $('tab-news'); if (!tab || tab.dataset.i) return; tab.dataset.i = '1';
    $('nc-send').onclick = publish;
    $('nc-tag').onchange = function () { $('nc-custom-wrap').style.display = this.value === 'Другое' ? '' : 'none'; };
    $('news-feed').addEventListener('click', async function (e) {
      var b = e.target.closest('.nw-del'); if (!b || !confirm('Удалить эту новость?')) return;
      try { await callSiteApi('deleteNews', { id: b.dataset.id }); notify('Новость удалена', true); load(); } catch (er) { notify('Не удалось: ' + (er.message || 'ошибка'), false); }
    });
  }

  function tick() {
    try {
      init();
      var tab = $('tab-news'); if (!tab) return;
      var can = canPost(window.currentUser), comp = $('news-composer');
      if (comp) comp.style.display = can ? '' : 'none';
      if (tab.classList.contains('active')) {
        if (Date.now() - loadedAt > 30000) load();
        if (tab.dataset.can !== String(can)) { tab.dataset.can = String(can); load(); }
      }
    } catch (e) {}
  }
  setInterval(tick, 1000);
})();

/* ===== ЧАТЫ v2: личные и группы (через функцию site-chat) =====
   Доставка «почти мгновенная»: запрос messages(wait) висит на сервере до 20 сек и отвечает сразу,
   когда приходит новое сообщение. Защита от гонок: «поколение» (gen) отбрасывает ответы от
   предыдущего чата, сообщения не дублируются (по id) и всегда стоят по порядку. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  try { if (VALID_TABS.indexOf('chat') < 0) VALID_TABS.push('chat'); } catch (e) {}
  if (/^#chat/.test(location.hash)) { try { switchTab('chat', false); } catch (e) {} }

  var cur = null, lastId = 0, gen = 0, chats = [], n = 0, mode = 'dm', picked = [], ready = false, searchT;
  var listBusy = false, polling = false, seen = {};

  async function api(action, payload, timeoutMs) {
    var ctrl = new AbortController(), to = setTimeout(function () { ctrl.abort(); }, timeoutMs || 15000), res;
    try {
      res = await fetch(SUPABASE_URL + '/functions/v1/site-chat', { method: 'POST', headers: H, signal: ctrl.signal, body: JSON.stringify(Object.assign({ action: action, token: window._siteToken }, payload || {})) });
    } catch (e) { throw new Error(e && e.name === 'AbortError' ? 'Сервер не отвечает' : 'Нет связи с сервером'); }
    finally { clearTimeout(to); }
    var d = await res.json().catch(function () { return {}; });
    if (res.status === 401) { var err = new Error(d.error || 'Сессия истекла, войдите заново'); err.auth = true; throw err; }
    if (!res.ok) throw new Error(d.error || ('Ошибка (' + res.status + ')'));
    return d;
  }
  var fail = function (e) { notify(e.message || 'Ошибка', false); };
  var setOffline = function (on) { var el = $('cr-offline'); if (el) el.classList.toggle('on', !!on); };
  var tabActive = function () { var t = $('tab-chat'); return !!t && t.classList.contains('active') && !document.hidden; };

  function fmt(at) {
    var d = new Date(at), now = new Date();
    return d.toDateString() === now.toDateString() ? d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
  }

  function renderList() {
    var box = $('chat-list');
    if (!chats.length) { box.innerHTML = '<div style="padding:30px 16px;text-align:center;color:#64748b;font-size:14px">Чатов пока нет.<br>Нажмите ✉️ или 👥, чтобы начать.</div>'; return; }
    box.innerHTML = chats.map(function (c) {
      var pre = c.last ? (c.type === 'group' ? esc(c.last.from) + ': ' : '') + esc(c.last.text) : 'Нет сообщений';
      return '<div class="ci' + (c.id === cur ? ' on' : '') + '" data-id="' + c.id + '"><div class="ci-av">' + (c.type === 'group' ? '👥' : esc((c.title || '?')[0].toUpperCase())) + '</div><div class="ci-b"><div class="ci-t"><span>' + esc(c.title) + '</span><small>' + (c.last ? fmt(c.last.at) : '') + '</small></div><div class="ci-l"><span>' + pre + '</span>' + (c.unread && c.id !== cur ? '<span class="ci-u">' + (c.unread > 99 ? '99+' : c.unread) + '</span>' : '') + '</div></div></div>';
    }).join('');
  }

  async function loadList() {
    if (listBusy) return; listBusy = true;
    try {
      var d = await api('list'); chats = d.chats;
      var unread = chats.reduce(function (t, c) { return t + (c.id === cur && tabActive() ? 0 : c.unread); }, 0);
      var dot = $('chat-dot'); if (dot) dot.style.display = unread ? '' : 'none';
      renderList();
    } catch (e) { if (e.auth) return; }
    listBusy = false;
  }

  function setRoomUi(on) {
    $('chat-room').style.display = on ? 'flex' : 'none';
    $('chat-empty').style.display = on ? 'none' : '';
    $('chat-app').classList.toggle('in-room', on);
  }

  // вставка сообщений строго по порядку id, без дублей
  function addMsgs(list) {
    var box = $('chat-msgs'), near = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
    var group = (chats.filter(function (c) { return c.id === cur; })[0] || {}).type === 'group';
    list.forEach(function (m) {
      if (seen[m.id]) return; seen[m.id] = 1;
      var el = document.createElement('div'); el.className = 'cm' + (m.mine ? ' mine' : ''); el.dataset.id = m.id;
      el.innerHTML = (group && !m.mine ? '<b>' + esc(m.from) + '</b>' : '') + esc(m.text) + '<i>' + new Date(m.at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) + '</i>';
      var after = null, kids = box.children;
      for (var i = kids.length - 1; i >= 0; i--) { if (Number(kids[i].dataset.id) < m.id) { after = kids[i]; break; } }
      if (after) after.after(el); else box.insertBefore(el, box.firstChild);
    });
    if (near || !box.dataset.s) { box.scrollTop = box.scrollHeight; box.dataset.s = '1'; }
  }

  // первая загрузка открытого чата
  async function loadFirst(id, g) {
    try {
      var d = await api('messages', { chatId: id, after: 0 });
      if (g !== gen) return;
      setOffline(false);
      $('chat-msgs').innerHTML = ''; delete $('chat-msgs').dataset.s; seen = {};
      $('cr-sub').textContent = (d.members || []).map(function (m) { return m.name; }).join(', ');
      addMsgs(d.messages);
      lastId = d.messages.length ? d.messages[d.messages.length - 1].id : 0;
      loadList();
    } catch (e) { if (g !== gen) return; if (e.auth) return fail(e); setOffline(true); }
    if (g === gen) startPoll();
  }

  // цикл «длинного опроса» — один на открытый чат
  async function startPoll() {
    if (polling || !cur) return; polling = true;
    var g = gen;
    try {
      while (g === gen && cur && tabActive() && window._siteToken) {
        try {
          var d = await api('messages', { chatId: cur, after: lastId, wait: true }, 32000);
          if (g !== gen) break;
          setOffline(false);
          if (d.messages.length) { addMsgs(d.messages); lastId = d.messages[d.messages.length - 1].id; loadList(); }
        } catch (e) { if (g !== gen) break; if (e.auth) { fail(e); break; } setOffline(true); await sleep(3000); }
      }
    } finally { polling = false; }
  }

  function openChat(id) {
    gen++; cur = id; lastId = 0; seen = {}; polling = false;
    var c = chats.filter(function (x) { return x.id === id; })[0] || {};
    $('cr-title').textContent = c.title || 'Чат'; $('cr-sub').textContent = '';
    $('cr-add').style.display = c.type === 'group' ? '' : 'none';
    $('chat-msgs').innerHTML = ''; delete $('chat-msgs').dataset.s;
    setRoomUi(true); renderList(); loadFirst(id, gen); $('chat-text').focus();
  }

  async function send() {
    var t = $('chat-text'), text = t.value.trim(); if (!text || !cur) return;
    var id = cur, g = gen;
    t.value = ''; t.style.height = '';
    try {
      var r = await api('send', { chatId: id, text: text });
      if (g === gen && r.message) addMsgs([r.message]);   // показываем сразу; опрос потом не продублирует (по id)
      loadList();
      if (g === gen && !polling) startPoll();
    } catch (e) { t.value = text; fail(e); }
  }

  function resetNew() { $('chat-newbox').style.display = 'none'; $('cn-user').value = ''; $('cn-title').value = ''; $('cn-res').innerHTML = ''; picked = []; $('cn-picked').innerHTML = ''; }
  function openNew(m) {
    var box = $('chat-newbox'); if (box.style.display !== 'none' && mode === m) return resetNew();
    mode = m; resetNew(); box.style.display = '';
    $('cn-title').style.display = m === 'group' ? '' : 'none'; $('cn-go').style.display = m === 'group' ? '' : 'none';
    $('cn-user').placeholder = m === 'group' ? '🔍 Добавить участника…' : '🔍 Ник игрока…'; $('cn-user').focus();
  }
  function renderPicked() { $('cn-picked').innerHTML = picked.map(function (p) { return '<span class="cn-chip" data-n="' + esc(p) + '">' + esc(p) + ' ✕</span>'; }).join(''); }

  async function startDm(name) { try { var d = await api('createDm', { username: name }); resetNew(); await loadList(); openChat(d.chatId); } catch (e) { fail(e); } }

  function init() {
    if (ready || !$('tab-chat')) return; ready = true;
    $('cs-dm').onclick = function () { openNew('dm'); };
    $('cs-group').onclick = function () { openNew('group'); };
    $('chat-list').onclick = function (e) { var c = e.target.closest('.ci'); if (c) openChat(Number(c.dataset.id)); };
    $('cr-back').onclick = function () { gen++; cur = null; setRoomUi(false); renderList(); loadList(); };
    $('chat-send').onclick = send;
    $('chat-text').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    $('chat-text').addEventListener('input', function () { this.style.height = 'auto'; this.style.height = Math.min(this.scrollHeight, 120) + 'px'; });
    $('cn-user').addEventListener('input', function () {
      clearTimeout(searchT); var q = this.value.trim(), res = $('cn-res');
      if (!q) { res.innerHTML = ''; return; }
      searchT = setTimeout(async function () {
        try { var d = await api('search', { q: q }); res.innerHTML = d.users.map(function (u) { return '<div class="cn-r" data-n="' + esc(u.username) + '">' + esc(u.username) + '<small>' + esc(u.faction || u.role || '') + '</small></div>'; }).join('') || '<div class="cn-r" style="opacity:.6;cursor:default">Не найдено</div>'; } catch (e) {}
      }, 250);
    });
    $('cn-res').onclick = function (e) {
      var r = e.target.closest('.cn-r[data-n]'); if (!r) return; var nm = r.dataset.n;
      if (mode === 'dm') return startDm(nm);
      if (picked.indexOf(nm) < 0) picked.push(nm); renderPicked(); $('cn-user').value = ''; $('cn-res').innerHTML = '';
    };
    $('cn-picked').onclick = function (e) { var c = e.target.closest('.cn-chip'); if (!c) return; picked = picked.filter(function (p) { return p !== c.dataset.n; }); renderPicked(); };
    $('cn-go').onclick = async function () {
      try { var d = await api('createGroup', { title: $('cn-title').value, usernames: picked }); resetNew(); await loadList(); openChat(d.chatId); } catch (e) { fail(e); }
    };
    $('cr-add').onclick = async function () {
      var nm = prompt('Ник игрока, которого добавить в группу:'); if (!nm) return;
      try { await api('addMember', { chatId: cur, username: nm }); notify('Участник добавлен', true); var id = cur; var d = await api('messages', { chatId: id, after: 0 }); $('cr-sub').textContent = (d.members || []).map(function (m) { return m.name; }).join(', '); } catch (e) { fail(e); }
    };
    $('cr-leave').onclick = async function () {
      if (!confirm('Выйти из этого чата?')) return;
      try { await api('leave', { chatId: cur }); gen++; cur = null; setRoomUi(false); loadList(); } catch (e) { fail(e); }
    };
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(true); });
    window.addEventListener('online', function () { tick(true); });
  }

  function tick(now) {
    try {
      init();
      var user = window.currentUser, tab = $('tab-chat'); if (!tab) return;
      $('chat-guest').style.display = user ? 'none' : ''; $('chat-app').style.display = user ? '' : 'none';
      if (!user || !window._siteToken) { var d = $('chat-dot'); if (d) d.style.display = 'none'; cur = null; gen++; chats = []; return; }
      if (tabActive()) {
        if (cur && !polling) startPoll();            // возобновляем опрос после сна вкладки / обрыва связи
        if (now || n % 2 === 0) loadList();          // список — раз в ~5 сек
      } else if (n % 8 === 0 || now) { loadList(); }  // в фоне — раз в ~20 сек (красная точка)
      n++;
    } catch (e) {}
  }
  setInterval(tick, 2500);
  setTimeout(tick, 300);
})();
</script>
<script src="flags_ui.js?v=20261216"></script>
<script src="portal_profile.js?v=20261216"></script>
<script src="admin_user.js?v=20261216"></script>
<script src="bank.js?v=30"></script>
<script src="salary_bonus.js?v=2"></script>
</body>
</html>
