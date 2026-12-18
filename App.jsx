import React, { useState, useEffect, useRef, useCallback } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');
  .jit-root{
    --green:#10532A; --green-deep:#093B24; --forest:#093B24; --night:#06281A; --blue:#E8AE2C; --blue-deep:#C8921B;
    --mint:#F2C55C; --paper:#FFFFFF; --mist:#EFF6F1; --line:#DFE8E2; --line-dark:rgba(255,255,255,0.18);
    --gold:#E8AE2C; --pine:#10532A; --clay:#093B24;
    --ink:#172B22; --muted:#64748B; --shadow:0 24px 48px -24px rgba(9,59,36,0.35);
    font-family:'Inter',system-ui,sans-serif; background:var(--paper); color:var(--ink); line-height:1.65;
  }
  .jit-root *{box-sizing:border-box;}
  .jit-root h1,.jit-root h2,.jit-root h3,.jit-root h4{font-family:'Manrope',sans-serif;color:var(--forest);margin:0;font-weight:600;letter-spacing:-0.015em;line-height:1.18;}
  :where(.jit-root) p{margin:0;} .jit-root a{color:inherit;text-decoration:none;}
  .jit-root a:focus-visible,.jit-root button:focus-visible{outline:3px solid var(--blue);outline-offset:3px;}
  .jit-wrap{max-width:1200px;margin:0 auto;padding:0 32px;}
  @media(max-width:640px){.jit-wrap{padding:0 20px;}}
  @keyframes riseIn{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:none;}}
  .jit-rise{animation:riseIn .7s cubic-bezier(.2,.7,.3,1) both;}
  @media(prefers-reduced-motion:reduce){.jit-rise{animation:none;}}
  .jit-photo{display:block;width:100%;height:100%;object-fit:cover;}
  .jit-frame{position:relative;overflow:hidden;background:linear-gradient(135deg,var(--forest),var(--green));}
  .jit-slant{clip-path:polygon(0 38px,100% 0,100% 100%,0 100%);}

  nav.jit-nav{background:rgba(255,255,255,0.97);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50;box-shadow:0 6px 20px -16px rgba(9,59,36,0.4);}
  .jit-navrow{display:flex;align-items:center;justify-content:space-between;min-height:80px;padding-top:12px;padding-bottom:12px;gap:16px;}
  .jit-brand{display:flex;align-items:center;gap:12px;flex:none;}
  .jit-brand-logo{width:52px;height:52px;object-fit:contain;flex:none;}
  .jit-brand-text{line-height:1.2;}
  .jit-brand-text .name{font-family:'Manrope',sans-serif;font-size:18px;font-weight:700;color:var(--forest);}
  .jit-brand-text .tag{font-size:12px;color:var(--green);font-weight:600;}
  .jit-navlinks{display:flex;align-items:center;gap:26px;flex:none;}
  .jit-navlinks a{font-size:14px;font-weight:600;padding:6px 0;white-space:nowrap;border-bottom:2px solid transparent;}
  .jit-navlinks a:hover{color:var(--green);border-bottom-color:var(--blue);}
  .jit-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 22px;font-size:14px;font-weight:700;line-height:1;border-radius:6px;border:1.5px solid transparent;cursor:pointer;font-family:'Inter',sans-serif;white-space:nowrap;transition:background .18s ease,box-shadow .18s ease;}
  .jit-root .jit-btn-gold{background:var(--green);color:#fff;}
  .jit-btn-gold:hover{background:var(--green-deep);box-shadow:0 10px 22px -8px rgba(16,83,42,0.6);}
  .jit-btn-outline{border-color:var(--green);color:var(--green);}
  .jit-btn-outline:hover{background:var(--mist);}
  .jit-root .jit-btn-ghost-light{border-color:rgba(255,255,255,0.6);color:#fff;}
  .jit-btn-ghost-light:hover{background:rgba(255,255,255,0.12);}
  .jit-navcta{display:flex;align-items:center;gap:10px;flex:none;}
  .jit-navphone{font-size:14px;font-weight:700;color:var(--forest);display:flex;align-items:center;gap:6px;white-space:nowrap;}
  .jit-menu-toggle{display:none;background:none;border:none;cursor:pointer;color:var(--forest);}
  @media(max-width:1200px){.jit-navlinks{gap:18px;}.jit-navphone span{display:none;}}
  @media(max-width:1080px){.jit-navlinks{display:none;}.jit-menu-toggle{display:block;}}
  .jit-mobile-menu{display:none;flex-direction:column;position:absolute;top:100%;left:0;right:0;z-index:51;border-top:1px solid var(--line);background:#fff;box-shadow:0 16px 24px rgba(9,59,36,0.14);}
  .jit-mobile-menu.open{display:flex;}
  .jit-mobile-menu a{padding:13px 0;border-bottom:1px solid var(--line);font-size:14px;font-weight:600;}

  .jit-hero{position:relative;overflow:hidden;color:#fff;background:var(--night) url('./assets/hero-construction-building.png') 70% center/cover no-repeat;}
  .jit-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,31,21,0.96) 0%,rgba(4,31,21,0.86) 36%,rgba(4,31,21,0.3) 66%,rgba(4,31,21,0.05) 100%);}
  .jit-hero-grid{position:relative;padding-top:96px;padding-bottom:132px;min-height:640px;display:flex;align-items:center;}
  .jit-hero-grid>div{max-width:600px;}
  .jit-hero-kicker{font-size:12.5px;color:var(--mint);font-weight:700;letter-spacing:0.06em;margin-bottom:18px;}
  .jit-root .jit-hero h1{font-size:clamp(2.6rem,6vw,4.6rem);color:#fff;line-height:1.03;max-width:13ch;}
  .jit-hero h1 em{font-style:normal;color:var(--mint);}
  .jit-hero-sub{margin-top:22px;font-size:17px;color:#E2EEE8;max-width:50ch;}
  .jit-hero-actions{display:flex;gap:12px;margin-top:30px;flex-wrap:wrap;}
  .jit-hero-stats{display:flex;margin-top:46px;border-top:1px solid var(--line-dark);padding-top:24px;}
  .jit-hero-stat{padding-right:34px;margin-right:34px;border-right:1px solid var(--line-dark);}
  .jit-hero-stat:last-child{border-right:none;margin-right:0;padding-right:0;}
  .jit-hero-stat .num{font-family:'Manrope',sans-serif;font-size:34px;font-weight:600;line-height:1.1;}
  .jit-hero-stat .lbl{font-size:12.5px;color:#C3D8CD;margin-top:4px;}
  .jit-wave{display:block;position:absolute;left:0;bottom:-1px;width:100%;height:84px;}
  @media(max-width:940px){
    .jit-hero{background-position:66% center;}
    .jit-hero::before{background:linear-gradient(rgba(4,31,21,0.9),rgba(4,31,21,0.74));}
    .jit-hero-grid{padding-top:56px;padding-bottom:100px;min-height:0;}
    .jit-wave{height:52px;}
  }
  @media(max-width:520px){.jit-hero-stat{flex:1 1 0;margin-right:10px;padding-right:10px;}.jit-hero-stat .num{font-size:26px;}}

  .jit-section{padding:96px 0;}
  @media(max-width:640px){.jit-section{padding:60px 0;}}
  .jit-section-head{max-width:640px;margin-bottom:44px;}
  .jit-section-head .kicker{display:flex;align-items:center;gap:10px;font-size:12.5px;letter-spacing:0.06em;color:var(--green);font-weight:800;margin-bottom:12px;}
  .jit-section-head .kicker::before{content:"";width:9px;height:18px;background:var(--green);clip-path:polygon(0 35%,100% 0,100% 100%,0 100%);box-shadow:none;}
  .jit-section-head h2{font-size:clamp(1.8rem,3.4vw,2.7rem);}
  .jit-section-head p{margin-top:14px;color:var(--muted);font-size:16px;max-width:56ch;}

  .jit-about{background:var(--mist);}
  .jit-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
  .jit-about-media{position:relative;padding-bottom:84px;}
  .jit-about-media .jit-frame{height:440px;border-radius:0 0 10px 10px;}
  .jit-about-badge{position:absolute;left:24px;right:24px;bottom:0;background:#fff;border-radius:10px;border-top:4px solid var(--blue);padding:18px 22px;display:flex;flex-direction:column;gap:11px;box-shadow:var(--shadow);}
  .jit-about-badge .row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding-bottom:10px;border-bottom:1px solid var(--line);}
  .jit-about-badge .row:last-child{border-bottom:none;padding-bottom:0;}
  .jit-about-badge .k{font-size:12.5px;color:var(--muted);}
  .jit-about-badge .v{font-family:'Manrope',sans-serif;font-size:14.5px;font-weight:600;color:var(--forest);text-align:right;}
  .jit-about-copy p{font-size:16px;margin-bottom:16px;color:var(--muted);}
  @media(max-width:900px){.jit-about-grid{grid-template-columns:1fr;gap:36px;}.jit-about-media .jit-frame{height:340px;}}
  @media(max-width:520px){.jit-about-badge{left:10px;right:10px;padding:14px;}}

  .jit-gallery{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:14px;height:320px;margin-bottom:52px;}
  .jit-gallery .jit-frame{border-radius:10px;min-height:0;}
  .jit-gallery .jit-frame.jit-slant{border-radius:0 0 10px 10px;}
  @media(max-width:700px){.jit-gallery{grid-template-columns:1fr 1fr;grid-template-rows:200px 130px;height:auto;}.jit-gallery .jit-frame:first-child{grid-column:1/-1;}}
  .jit-amen-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  @media(max-width:900px){.jit-amen-grid{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:560px){.jit-amen-grid{grid-template-columns:1fr;}}
  .jit-amen{display:flex;gap:16px;align-items:flex-start;padding:22px;border:1px solid var(--line);border-radius:10px;background:#fff;}
  .jit-amen-badge{width:52px;height:52px;flex:none;border-radius:8px;display:flex;align-items:center;justify-content:center;background:var(--mist);color:var(--green);}
  .jit-amen svg{stroke:currentColor;}
  .jit-amen h4{font-size:16.5px;}
  .jit-amen p{font-size:13.5px;color:var(--muted);margin-top:6px;}

  .jit-projects{background:var(--mist);}
  .jit-projects-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;}
  @media(max-width:900px){.jit-projects-grid{grid-template-columns:1fr;max-width:520px;margin:0 auto;}}
  .jit-proj-card{background:#fff;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);transition:box-shadow .2s ease;}
  .jit-proj-card:hover{box-shadow:var(--shadow);}
  .jit-proj-media{height:220px;}
  .jit-proj-card .status{position:absolute;left:14px;top:14px;font-size:11px;font-weight:800;letter-spacing:0.04em;color:#fff;padding:6px 11px;border-radius:5px;}
  .jit-proj-note{position:absolute;right:10px;bottom:8px;font-size:10.5px;color:#fff;background:rgba(4,31,21,0.7);padding:2px 8px;border-radius:4px;}
  .jit-proj-body{padding:22px 24px 24px;display:flex;flex-direction:column;gap:10px;flex:1;}
  .jit-proj-title{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;}
  .jit-proj-title svg{width:60px;height:31px;flex:none;}
  .jit-proj-card h3{font-size:20px;}
  .jit-proj-card .loc{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--muted);}
  .jit-proj-card .loc svg{width:15px;height:15px;color:var(--blue);}
  .jit-proj-card .specs{display:flex;gap:24px;margin-top:6px;padding-top:14px;border-top:1px solid var(--line);}
  .jit-proj-card .specs span{display:block;color:var(--muted);font-size:11.5px;margin-bottom:2px;}
  .jit-proj-card .specs b{font-family:'Manrope',sans-serif;font-weight:600;color:var(--forest);font-size:15.5px;}
  .jit-proj-card a.plink{margin-top:auto;display:block;text-align:center;padding:12px;border-radius:6px;border:1.5px solid var(--green);color:var(--green);font-size:13.5px;font-weight:700;}
  .jit-proj-card a.plink:hover{background:var(--green);color:#fff;}

  .jit-process{background:linear-gradient(160deg,var(--forest),var(--night));color:#fff;}
  .jit-root .jit-process h2,.jit-root .jit-process h4{color:#fff;}
  .jit-process .jit-section-head p{color:#B7CFC3;}
  .jit-process .jit-section-head .kicker{color:var(--mint);}
  .jit-process .kicker::before{background:var(--mint);}
  .jit-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:22px;}
  .jit-step{border-top:3px solid var(--green);padding-top:20px;}
  .jit-step:last-child{border-top-color:var(--blue);}
  .jit-step .idx{font-family:'Manrope',sans-serif;font-size:36px;font-weight:600;color:var(--mint);line-height:1;}
  .jit-step h4{font-size:17px;margin-top:14px;}
  .jit-step p{color:#B7CFC3;font-size:13.5px;margin-top:8px;}
  @media(max-width:940px){.jit-steps{grid-template-columns:1fr 1fr;}}
  @media(max-width:560px){.jit-steps{grid-template-columns:1fr;}}

  .jit-why-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:64px;}
  .jit-why-media{height:420px;margin-top:34px;border-radius:0 0 10px 10px;}
  @media(max-width:900px){.jit-why-grid{grid-template-columns:1fr;gap:28px;}.jit-why-media{height:280px;margin-top:24px;}}
  .jit-why-row{display:grid;grid-template-columns:48px 1fr;gap:20px;padding:25px 0;border-bottom:1px solid var(--line);}
  .jit-why-row:first-child{padding-top:0;}
  .jit-why-row .ico{width:48px;height:48px;border-radius:8px;background:var(--green);display:flex;align-items:center;justify-content:center;color:#fff;}
  .jit-why-row h4{font-size:17.5px;}
  .jit-why-row p{font-size:14px;color:var(--muted);margin-top:6px;max-width:60ch;}

  .jit-partner{position:relative;color:#fff;background:var(--forest) url('https://images.unsplash.com/photo-1781229771042-2a859f8f8022?w=1800&q=75&auto=format&fit=crop') center/cover;}
  .jit-partner::before{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(0,72,40,0.97),rgba(4,31,21,0.88));}
  .jit-partner-grid{position:relative;display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center;}
  @media(max-width:900px){.jit-partner-grid{grid-template-columns:1fr;gap:32px;}}
  .jit-root .jit-partner h2{color:#fff;font-size:clamp(1.8rem,3.2vw,2.5rem);max-width:18ch;}
  .jit-partner p{color:#DCEDE4;margin-top:16px;font-size:16px;max-width:52ch;}
  .jit-partner-role{display:flex;justify-content:space-between;gap:18px;padding:20px 22px;margin-bottom:12px;background:rgba(255,255,255,0.09);border:1px solid var(--line-dark);border-radius:10px;font-size:13.5px;}
  .jit-partner-role b{font-family:'Manrope',sans-serif;font-weight:600;font-size:16px;}

  .jit-testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  @media(max-width:900px){.jit-testi-grid{grid-template-columns:1fr;}}
  .jit-testi{background:var(--mist);border-radius:12px;padding:28px;display:flex;flex-direction:column;}
  .jit-testi-quote{margin-bottom:14px;}
  .jit-testi .quote{font-family:'Manrope',sans-serif;font-size:18px;color:var(--forest);line-height:1.5;}
  .jit-testi .who{margin-top:auto;padding-top:18px;font-size:13px;color:var(--muted);}

  .jit-contact{background:var(--mist);}
  .jit-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;}
  @media(max-width:900px){.jit-contact-grid{grid-template-columns:1fr;gap:32px;}}
  .jit-info-row{display:flex;gap:16px;padding:18px 0;border-bottom:1px solid var(--line);}
  .jit-info-row .ico{color:var(--green);flex:none;margin-top:2px;}
  .jit-info-row .k{font-size:12.5px;color:var(--muted);}
  .jit-info-row .v{font-size:15px;font-weight:700;}
  .jit-map-frame{margin-top:24px;border:1px solid var(--line);border-radius:10px;overflow:hidden;}
  .jit-map-frame iframe{display:block;width:100%;height:240px;border:0;}
  .jit-form{background:#fff;border-radius:12px;border-top:5px solid var(--green);padding:34px;box-shadow:var(--shadow);}
  @media(max-width:520px){.jit-form{padding:22px;}}
  .jit-form h3{font-size:22px;margin-bottom:4px;}
  .jit-form .hint{font-size:14px;color:var(--muted);margin-bottom:22px;}
  .jit-field{margin-bottom:16px;}
  .jit-field label{display:block;font-size:13px;font-weight:700;margin-bottom:6px;}
  .jit-field input,.jit-field select{width:100%;padding:13px 14px;border:1px solid var(--line);background:var(--mist);font-size:14px;color:var(--ink);border-radius:6px;font-family:'Inter',sans-serif;}
  .jit-field input:focus,.jit-field select:focus{outline:3px solid rgba(232,174,44,0.25);border-color:var(--blue);background:#fff;}
  .jit-form .jit-btn{width:100%;margin-top:6px;padding:15px;}
  .jit-form-note{font-size:12px;color:var(--muted);margin-top:12px;text-align:center;}

  footer.jit-footer{background:var(--night);color:#C5D8CE;border-top:4px solid var(--blue);}
  .jit-foot-grid{display:grid;grid-template-columns:1.5fr repeat(3,1fr);gap:32px;padding-top:56px;padding-bottom:40px;}
  @media(max-width:800px){.jit-foot-grid{grid-template-columns:1fr 1fr;}}
  @media(max-width:520px){.jit-foot-grid{grid-template-columns:1fr;}}
  .jit-footer h5{color:#fff;font-family:'Manrope',sans-serif;font-size:15px;margin:0 0 14px;font-weight:600;}
  .jit-footer-brand{display:flex;align-items:flex-start;gap:14px;}
  .jit-footer-logo{width:66px;height:66px;object-fit:contain;flex:none;}
  .jit-footer .fname{font-family:'Manrope',sans-serif;color:#fff;font-size:18px;font-weight:600;margin-bottom:8px;}
  .jit-footer p.desc{font-size:13px;color:#93AD9F;max-width:34ch;}
  .jit-footer ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;font-size:13.5px;}
  .jit-footer ul a:hover{color:var(--mint);}
  .jit-foot-bottom{border-top:1px solid rgba(255,255,255,0.1);padding:20px 32px;font-size:12px;color:#7F998B;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;max-width:1200px;margin:0 auto;}
  .jit-i{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.6;}
  .jit-root [id]{scroll-margin-top:90px;}
  @media(max-width:640px){
    .jit-navrow{min-height:68px;gap:10px;}
    .jit-brand{flex:1;min-width:0;gap:8px;}
    .jit-brand-logo{width:40px;height:40px;}
    .jit-brand-text .name{font-size:15px;}
    .jit-brand-text .tag{font-size:11px;}
    .jit-navcta{gap:6px;}
    .jit-navcta .jit-btn{padding:9px 12px;font-size:13px;}
    .jit-navcta .jit-btn-gold,.jit-navphone{display:none;}
  }

  /* ===== Jigyasa brand layer: green and gold, matched to the logo ===== */
  .jit-root{
    --brand-green:#10532A; --brand-green-dark:#093B24; --brand-gold:#E8AE2C; --brand-gold-deep:#C8921B;
    --brand-bg-green:#EFF6F1; --brand-bg-off:#F8F9FB;
    --radius-sm:6px; --radius:10px; --radius-lg:14px;
    --shadow-sm:0 1px 2px rgba(16,83,42,.06),0 2px 8px -4px rgba(16,83,42,.10);
    font-family:'Inter',system-ui,sans-serif; letter-spacing:-0.003em;
  }
  .jit-root h1,.jit-root h2,.jit-root h3,.jit-root h4{font-family:'Manrope',sans-serif;font-weight:700;letter-spacing:-0.02em;}
  .jit-root ::selection{background:rgba(232,174,44,.35);}

  /* Header */
  nav.jit-nav{background:rgba(255,255,255,0.96);backdrop-filter:saturate(1.4) blur(10px);-webkit-backdrop-filter:saturate(1.4) blur(10px);}
  .jit-brand-logo{width:auto;height:54px;}
  .jit-brand-text .name{font-family:'Manrope',sans-serif;font-weight:800;letter-spacing:-0.01em;color:var(--brand-green-dark);}
  .jit-brand-text .tag{color:var(--brand-gold-deep);font-weight:700;letter-spacing:.02em;}
  .jit-navlinks a{color:var(--ink);font-weight:600;}
  .jit-navlinks a:hover{color:var(--brand-green);border-bottom-color:var(--brand-gold);}
  .jit-navphone{color:var(--brand-green-dark);}
  .jit-navphone svg{color:var(--brand-gold-deep);}

  /* Buttons: gold for primary actions */
  .jit-btn{font-family:'Inter',sans-serif;border-radius:var(--radius-sm);letter-spacing:.005em;transition:background .18s ease,box-shadow .18s ease,transform .18s ease,color .18s ease;}
  .jit-btn:hover{transform:translateY(-1px);}
  .jit-root .jit-btn-gold{background:var(--brand-gold);color:var(--brand-green-dark);box-shadow:0 1px 0 rgba(0,0,0,.06);}
  .jit-root .jit-btn-gold:hover{background:#F0BC45;box-shadow:0 12px 24px -10px rgba(200,146,27,.65);}
  .jit-btn-outline{border-color:var(--brand-green);color:var(--brand-green);}
  .jit-btn-outline:hover{background:var(--brand-green);color:#fff;}
  .jit-root .jit-btn-ghost-light:hover{background:rgba(255,255,255,0.12);border-color:#fff;}

  /* Hero */
  .jit-hero::before{background:linear-gradient(90deg,rgba(6,36,20,0.95) 0%,rgba(6,36,20,0.84) 38%,rgba(6,36,20,0.32) 68%,rgba(6,36,20,0.06) 100%);}
  .jit-hero-kicker{display:inline-flex;align-items:center;gap:10px;color:var(--brand-gold);}
  .jit-hero-kicker::before{content:"";width:28px;height:2px;background:var(--brand-gold);}
  .jit-hero h1 em{color:var(--brand-gold);}
  .jit-hero-stat .num{font-family:'Manrope',sans-serif;font-weight:800;color:#fff;}
  .jit-hero-stat .lbl{color:#C9DACF;}

  /* Section headings */
  .jit-section-head .kicker{color:var(--brand-gold-deep);}
  .jit-section-head .kicker::before{background:var(--brand-gold);}
  .jit-section-head h2{color:var(--brand-green-dark);}
  .jit-about,.jit-projects,.jit-contact{background:var(--brand-bg-green);}

  /* About */
  .jit-about-media .jit-frame{border-radius:var(--radius);}
  .jit-about-badge{border-top-color:var(--brand-gold);border-radius:var(--radius);}
  .jit-about-badge .v{font-family:'Manrope',sans-serif;font-weight:700;color:var(--brand-green-dark);}

  /* Gallery and amenities */
  .jit-gallery .jit-frame{border-radius:var(--radius);}
  .jit-gallery .jit-frame.jit-slant{border-radius:0 0 var(--radius) var(--radius);}
  .jit-gallery .jit-photo{transition:transform .6s ease;}
  .jit-gallery .jit-frame:hover .jit-photo{transform:scale(1.04);}
  .jit-amen{border-radius:var(--radius);box-shadow:var(--shadow-sm);transition:border-color .2s ease,box-shadow .2s ease;}
  .jit-amen:hover{border-color:rgba(232,174,44,.6);box-shadow:0 14px 30px -18px rgba(16,83,42,.35);}
  .jit-amen-badge{background:var(--brand-bg-green);color:var(--brand-green);border:1px solid rgba(16,83,42,.10);}
  .jit-amen h4{color:var(--brand-green-dark);}

  /* Project cards */
  .jit-proj-card{border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);transition:box-shadow .2s ease,transform .2s ease;}
  .jit-proj-card:hover{transform:translateY(-3px);box-shadow:0 24px 44px -24px rgba(9,59,36,.45);}
  .jit-proj-card .status{border-radius:999px;padding:6px 12px;box-shadow:0 4px 12px rgba(0,0,0,.18);}
  .jit-proj-card .status[style*="--gold"]{color:var(--brand-green-dark);}
  .jit-proj-card .loc svg{color:var(--brand-gold-deep);}
  .jit-proj-card .specs b{font-family:'Manrope',sans-serif;font-weight:800;color:var(--brand-green-dark);}
  .jit-proj-card a.plink{border-color:var(--brand-green);color:var(--brand-green);border-radius:var(--radius-sm);}
  .jit-proj-card a.plink:hover{background:var(--brand-green);color:#fff;}

  /* Process */
  .jit-process{background:linear-gradient(160deg,var(--brand-green-dark),#06281A);}
  .jit-process .jit-section-head .kicker{color:var(--brand-gold);}
  .jit-process .kicker::before{background:var(--brand-gold);}
  .jit-step{border-top-color:rgba(255,255,255,.22);}
  .jit-step:last-child{border-top-color:var(--brand-gold);}
  .jit-step .idx{font-family:'Manrope',sans-serif;font-weight:800;color:var(--brand-gold);}

  /* Why us */
  .jit-why-media{border-radius:var(--radius);}
  .jit-why-row .ico{background:var(--brand-green);color:var(--brand-gold);border-radius:var(--radius-sm);}
  .jit-why-row h4{color:var(--brand-green-dark);}

  /* Partner */
  .jit-partner::before{background:linear-gradient(100deg,rgba(9,59,36,0.97),rgba(6,36,20,0.9));}
  .jit-partner-role{border-radius:var(--radius);border-left:3px solid var(--brand-gold);}
  .jit-partner-role b{font-family:'Manrope',sans-serif;font-weight:700;}

  /* Testimonials */
  .jit-testi{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);}
  .jit-testi .quote{font-family:'Manrope',sans-serif;font-weight:600;color:var(--brand-green-dark);}

  /* Contact and enquiry form */
  .jit-info-row .ico{color:var(--brand-gold-deep);}
  .jit-info-row .v{color:var(--brand-green-dark);}
  .jit-map-frame{border-radius:var(--radius);}
  .jit-form{border-top:4px solid var(--brand-gold);border-radius:var(--radius-lg);}
  .jit-form h3{color:var(--brand-green-dark);}
  .jit-field label{color:var(--brand-green-dark);}
  .jit-field input,.jit-field select{font-family:'Inter',sans-serif;background:var(--brand-bg-off);border-radius:var(--radius-sm);}
  .jit-field input:focus,.jit-field select:focus{outline:3px solid rgba(232,174,44,0.28);border-color:var(--brand-gold-deep);background:#fff;}

  /* Footer: the logo sits on a white tile so its green stays visible */
  footer.jit-footer{background:#06281A;border-top:4px solid var(--brand-gold);}
  .jit-footer-logo{width:auto;height:84px;padding:10px 14px;background:#fff;border-radius:var(--radius);}
  .jit-footer h5{font-family:'Manrope',sans-serif;font-weight:700;color:var(--brand-gold);letter-spacing:.02em;}
  .jit-footer .fname{font-family:'Manrope',sans-serif;font-weight:800;}
  .jit-footer ul a:hover{color:var(--brand-gold);}

  /* Clearer photos: tint only behind the text, photo stays bright elsewhere */
  .jit-hero::before{background:linear-gradient(90deg,rgba(6,36,20,0.66) 0%,rgba(6,36,20,0.42) 32%,rgba(6,36,20,0.08) 56%,rgba(6,36,20,0) 70%);}
  .jit-hero h1,.jit-hero p,.jit-hero-kicker,.jit-hero-stat .num,.jit-hero-stat .lbl{text-shadow:0 2px 16px rgba(0,0,0,.5),0 1px 3px rgba(0,0,0,.4);}
  .jit-hero-stat .lbl{color:#E6EFE9;}
  .jit-partner::before{background:linear-gradient(100deg,rgba(9,59,36,0.84) 0%,rgba(9,59,36,0.6) 40%,rgba(9,59,36,0.12) 100%);}
  .jit-partner h2,.jit-partner p{text-shadow:0 2px 14px rgba(0,0,0,.4);}
  .jit-partner-role{background:rgba(6,40,26,0.8);}
  @media(max-width:640px){
    .jit-hero::before{background:linear-gradient(180deg,rgba(6,36,20,0.52),rgba(6,36,20,0.4) 60%,rgba(6,36,20,0.55));}
    .jit-hero-kicker::before{display:none;}
    .jit-brand-logo{width:auto;height:44px;}
    .jit-footer-logo{height:70px;}
  }
  @media(prefers-reduced-motion:reduce){
    .jit-btn:hover,.jit-proj-card:hover{transform:none;}
    .jit-gallery .jit-frame:hover .jit-photo{transform:none;}
  }

  /* ===== Cinematic layer (public website only, scoped to .jit-root) ===== */
  .jit-root{--ivory:#FAF7F0;--ivory-2:#F3EEE2;--champagne:#C9A35B;--charcoal:#1E2A24;--ease-lux:cubic-bezier(.2,.65,.25,1);--serif:'Cormorant Garamond','Playfair Display',Georgia,serif;}
  .jit-root h1,.jit-root .jit-section-head h2,.jit-root .jit-partner h2,.jit-root .jit-proj-title h3,.jit-root .jit-foot-cta h3{font-family:var(--serif);font-weight:600;letter-spacing:-0.01em;}
  .jit-root .jit-section-head h2{font-size:clamp(2.1rem,4vw,3.25rem);line-height:1.06;}
  .jit-root .jit-partner h2{font-size:clamp(2.1rem,3.8vw,3.1rem);line-height:1.06;}
  .jit-section-head .kicker{font-size:11.5px;letter-spacing:.16em;color:var(--champagne);}
  .jit-section-head .kicker::before{width:28px;height:1px;clip-path:none;background:var(--champagne);}
  .jit-head-split{max-width:none;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:48px;align-items:end;}
  .jit-head-split p{margin-top:0;justify-self:end;}
  @media(max-width:900px){.jit-head-split{grid-template-columns:1fr;gap:12px;}.jit-head-split p{justify-self:start;}}
  .jit-about,.jit-contact{background:var(--ivory);}
  .jit-projects{background:var(--ivory-2);}
  .jit-amenities,.jit-why,.jit-testimonials{background:#fff;}
  .jit-section{padding:120px 0;}
  @media(max-width:900px){.jit-section{padding:84px 0;}}
  @media(max-width:640px){.jit-section{padding:64px 0;}}

  /* Scroll reveals */
  .jit-root [data-reveal]{opacity:0;transform:translateY(28px);transition:opacity 1s var(--ease-lux),transform 1s var(--ease-lux);transition-delay:var(--d,0s);}
  .jit-root [data-reveal].is-in{opacity:1;transform:none;}
  .jit-root [data-reveal="mask"]{position:relative;opacity:1;transform:none;}
  .jit-root [data-reveal="mask"]::after{content:"";position:absolute;inset:-2px;z-index:4;pointer-events:none;background:var(--mask-bg,#fff);transform-origin:bottom;transform:scaleY(1);transition:transform 1.3s cubic-bezier(.7,0,.2,1);transition-delay:var(--d,0s);}
  .jit-root [data-reveal="mask"].is-in::after{transform:scaleY(0);}
  .jit-about,.jit-contact{--mask-bg:var(--ivory);}
  .jit-projects{--mask-bg:var(--ivory-2);}
  .jit-root [data-reveal="mask"] .jit-photo{transform:scale(1.18);transition:transform 1.8s var(--ease-lux);}
  .jit-root [data-reveal="mask"].is-in .jit-photo{transform:scale(1);}
  .jit-root [data-reveal="line"]{opacity:1;transform:none;}
  .jit-root [data-parallax]{will-change:transform;transition:none !important;}
  .jit-mask{height:100%;}

  /* Header: transparent over the hero, solid once scrolled */
  nav.jit-nav{position:fixed;top:0;left:0;right:0;transition:background .45s ease,box-shadow .45s ease,border-color .45s ease,backdrop-filter .45s ease;}
  nav.jit-nav.is-top{background:transparent;border-bottom-color:rgba(255,255,255,.16);box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;}
  nav.jit-nav.is-top .jit-brand-text .name,nav.jit-nav.is-top .jit-navlinks a,nav.jit-nav.is-top .jit-navphone,nav.jit-nav.is-top .jit-menu-toggle{color:#fff;}
  nav.jit-nav.is-top .jit-navphone svg{color:var(--brand-gold);}
  nav.jit-nav.is-top .jit-brand-text .name,nav.jit-nav.is-top .jit-navlinks a{text-shadow:0 1px 10px rgba(0,0,0,.35);}
  nav.jit-nav.is-top .jit-btn-outline{border-color:rgba(255,255,255,.7);color:#fff;}
  nav.jit-nav.is-top .jit-btn-outline:hover{background:rgba(255,255,255,.12);color:#fff;}
  .jit-navrow{transition:min-height .45s ease;}
  nav.jit-nav.is-solid .jit-navrow{min-height:70px;}
  .jit-brand-logo{height:52px;padding:4px 7px;background:#fff;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.12);box-sizing:border-box;}
  .jit-navlinks a{position:relative;border-bottom:0;font-size:13.5px;letter-spacing:.01em;}
  .jit-navlinks a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--brand-gold);transform:scaleX(0);transform-origin:left;transition:transform .35s var(--ease-lux);}
  .jit-navlinks a:hover::after,.jit-navlinks a.is-active::after{transform:scaleX(1);}
  .jit-navlinks a.is-active{color:var(--brand-green);}
  nav.jit-nav.is-top .jit-navlinks a.is-active{color:#fff;}
  .jit-mobile-menu a{transition:padding-left .25s ease,color .25s ease;}
  .jit-mobile-menu a:hover{padding-left:6px;color:var(--brand-green);}
  .jit-mobile-menu.open{animation:menuDrop .3s var(--ease-lux);}
  @keyframes menuDrop{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:none;}}

  /* Buttons */
  .jit-btn{position:relative;overflow:hidden;letter-spacing:.02em;}
  .jit-root .jit-btn-gold::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%);transform:translateX(-120%);transition:transform .7s ease;}
  .jit-root .jit-btn-gold:hover::after{transform:translateX(120%);}

  /* Cinematic hero slideshow */
  .jit-root .jit-hero{background:var(--night);min-height:max(640px,min(100svh,980px));display:flex;flex-direction:column;}
  .jit-hero::before{display:none;}
  .jit-hero-slides{position:absolute;inset:0;overflow:hidden;}
  .jit-hero-slide{position:absolute;inset:0;opacity:0;transition:opacity 1.6s ease;}
  .jit-hero-slide.is-prev{opacity:1;z-index:1;}
  .jit-hero-slide.is-active{opacity:1;z-index:2;}
  .jit-hero-slide img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:center;}
  .jit-hero-slide.is-active img,.jit-hero-slide.is-prev img{animation:kenBurnsIn 9s ease-out forwards;}
  .jit-hero-slide.kb-1.is-active img,.jit-hero-slide.kb-1.is-prev img{animation-name:kenBurnsOut;}
  @keyframes kenBurnsIn{from{transform:scale(1.02) translate3d(0,0,0);}to{transform:scale(1.13) translate3d(-1.2%,-1%,0);}}
  @keyframes kenBurnsOut{from{transform:scale(1.14) translate3d(1%,1%,0);}to{transform:scale(1.03) translate3d(0,0,0);}}
  .jit-hero.is-paused .jit-hero-slide img{animation-play-state:paused;}
  .jit-hero-shade{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(6,36,20,.62) 0%,rgba(6,36,20,.4) 32%,rgba(6,36,20,.06) 58%,rgba(6,36,20,0) 72%),linear-gradient(180deg,rgba(6,36,20,.45) 0%,rgba(6,36,20,0) 22%,rgba(6,36,20,0) 70%,rgba(6,36,20,.55) 100%);}
  .jit-hero-grid{position:relative;z-index:4;flex:1;padding-top:128px;padding-bottom:112px;min-height:0;}
  .jit-hero-grid>div{max-width:640px;}
  .jit-root .jit-hero h1.jit-hero-title{font-size:clamp(2.9rem,6.4vw,5.6rem);line-height:.98;max-width:15ch;font-weight:600;}
  .jit-hero h1 em{font-style:italic;font-weight:500;color:var(--brand-gold);}
  .jit-hero-kicker{letter-spacing:.18em;font-size:11.5px;}
  .jit-hero-sub{font-size:17.5px;color:#F1F5F2;max-width:48ch;}
  .jit-hero-stats{margin-top:38px;padding-top:20px;}
  .jit-hero-stat .num{font-family:var(--serif);font-size:42px;font-weight:600;letter-spacing:0;}
  .jit-hero-bar{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:0 0 26px;}
  .jit-hero-bar-row{display:flex;align-items:center;justify-content:space-between;gap:20px;border-top:1px solid rgba(255,255,255,.22);padding-top:18px;}
  .jit-hero-caption{min-height:20px;color:#fff;font-size:12.5px;letter-spacing:.06em;text-shadow:0 1px 8px rgba(0,0,0,.5);overflow:hidden;}
  .jit-hero-caption em{font-style:normal;color:rgba(255,255,255,.72);}
  .jit-caption-in{display:inline-block;animation:captionIn .9s var(--ease-lux) both;}
  @keyframes captionIn{from{opacity:0;transform:translateY(100%);}to{opacity:1;transform:none;}}
  .jit-hero-controls{display:flex;align-items:center;gap:10px;}
  .jit-hero-count{font-family:var(--serif);font-size:20px;color:#fff;margin-right:6px;font-weight:600;}
  .jit-hero-count i{font-style:normal;opacity:.5;margin:0 4px;}
  .jit-hero-dots{display:flex;gap:6px;margin-right:6px;}
  .jit-hero-dot{position:relative;width:42px;height:22px;padding:0;border:0;background:none;cursor:pointer;}
  .jit-hero-dot::before{content:"";position:absolute;left:0;right:0;top:10px;height:2px;background:rgba(255,255,255,.35);}
  .jit-hero-dot span{position:absolute;left:0;top:10px;height:2px;width:0;background:var(--brand-gold);}
  .jit-hero-dot.is-done span{width:100%;background:rgba(255,255,255,.85);}
  .jit-hero-dot.is-active span{animation:heroProgress linear forwards;}
  .jit-hero.is-paused .jit-hero-dot.is-active span{animation-play-state:paused;}
  @keyframes heroProgress{from{width:0;}to{width:100%;}}
  .jit-hero-btn{width:40px;height:40px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(6,36,20,.25);color:#fff;cursor:pointer;transition:background .25s ease,border-color .25s ease,transform .25s ease;}
  .jit-hero-btn:hover{background:var(--brand-gold);border-color:var(--brand-gold);color:var(--brand-green-dark);}
  .jit-hero-btn:focus-visible,.jit-hero-dot:focus-visible{outline:2px solid var(--brand-gold);outline-offset:3px;}
  @media(max-width:940px){
    .jit-root .jit-hero{min-height:0;}
    .jit-hero-shade{background:linear-gradient(180deg,rgba(6,36,20,.6) 0%,rgba(6,36,20,.42) 50%,rgba(6,36,20,.68) 100%);}
    .jit-hero-grid{padding-top:128px;padding-bottom:120px;}
  }
  @media(max-width:640px){
    .jit-hero-bar{padding-bottom:18px;}
    .jit-hero-caption{display:none;}
    .jit-hero-bar-row{justify-content:center;}
    .jit-hero-dot{width:28px;}
    .jit-hero-count{display:none;}
    .jit-hero-stat .num{font-size:32px;}
    .jit-brand-logo{height:46px;}
  }

  /* About */
  .jit-about-media .jit-frame{height:500px;}
  .jit-about-badge{border-top:0;border-left:3px solid var(--brand-gold);border-radius:4px;}
  .jit-about-copy p{font-size:16.5px;line-height:1.75;}
  @media(max-width:900px){.jit-about-media .jit-frame{height:360px;}}

  /* Gallery: mosaic that opens full screen */
  .jit-gallery{height:420px;gap:16px;}
  .jit-gallery>.jit-mask{min-height:0;}
  .jit-gallery-item{display:block;width:100%;height:100%;padding:0;border:0;cursor:zoom-in;border-radius:6px;}
  .jit-gallery .jit-frame.jit-slant{border-radius:0 0 6px 6px;}
  .jit-gallery .jit-frame:hover .jit-photo{transform:scale(1.06);}
  .jit-root [data-reveal="mask"].is-in .jit-gallery-item:hover .jit-photo{transform:scale(1.06);transition-duration:1.2s;}
  .jit-gallery-cap{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:40px 18px 16px;color:#fff;font-size:13.5px;font-weight:600;text-align:left;background:linear-gradient(180deg,transparent,rgba(6,36,20,.6));opacity:.92;transition:opacity .3s ease;}
  .jit-gallery-item:hover .jit-gallery-cap{opacity:1;}
  .jit-gallery-cap svg{flex:none;transition:transform .35s var(--ease-lux);}
  .jit-gallery-item:hover .jit-gallery-cap svg{transform:scale(1.15);}
  .jit-gallery-item:focus-visible{outline:3px solid var(--brand-gold);outline-offset:3px;}
  @media(max-width:700px){
    .jit-gallery{grid-template-columns:1fr 1fr;grid-template-rows:240px 160px;height:auto;}
    .jit-gallery .jit-frame:first-child{grid-column:auto;}
    .jit-gallery>.jit-mask:first-child{grid-column:1/-1;}
    .jit-gallery-cap{font-size:12px;padding:28px 12px 10px;}
  }
  .jit-amen{border-radius:6px;transition:border-color .3s ease,box-shadow .3s ease,transform .3s var(--ease-lux);}
  .jit-amen:hover{transform:translateY(-3px);}

  /* Projects: editorial rows */
  .jit-projects-list{display:flex;flex-direction:column;gap:88px;}
  .jit-proj-row{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:64px;align-items:center;}
  .jit-proj-row.is-flip{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);}
  .jit-proj-row.is-flip>.jit-mask{order:2;}
  .jit-proj-media{display:block;width:100%;height:460px;padding:0;border:0;border-radius:6px;cursor:zoom-in;}
  .jit-proj-media .jit-photo{transition:transform 1.2s var(--ease-lux);}
  .jit-root [data-reveal="mask"].is-in .jit-proj-media:hover .jit-photo{transform:scale(1.05);}
  .jit-proj-media .status{position:absolute;left:18px;top:18px;font-size:11px;font-weight:800;letter-spacing:.08em;color:#fff;padding:7px 13px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.2);}
  .jit-proj-media .status[style*="#E8AE2C"]{color:var(--brand-green-dark);}
  .jit-proj-media .jit-proj-note{right:14px;bottom:12px;}
  .jit-proj-expand{position:absolute;right:14px;top:14px;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.92);color:var(--brand-green-dark);opacity:0;transform:scale(.85);transition:opacity .3s ease,transform .3s var(--ease-lux);}
  .jit-proj-media:hover .jit-proj-expand,.jit-proj-media:focus-visible .jit-proj-expand{opacity:1;transform:none;}
  .jit-proj-media:focus-visible{outline:3px solid var(--brand-gold);outline-offset:3px;}
  .jit-proj-body{display:flex;flex-direction:column;gap:14px;}
  .jit-proj-idx{font-family:var(--serif);font-size:56px;line-height:1;color:var(--champagne);font-weight:600;}
  .jit-proj-idx span{font-size:18px;color:var(--muted);margin-left:8px;}
  .jit-proj-title{align-items:center;}
  .jit-root .jit-proj-title h3{font-size:clamp(2rem,3vw,2.6rem);color:var(--brand-green-dark);line-height:1.05;}
  .jit-proj-body .loc{display:flex;align-items:center;gap:7px;font-size:14.5px;color:var(--muted);}
  .jit-proj-body .loc svg{width:16px;height:16px;color:var(--brand-gold-deep);}
  .jit-proj-specs{display:grid;grid-template-columns:1fr 1fr;margin:8px 0 6px;border-top:1px solid var(--line);}
  .jit-proj-specs>div{padding:16px 0;border-bottom:1px solid var(--line);}
  .jit-proj-specs>div:nth-child(odd){padding-right:16px;}
  .jit-proj-specs dt{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:4px;}
  .jit-proj-specs dd{margin:0;font-family:'Manrope',sans-serif;font-weight:800;font-size:17px;color:var(--brand-green-dark);}
  .jit-proj-body a.plink{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border:1.5px solid var(--brand-green);border-radius:4px;color:var(--brand-green);font-size:13.5px;font-weight:700;letter-spacing:.02em;transition:background .3s ease,color .3s ease,gap .3s ease;}
  .jit-proj-body a.plink:hover{background:var(--brand-green);color:#fff;gap:16px;}
  @media(max-width:900px){
    .jit-projects-list{gap:56px;}
    .jit-proj-row,.jit-proj-row.is-flip{grid-template-columns:1fr;gap:26px;}
    .jit-proj-row.is-flip>.jit-mask{order:0;}
    .jit-proj-media{height:320px;}
    .jit-proj-idx{font-size:42px;}
  }
  @media(max-width:520px){.jit-proj-media{height:250px;}.jit-proj-specs{grid-template-columns:1fr;}.jit-proj-specs>div:nth-child(odd){padding-right:0;}}

  /* Process: timeline that draws in */
  .jit-steps{position:relative;padding-top:4px;}
  .jit-steps::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(255,255,255,.18);}
  .jit-steps::after{content:"";position:absolute;left:0;top:0;height:2px;width:100%;background:var(--brand-gold);transform:scaleX(0);transform-origin:left;transition:transform 2s var(--ease-lux) .2s;}
  .jit-steps.is-in::after{transform:scaleX(1);}
  .jit-root .jit-step{border-top:0;padding-top:30px;position:relative;}
  .jit-step::before{content:"";position:absolute;left:0;top:-5px;width:11px;height:11px;border-radius:50%;background:var(--brand-gold);box-shadow:0 0 0 5px rgba(232,174,44,.18);}
  .jit-step .idx{font-family:var(--serif);font-size:48px;}
  @media(max-width:940px){.jit-steps::before,.jit-steps::after{display:none;}.jit-root .jit-step{border-top:1px solid rgba(255,255,255,.2);padding-top:22px;}.jit-step::before{top:-6px;}}

  /* Why us */
  .jit-why-media{height:460px;}
  .jit-why-row{transition:background .3s ease;}
  .jit-why-row .ico{transition:transform .35s var(--ease-lux);}
  .jit-why-row:hover .ico{transform:translateY(-3px);}
  @media(max-width:900px){.jit-why-media{height:300px;}}

  /* Testimonials: one quote at a time */
  .jit-testi-layout{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:center;}
  .jit-testi-stage{position:relative;padding:48px 52px 34px;background:var(--ivory);border-left:3px solid var(--brand-gold);}
  .jit-testi-stage .jit-testi-quote{color:var(--champagne);margin-bottom:10px;}
  .jit-testi-track{display:grid;}
  .jit-testi-slide{grid-area:1/1;margin:0;opacity:0;transform:translateX(24px);transition:opacity .8s var(--ease-lux),transform .8s var(--ease-lux);pointer-events:none;}
  .jit-testi-slide.is-active{opacity:1;transform:none;pointer-events:auto;}
  .jit-testi-slide .quote{margin:0;font-family:var(--serif);font-size:clamp(1.7rem,2.8vw,2.4rem);line-height:1.22;font-weight:500;color:var(--brand-green-dark);}
  .jit-testi-slide .who{margin-top:22px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);}
  .jit-testi-nav{display:flex;align-items:center;gap:14px;margin-top:30px;}
  .jit-testi-nav>button{width:40px;height:40px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--brand-green-dark);cursor:pointer;transition:background .25s ease,border-color .25s ease;}
  .jit-testi-nav>button:hover{background:var(--brand-green);border-color:var(--brand-green);color:#fff;}
  .jit-testi-dots{display:flex;gap:8px;}
  .jit-testi-dots button{width:22px;height:3px;padding:0;border:0;background:var(--line);cursor:pointer;transition:width .3s ease,background .3s ease;}
  .jit-testi-dots button.is-active{width:40px;background:var(--brand-gold);}
  @media(max-width:900px){.jit-testi-layout{grid-template-columns:1fr;gap:24px;}.jit-testi-stage{padding:34px 26px 26px;}}

  /* Contact */
  .jit-form{border-top:0;border-radius:6px;box-shadow:0 30px 60px -30px rgba(9,59,36,.35);}
  .jit-form::before{content:"";display:block;height:3px;margin:-34px -34px 30px;background:linear-gradient(90deg,var(--brand-gold),var(--champagne));border-radius:6px 6px 0 0;}
  @media(max-width:520px){.jit-form::before{margin:-22px -22px 22px;}}
  .jit-info-row .v a:hover{color:var(--brand-green);}

  /* Footer call to action */
  .jit-foot-cta{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap;padding-top:64px;padding-bottom:56px;border-bottom:1px solid rgba(255,255,255,.1);}
  .jit-foot-cta .kicker-light{font-size:11.5px;letter-spacing:.16em;color:var(--brand-gold);font-weight:700;margin-bottom:10px;}
  .jit-root .jit-foot-cta h3{color:#fff;font-size:clamp(2rem,3.6vw,3rem);line-height:1.05;}
  .jit-foot-cta-actions{display:flex;gap:12px;flex-wrap:wrap;}

  /* Full-screen image viewer */
  .jit-lightbox{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;background:rgba(4,22,13,.96);color:#fff;animation:lbIn .35s ease;}
  @keyframes lbIn{from{opacity:0;}to{opacity:1;}}
  .jit-lb-top{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;}
  .jit-lb-count{font-family:var(--serif);font-size:20px;font-weight:600;}
  .jit-lb-close{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;cursor:pointer;}
  .jit-lb-close:hover{background:rgba(255,255,255,.12);}
  .jit-lb-stage{flex:1;min-height:0;display:flex;align-items:center;gap:16px;padding:0 24px;}
  .jit-lb-figure{flex:1;min-width:0;height:100%;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;animation:lbFig .5s var(--ease-lux);}
  @keyframes lbFig{from{opacity:0;transform:scale(.97);}to{opacity:1;transform:none;}}
  .jit-lb-figure img{max-width:100%;max-height:calc(100% - 50px);object-fit:contain;border-radius:4px;box-shadow:0 30px 80px rgba(0,0,0,.5);background:#0B2A1A;min-width:min(60vw,700px);min-height:min(40vh,380px);}
  .jit-lb-figure figcaption{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap;justify-content:center;font-size:14px;}
  .jit-lb-figure figcaption span{font-size:12px;color:rgba(255,255,255,.6);}
  .jit-lb-arrow{flex:none;width:52px;height:52px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.04);color:#fff;cursor:pointer;transition:background .25s ease,color .25s ease;}
  .jit-lb-arrow:hover{background:var(--brand-gold);border-color:var(--brand-gold);color:var(--brand-green-dark);}
  .jit-lb-thumbs{display:flex;justify-content:center;gap:10px;padding:16px 24px 22px;overflow-x:auto;}
  .jit-lb-thumbs button{flex:none;width:84px;height:56px;padding:0;border:2px solid transparent;border-radius:4px;overflow:hidden;background:#123A26;cursor:pointer;opacity:.55;transition:opacity .25s ease,border-color .25s ease;}
  .jit-lb-thumbs button.is-active,.jit-lb-thumbs button:hover{opacity:1;border-color:var(--brand-gold);}
  .jit-lb-thumbs img{width:100%;height:100%;object-fit:cover;display:block;}
  .jit-lightbox button:focus-visible{outline:2px solid var(--brand-gold);outline-offset:3px;}
  @media(max-width:640px){
    .jit-lb-stage{padding:0 8px;gap:6px;}
    .jit-lb-arrow{width:40px;height:40px;position:absolute;bottom:96px;}
    .jit-lb-arrow.prev{left:16px;}.jit-lb-arrow.next{right:16px;}
    .jit-lb-figure img{min-width:0;min-height:0;}
    .jit-lb-thumbs button{width:64px;height:44px;}
  }

  /* Reduced motion: keep everything, drop the movement */
  @media(prefers-reduced-motion:reduce){
    .jit-root [data-reveal],.jit-root [data-reveal="mask"]{opacity:1 !important;transform:none !important;transition:none !important;}
    .jit-root [data-reveal="mask"]::after{display:none;}
    .jit-root [data-reveal="mask"] .jit-photo{transform:none !important;}
    .jit-hero-slide{transition:opacity .4s linear;}
    .jit-hero-slide img{animation:none !important;}
    .jit-hero-dot.is-active span{animation:none;width:100%;}
    .jit-steps::after{transform:scaleX(1);transition:none;}
    .jit-caption-in,.jit-lightbox,.jit-lb-figure,.jit-mobile-menu.open{animation:none;}
    .jit-testi-slide{transition:none;}
    .jit-root .jit-btn-gold::after{display:none;}
  }
`;

function scrollToId(e, id){
  e?.preventDefault();
  const targetId = id.replace('#','');
  const el = document.getElementById(targetId);
  if(window.location.hash !== `#${targetId}`){
    window.history.pushState(null, "", `#${targetId}`);
  }
  if(el && el.scrollIntoView){
    el.scrollIntoView({behavior:'smooth', block:'start'});
  }
}

function scrollToCurrentHash(){
  const targetId = window.location.hash.replace('#','');
  if(!targetId) return;
  const el = document.getElementById(targetId);
  if(el && el.scrollIntoView) el.scrollIntoView({behavior:'smooth', block:'start'});
}

window.addEventListener('hashchange', scrollToCurrentHash);
window.addEventListener('popstate', scrollToCurrentHash);
requestAnimationFrame(scrollToCurrentHash);

const SUBPAGE_STYLE = `
  :root{--ink:#172B22;--pine:#093B24;--paper:#FFFFFF;--paper-2:#EFF6F1;--gold:#10532A;--gold-deep:#093B24;--accent:#E8AE2C;--line:#DFE8E2;--muted:#64748B;}
  *{box-sizing:border-box;} body{margin:0;font-family:'Inter',sans-serif;color:var(--ink);background:var(--paper);line-height:1.6;}
  h1,h2,h3{font-family:'Manrope',sans-serif;color:var(--pine);margin:0;font-weight:500;}
  a{color:inherit;text-decoration:none;}
  .wrap{max-width:900px;margin:0 auto;padding:0 28px;}
  header.top{background:var(--paper);border-bottom:1px solid var(--line);}
  .toprow{display:flex;align-items:center;justify-content:space-between;padding:16px 0;}
  .brand{display:flex;align-items:center;gap:10px;font-family:'Manrope',sans-serif;font-size:17px;color:var(--pine);font-weight:600;}
  .back{font-size:13.5px;font-weight:600;color:var(--pine);border:1px solid var(--line);padding:8px 14px;border-radius:3px;}
  .hero{background:var(--pine);color:var(--paper);padding:56px 0 44px;}
  .kicker{font-size:12.5px;color:#E8AE2C;font-weight:600;letter-spacing:.02em;margin-bottom:10px;}
  .hero h1{color:var(--paper);font-size:clamp(1.7rem,3.4vw,2.4rem);max-width:22ch;}
  .hero p{color:#E2EEE8;margin-top:14px;font-size:15.5px;max-width:60ch;}
  main{padding:48px 0 64px;}
  .section-note{background:var(--paper-2);border-left:3px solid var(--accent);padding:16px 20px;font-size:13.5px;color:var(--muted);margin-bottom:32px;}
  .internal-note{background:#FFF8E6;border:1px solid #F0D48A;padding:18px 20px;font-size:13.5px;color:#6B4E0A;margin-bottom:28px;}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:8px;}
  @media(max-width:640px){.grid{grid-template-columns:1fr;}}
  .card{border:1px solid var(--line);padding:20px;background:var(--paper);}
  .card h3{font-size:15.5px;margin-bottom:8px;} .card p{font-size:13.5px;color:var(--muted);margin:0;}
  .cta{margin-top:40px;padding:28px;background:var(--paper-2);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;}
  .cta p{margin:0;font-size:14.5px;} .btnx{display:inline-flex;padding:11px 22px;background:var(--accent);color:var(--pine);font-weight:700;font-size:13.5px;border-radius:6px;}
  footer{border-top:1px solid var(--line);padding:22px 0;font-size:12px;color:var(--muted);}
`;

const SUBPAGES = {
  "follow-up": {kicker:"ENQUIRY & FOLLOW-UP", title:"We follow up on every enquiry — on record",
    intro:"Once you enquire about a plot, your query goes into a tracked follow-up queue, not a notebook that gets lost.",
    cards:[["Logged the same day","Every walk-in, call, or website enquiry is logged against a plot and a coordinator on the same day."],
      ["A fixed follow-up owner","One coordinator owns your enquiry end-to-end, so you're not repeating your story each time."],
      ["Scheduled site visits","Follow-ups include a proposed site visit slot, not just a check-in call."],
      ["Status you can ask for","Call or email us anytime and we can tell you exactly where your enquiry stands."]]},
  "crm": {kicker:"CUSTOMER RELATIONSHIP MANAGEMENT", title:"One record, from first call to possession",
    intro:"Your booking, payments, cheque clearance, registry and possession status all live under one buyer record internally.",
    cards:[["Single buyer file","Booking, payment history and documents are tied to your name and plot number."],
      ["No repeated paperwork","Because your details are on file, follow-up documentation doesn't start from zero."],
      ["Partner mapping","If you were referred by an partner or promoter, that's recorded too."],
      ["Access to your status","Ask your coordinator or call our office for a summary of your file anytime."]]},
  "calls": {kicker:"CALL TRACKING", title:"A dedicated desk for buyer & enquiry calls",
    intro:"Calls related to bookings, payments, and site queries are logged and routed to the right person.",
    cards:[["Direct line","+91 93360 81002 — reach our office directly."],
      ["Logged calls","Every inbound call about an existing booking is noted against that buyer's file."],
      ["Escalation path","Unresolved queries are escalated to a senior coordinator."],
      ["Office hours","Monday–Saturday. Outside these hours, leave your number via the contact form."]]},
  "buyers": {kicker:"FOR OUR BUYERS", title:"What to expect as a Jigyasa Group Of Companies buyer",
    intro:"A short, honest look at what the buying process involves, from the first site visit to holding your registry papers.",
    cards:[["Before you book","Visit the site, verify plot boundaries on ground, and get the layout plan explained."],
      ["Documents you'll need","ID proof, address proof and PAN are typically required; your coordinator confirms the exact list."],
      ["Payment options","Lump sum or EMI plans; PLC and any interest are disclosed at booking, not after."],
      ["After possession","You receive registry documents and a possession handover, on file for your reference."]]},
  "registration": {kicker:"PLOT REGISTRATION", title:"How plot registration works",
    intro:"Registration is initiated once your payment plan for a plot is complete, and is tracked plot-by-plot.",
    note:"Exact registration timelines and charges vary by site and are confirmed at booking — this is a general overview.",
    cards:[["Trigger point","Registration is taken up once your agreed payment schedule for the plot is complete."],
      ["Stamp duty & charges","Applicable charges are disclosed before the registry date, not added as a surprise."],
      ["Your presence","You (or an authorised representative with a power of attorney) attend the registry office."],
      ["What you get","Registered sale deed copies and an update to your buyer file marking registry complete."]]},
  "project-status": {kicker:"PROJECT & SITE STATUS", title:"Where each site currently stands",
    intro:"Here's the kind of status update we track per site internally, and can share with you on request.",
    cards:[["Layout & approval stage","Whether the site's layout plan is approved and by which authority."],
      ["Infrastructure status","Roads, drainage, boundary wall and lighting — completed vs. planned."],
      ["Booking status","How many plots are booked, reserved, or still available in a given block."],
      ["Possession readiness","Whether a block is possession-ready or pending infrastructure completion."]]},
  "admin": {kicker:"ADMINISTRATION", title:"Administration & internal oversight",
    intro:"This area covers internal administrative controls for our team.",
    internal:true,
    note:"This is an internal, staff-only area used for day-to-day site and account administration. If you're a customer or partner, please use Contact Us below and our team will help directly.",
    cards:[["Internal access only","Site creation, plot record management and internal approvals are handled here by authorised staff."],
      ["Not a customer portal","There's no customer login here — buyer and partner status is shared directly by your coordinator."]]},
  "report": {kicker:"REPORTS & TRANSPARENCY", title:"The kind of reporting we keep on every site",
    intro:"Internally, we track detailed reports on sales, payments, registry and possession for every site.",
    cards:[["Sales & business reports","Project-wise sales summaries and business totals, tracked per site."],
      ["Registry & possession reports","Which plots have registry done, which are pending, and possession-due lists."],
      ["Payment & pendency reports","Cheque clearance status, due instalments, and partner-wise pendency."],
      ["Ask for your extract","You can request a summary relevant to your own plot anytime."]]},
  "promoter": {kicker:"PROMOTER NETWORK", title:"Our promoter & partner network",
    intro:"Promoters and partners represent specific sites on our behalf, and are mapped in our system.",
    cards:[["Site-mapped promoters","Each promoter is assigned to specific sites, not our whole portfolio."],
      ["Verifiable identity","If someone claims to represent us, call our office to confirm before proceeding."],
      ["Payout tracking","Promoter commissions are tracked against actual closed bookings."],
      ["Want to become one?","See Partner With Us on our homepage, or contact us directly."]]},
  "daybook": {kicker:"DAILY TRANSACTION LOG", title:"Payments are logged the day they're received",
    intro:"Every payment — cash, cheque, or online — is entered into our daybook the day it comes in.",
    cards:[["Same-day entry","Payments are recorded the day they're received, not batched later."],
      ["Cheque status tracking","Cheques are tracked through clearance; a bounced cheque is flagged immediately."],
      ["Plot-linked, not generic","Every entry is tied to a specific plot and buyer account."]]},
  "investor": {kicker:"FOR INVESTORS", title:"Investing in land through Jigyasa Group Of Companies",
    intro:"For those looking at land as a longer-term investment, here's what our process offers.",
    note:"This is general information, not financial advice. Please make your own assessment or consult an advisor before investing.",
    cards:[["Documented ownership","Your plot is registered in your name, with a file tracking payment and registry history."],
      ["Site selection support","We can walk you through layouts, road access and development stage before you decide."],
      ["Transparent charges","PLC, interest (if any) and registry costs are disclosed upfront."],
      ["Long-term relationship","Ask us about our partner/investor terms for holding multiple plots over time."]]},
  "registry": {kicker:"REGISTRY PROCESS", title:"Getting your registry done, step by step",
    intro:"Registry is the legal transfer of the plot into your name — tracked as its own stage in your file.",
    cards:[["When it happens","Once your payment plan is complete, your file moves into the registry queue."],
      ["Documents needed","Valid ID, address proof and PAN; your coordinator confirms specifics."],
      ["At the registry office","You, or your authorised representative, attend on the scheduled date."],
      ["After registry","You receive certified copies of your registered sale deed."]]},
  "possession": {kicker:"POSSESSION PROCESS", title:"What happens at possession",
    intro:"Possession is physically handing your plot over to you, with documentation — the final step after registry.",
    cards:[["Possession-ready blocks","A block is marked possession-ready once its infrastructure is complete."],
      ["Joint site walk","We walk the plot boundaries with you, matching them against the approved layout map."],
      ["Handover documentation","You receive a possession letter alongside your registry papers."],
      ["Building on your plot","Once possession is complete, you're free to begin construction as per local norms."]]},
  "hr": {kicker:"CAREERS", title:"Work with Jigyasa Group Of Companies",
    intro:"We're a growing team across sales, site operations, and back-office roles in Lucknow.",
    cards:[["Sales & CRM roles","For people who enjoy meeting buyers and following through on commitments."],
      ["Site operations","On-ground coordination — site visits, boundary verification, vendor coordination."],
      ["Back office & accounts","Payment tracking, daybook maintenance, documentation support."],
      ["How to apply","Send your resume via Contact Us below and mention the role you're interested in."]]},
  "attendance": {kicker:"STAFF ATTENDANCE", title:"Staff attendance & scheduling",
    intro:"This area tracks day-to-day attendance for our internal team.",
    internal:true,
    note:"This is an internal, staff-only module for tracking employee attendance. It isn't something customers or partners need to access.",
    cards:[["Internal use only","Monthly and yearly attendance records for staff are maintained here by HR."],
      ["Not customer-facing","There's nothing here relevant to buyers, investors, or partners."]]},
  "logout": {kicker:"ACCOUNT", title:"You're not logged in",
    intro:"This is our public website — there's no login required to browse it, book a site visit, or get in touch.",
    internal:true,
    note:"If you were expecting a staff or partner login area, that lives on a separate internal system, not on this public site.",
    cards:[["Browsing is open to everyone","Projects, pricing, process and contact details are all public on this site."],
      ["Staff & partner logins","Handled through a separate internal system, not through this website."]]},
};

function buildSubpageHtml(slug){
  const d = SUBPAGES[slug];
  if(!d) return null;
  const noteHtml = d.note ? `<div class="${d.internal?'internal-note':'section-note'}">${d.note}</div>` : "";
  const cardsHtml = d.cards.map(([t,p]) => `<div class="card"><h3>${t}</h3><p>${p}</p></div>`).join("");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${d.title} — Jigyasa Group Of Companies</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>${SUBPAGE_STYLE}</style></head>
<body>
<header class="top"><div class="wrap toprow">
  <div class="brand">Jigyasa Group Of Companies</div>
  <a class="back" href="#" onclick="window.close();return false;">&larr; Close tab</a>
</div></header>
<section class="hero"><div class="wrap">
  <div class="kicker">${d.kicker}</div><h1>${d.title}</h1><p>${d.intro}</p>
</div></section>
<main class="wrap">
  ${noteHtml}
  <div class="grid">${cardsHtml}</div>
  <div class="cta"><p>Have a question about this? Our team can walk you through it directly.</p>
    <a class="btnx" href="tel:+919336081002">Call +91 93360 81002</a>
  </div>
</main>
<footer class="wrap">© 2026 Jigyasa Group Of Companies — Sector 14/105, Vrindavan Yojan, Telibagh, Lucknow.</footer>
</body></html>`;
}

function openSubpage(slug){
  const html = buildSubpageHtml(slug);
  if(!html) return;
  try{
    const blob = new Blob([html], {type: "text/html"});
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if(!win){
      alert("Your browser blocked the new tab. Please allow pop-ups for this site and try again.");
    }
  }catch(err){
    alert("Could not open this page in a new tab in this preview. It will work once you open the downloaded HTML file directly in your browser.");
  }
}

const IconMail = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg>);
const IconPhone = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>);
const IconPin = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.4"/></svg>);
const IconShield = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>);
const IconDoc = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M6 2h9l3 3v17H6z"/><path d="M14 2v4h4"/><path d="M9 12h6M9 16h6M9 9h3"/></svg>);
const IconCoins = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v6c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M3 13v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/><ellipse cx="17" cy="12" rx="4.5" ry="2.2"/></svg>);
const IconUsers = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14a5 5 0 0 1 5 5"/></svg>);
const IconHeadset = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="1"/><rect x="17" y="13" width="4" height="6" rx="1"/><path d="M20 19v1a3 3 0 0 1-3 3h-3"/></svg>);
const IconMenu = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg>);
const IconClose = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>);
const IconTree = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><path d="M12 3l4.5 6h-2.7l3.7 5.2h-3l3 4.3H8l3-4.3h-3l3.7-5.2H8.5z"/><path d="M12 18.5V21"/></svg>);
const IconRoad = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><path d="M8 21L10 3h4l2 18"/><path d="M12 5v3M12 11v3M12 17v2"/></svg>);
const IconWall = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><rect x="3" y="10" width="7" height="5"/><rect x="10" y="10" width="7" height="5"/><rect x="6.5" y="5" width="7" height="5"/><path d="M17 15v-9l4 2v9"/></svg>);
const IconDrop = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/></svg>);
const IconLamp = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><path d="M12 3v3"/><path d="M8 6h8l-1.5 5h-5z"/><path d="M12 11v10"/><path d="M8 21h8"/></svg>);
const IconGate = () => (<svg viewBox="0 0 24 24" strokeWidth="1.6" fill="none" width="26" height="26"><path d="M4 20V6l8-3 8 3v14"/><path d="M4 20h16"/><path d="M9 20v-6h6v6"/></svg>);
const IconQuote = () => (<svg viewBox="0 0 32 24" width="34" height="26" fill="none"><path d="M9 2C4.6 4.4 2 8.2 2 12.6 2 16.5 4.6 19 8 19c2.8 0 5-2.1 5-4.9 0-2.6-1.9-4.5-4.4-4.5-.4 0-.8.1-1.1.2C8 7 10.2 4.6 13 3.1L9 2z" fill="#10532A"/><path d="M24 2c-4.4 2.4-7 6.2-7 10.6 0 3.9 2.6 6.4 6 6.4 2.8 0 5-2.1 5-4.9 0-2.6-1.9-4.5-4.4-4.5-.4 0-.8.1-1.1.2-.5-2.8 1.7-5.2 4.5-6.7L24 2z" fill="#10532A"/></svg>);

function WaveDivider({to}){
  return (
    <svg className="jit-wave" viewBox="0 0 1200 84" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,30 C260,96 620,80 1200,4 L1200,22 C700,92 300,100 0,48 Z" fill="#10532A"/>
      <path d="M0,54 C300,104 700,94 1200,28 L1200,42 C720,102 320,108 0,66 Z" fill="#E8AE2C"/>
      <path d="M0,66 C320,108 720,102 1200,42 L1200,84 L0,84 Z" fill={to}/>
    </svg>
  );
}

/* ---------- Motion helpers (public website only) ---------- */
function prefersReducedMotion(){
  return typeof window!=="undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function unsplash(id,w){ return `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`; }
function unsplashSet(id){ return [640,960,1400,2000].map(w=>`${unsplash(id,w)} ${w}w`).join(", "); }

// Adds .is-in to [data-reveal] elements as they scroll into view.
function useScrollReveal(){
  useEffect(()=>{
    const els=Array.from(document.querySelectorAll(".jit-root [data-reveal]"));
    if(prefersReducedMotion() || !("IntersectionObserver" in window)){ els.forEach(el=>el.classList.add("is-in")); return; }
    const io=new IntersectionObserver((entries)=>{
      entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("is-in"); io.unobserve(en.target); } });
    },{rootMargin:"0px 0px -8% 0px",threshold:0.12});
    els.forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);
}

// Gentle vertical drift for images marked [data-parallax]; only while on screen.
function useParallax(){
  useEffect(()=>{
    if(prefersReducedMotion()) return;
    const els=Array.from(document.querySelectorAll(".jit-root [data-parallax]"));
    let raf=0;
    const update=()=>{
      raf=0;
      const vh=window.innerHeight;
      els.forEach(el=>{
        const box=(el.parentElement||el).getBoundingClientRect();
        if(box.bottom<-100 || box.top>vh+100) return;
        const p=(box.top+box.height/2-vh/2)/vh;
        const amt=Number(el.dataset.parallax)||36;
        el.style.transform=`translate3d(0,${(-p*amt).toFixed(1)}px,0) scale(1.14)`;
      });
    };
    const onScroll=()=>{ if(!raf) raf=requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll);
    return ()=>{ window.removeEventListener("scroll",onScroll); window.removeEventListener("resize",onScroll); if(raf) cancelAnimationFrame(raf); };
  },[]);
}

// Counts up to an existing figure once it is visible.
function CountUp({to,suffix=""}){
  const ref=useRef(null);
  const [val,setVal]=useState(()=>prefersReducedMotion()?to:0);
  useEffect(()=>{
    if(prefersReducedMotion() || !("IntersectionObserver" in window)){ setVal(to); return; }
    let raf=0;
    const io=new IntersectionObserver(([en])=>{
      if(!en.isIntersecting) return;
      io.disconnect();
      const start=performance.now(), dur=1500;
      const tick=(t)=>{ const k=Math.min(1,(t-start)/dur); setVal(Math.round(to*(1-Math.pow(1-k,3)))); if(k<1) raf=requestAnimationFrame(tick); };
      raf=requestAnimationFrame(tick);
    },{threshold:0.4});
    if(ref.current) io.observe(ref.current);
    return ()=>{ io.disconnect(); if(raf) cancelAnimationFrame(raf); };
  },[to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// Swipe left/right on touch screens.
function useSwipe(onPrev,onNext){
  const start=useRef(null);
  return {
    onTouchStart:(e)=>{ const t=e.touches[0]; start.current={x:t.clientX,y:t.clientY}; },
    onTouchEnd:(e)=>{
      if(!start.current) return;
      const t=e.changedTouches[0], dx=t.clientX-start.current.x, dy=t.clientY-start.current.y;
      start.current=null;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.3){ dx<0?onNext():onPrev(); }
    }
  };
}

const IconChevron = ({dir="right"}) => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.8" style={{transform:dir==="left"?"scaleX(-1)":"none"}}><path d="M9 5l7 7-7 7"/></svg>);
const IconExpand = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.7"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>);
const IconPause = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.8"><path d="M9 5v14M15 5v14"/></svg>);
const IconPlay = () => (<svg className="jit-i" viewBox="0 0 24 24" strokeWidth="1.8"><path d="M8 5l11 7-11 7z"/></svg>);

/* ---------- Full-screen image viewer ---------- */
function Lightbox({images,index,onClose,onIndex}){
  const n=images.length;
  const go=useCallback((d)=>onIndex((index+d+n)%n),[index,n,onIndex]);
  const swipe=useSwipe(()=>go(-1),()=>go(1));
  const closeRef=useRef(null);
  useEffect(()=>{
    const onKey=(e)=>{ if(e.key==="Escape") onClose(); else if(e.key==="ArrowRight") go(1); else if(e.key==="ArrowLeft") go(-1); };
    document.addEventListener("keydown",onKey);
    const prevOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    if(closeRef.current) closeRef.current.focus();
    return ()=>{ document.removeEventListener("keydown",onKey); document.body.style.overflow=prevOverflow; };
  },[go,onClose]);
  const img=images[index];
  return (
    <div className="jit-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="jit-lb-top">
        <span className="jit-lb-count">{String(index+1).padStart(2,"0")} / {String(n).padStart(2,"0")}</span>
        <button ref={closeRef} className="jit-lb-close" onClick={onClose} aria-label="Close image viewer"><IconClose/></button>
      </div>
      <div className="jit-lb-stage" {...swipe}>
        <button className="jit-lb-arrow prev" onClick={()=>go(-1)} aria-label="Previous image"><IconChevron dir="left"/></button>
        <figure key={index} className="jit-lb-figure">
          <img src={img.full} alt={img.alt}/>
          <figcaption><b>{img.title}</b>{img.note && <span>{img.note}</span>}</figcaption>
        </figure>
        <button className="jit-lb-arrow next" onClick={()=>go(1)} aria-label="Next image"><IconChevron/></button>
      </div>
      <div className="jit-lb-thumbs">
        {images.map((im,i)=>(
          <button key={i} className={i===index?"is-active":""} onClick={()=>onIndex(i)} aria-label={`Show image ${i+1}: ${im.title}`}>
            <img src={im.thumb} alt="" loading="lazy" onError={(e)=>{e.currentTarget.style.visibility="hidden";}}/>
          </button>
        ))}
      </div>
    </div>
  );
}

function useLightbox(){
  const [state,setState]=useState(null);
  const lastFocus=useRef(null);
  const open=useCallback((images,i)=>{ lastFocus.current=document.activeElement; setState({images,index:i}); },[]);
  const close=useCallback(()=>{ setState(null); if(lastFocus.current && lastFocus.current.focus) lastFocus.current.focus(); },[]);
  const setIndex=useCallback((i)=>setState(s=>s?{...s,index:i}:s),[]);
  const node = state ? <Lightbox images={state.images} index={state.index} onClose={close} onIndex={setIndex}/> : null;
  return [open,node];
}

/* ---------- Sections ---------- */
const GALLERY = [
  {id:"1690065587467-d0e0f6d778de", alt:"Paved walkway lined with trees", title:"Paved, tree-lined walkways"},
  {id:"1782027405450-2a40c287c13b", alt:"Wide tree-lined road", title:"Wide internal roads"},
  {id:"1494380982332-dfc36fbfece6", alt:"Aerial view of homes along a planned street", title:"Planned streets and plots"},
].map(g=>({...g, full:unsplash(g.id,2000), thumb:unsplash(g.id,240), note:"Representative image"}));

function Amenities(){
  const items=[
    {icon:<IconRoad/>, t:"Wide, paved roads", d:"30–40 ft internal roads laid out before plots are sold, not after."},
    {icon:<IconTree/>, t:"Parks & green belts", d:"Dedicated green pockets in every site layout, not an afterthought."},
    {icon:<IconGate/>, t:"Boundary wall & gate", d:"Every site is fenced and gated as part of the base development."},
    {icon:<IconDrop/>, t:"Underground drainage", d:"Piped drainage laid before roads, avoiding waterlogging later."},
    {icon:<IconLamp/>, t:"Street lighting", d:"Lit internal roads across every developed block."},
    {icon:<IconWall/>, t:"Individual plot demarcation", d:"Each plot is pillar-marked on ground, matching the approved map."},
  ];
  const [openViewer,viewer]=useLightbox();
  const sizes=["(max-width:900px) 100vw, 640px","(max-width:900px) 50vw, 420px","(max-width:900px) 50vw, 420px"];
  return (
    <section className="jit-section jit-amenities">
      <div className="jit-wrap">
        <div className="jit-section-head jit-head-split">
          <div data-reveal>
            <div className="kicker">MASTER PLAN</div>
            <h2>What's built before a plot is ever sold</h2>
          </div>
          <p data-reveal style={{"--d":".1s"}}>These aren't add-ons promised for later — they're part of the layout every site is approved with.</p>
        </div>
        <div className="jit-gallery">
          {GALLERY.map((g,i)=>(
            <div className="jit-mask" data-reveal="mask" style={{"--d":`${i*0.12}s`}} key={g.id}>
              <button type="button" className={`jit-frame jit-gallery-item ${i===0?"jit-slant":""}`} onClick={()=>openViewer(GALLERY,i)} aria-label={`View ${g.title} full screen`}>
                <img className="jit-photo" src={unsplash(g.id,i===0?960:700)} srcSet={unsplashSet(g.id)} sizes={sizes[i]} alt={g.alt} loading="lazy" decoding="async" onError={(e)=>{e.currentTarget.style.display="none";}}/>
                <span className="jit-gallery-cap"><span>{g.title}</span><IconExpand/></span>
              </button>
            </div>
          ))}
        </div>
        <div className="jit-amen-grid">
          {items.map((it,i)=>(
            <div className="jit-amen" key={i} data-reveal style={{"--d":`${(i%3)*0.08}s`}}>
              <div className="jit-amen-badge">{it.icon}</div>
              <div><h4>{it.t}</h4><p>{it.d}</p></div>
            </div>
          ))}
        </div>
      </div>
      {viewer}
    </section>
  );
}

function Nav(){
  const [open,setOpen]=useState(false);
  const [solid,setSolid]=useState(false);
  const [active,setActive]=useState("");
  const links=[["#projects","Projects"],["#process","How It Works"],["#why","Why Us"],["#partner","Partner With Us"],["#contact","Contact"]];
  useEffect(()=>{
    const onScroll=()=>setSolid(window.scrollY>48);
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(()=>{
    if(!("IntersectionObserver" in window)) return;
    const ids=["projects","process","why","partner","contact"];
    const io=new IntersectionObserver((entries)=>{
      entries.forEach(en=>{ if(en.isIntersecting) setActive("#"+en.target.id); });
    },{rootMargin:"-45% 0px -50% 0px"});
    ids.forEach(id=>{ const el=document.getElementById(id); if(el) io.observe(el); });
    const top=document.getElementById("top");
    const ioTop=new IntersectionObserver(([en])=>{ if(en.isIntersecting) setActive(""); },{rootMargin:"0px 0px -60% 0px"});
    if(top) ioTop.observe(top);
    return ()=>{ io.disconnect(); ioTop.disconnect(); };
  },[]);
  return (
    <>
    <nav className={`jit-nav ${solid||open?"is-solid":"is-top"}`}>
      <div className="jit-wrap jit-navrow">
        <a href="#top" className="jit-brand" onClick={(e)=>scrollToId(e,'#top')}>
          <img className="jit-brand-logo" src="/assets/jigyasa-logo-mark.png" alt="Jigyasa Group logo"/>
          <span className="jit-brand-text">
            <span className="name">Jigyasa Group Of Companies</span><br/>
            <span className="tag">Jigyasa Infra Pvt Ltd</span>
          </span>
        </a>
        <div className="jit-navlinks">{links.map(([href,label])=><a key={href} href={href} className={active===href?"is-active":""} aria-current={active===href?"true":undefined} onClick={(e)=>scrollToId(e,href)}>{label}</a>)}</div>
        <div className="jit-navcta">
          <a className="jit-navphone" href="tel:+919336081002"><IconPhone/><span>+91 93360 81002</span></a>
          <a className="jit-btn jit-btn-gold" href="#contact" onClick={(e)=>scrollToId(e,'#contact')}>Book a Site Visit</a>
          <a className="jit-btn jit-btn-outline" href="/software">Login</a>
          <button className="jit-menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<IconClose/>:<IconMenu/>}</button>
        </div>
      </div>
      <div className={`jit-mobile-menu jit-wrap ${open?'open':''}`}>
        <a href="#contact" onClick={(e)=>{setOpen(false);scrollToId(e,'#contact');}}>Book a Site Visit</a>
        {links.map(([href,label])=><a key={href} href={href} onClick={(e)=>{setOpen(false);scrollToId(e,href);}}>{label}</a>)}
        <a href="/software">Login</a>
      </div>
    </nav>
    </>
  );
}

const HERO_SLIDES = [
  {src:"/assets/hero-construction-building.png", alt:"Residential tower under construction at dusk", caption:"Construction in progress", pos:"68% center", local:true},
  {id:"1494380982332-dfc36fbfece6", alt:"Aerial view of homes along a planned street", caption:"Planned streets and plots", pos:"center"},
  {id:"1782027405450-2a40c287c13b", alt:"Wide tree-lined road", caption:"Wide internal roads", pos:"center"},
  {id:"1668911495278-487418f8f72d", alt:"Modern two-storey home with a green front lawn", caption:"Homes on developed plots", pos:"center"},
];
const HERO_INTERVAL = 7000;

function Hero(){
  const n=HERO_SLIDES.length;
  const [idx,setIdx]=useState(0);
  const [prev,setPrev]=useState(-1);
  const [loaded,setLoaded]=useState(()=>new Set([0,1]));
  const [userPaused,setUserPaused]=useState(()=>prefersReducedMotion());
  const [visible,setVisible]=useState(true);
  const [docVisible,setDocVisible]=useState(true);
  const ref=useRef(null);
  const playing=!userPaused && visible && docVisible;

  const idxRef=useRef(0);
  const goTo=useCallback((next)=>{
    const target=((next%n)+n)%n, cur=idxRef.current;
    if(target===cur) return;
    idxRef.current=target;
    setPrev(cur);
    setIdx(target);
    setLoaded(s=>{ if(s.has(target) && s.has((target+1)%n)) return s; const t=new Set(s); t.add(target); t.add((target+1)%n); return t; });
  },[n]);
  const step=useCallback((d)=>goTo(idxRef.current+d),[goTo]);

  useEffect(()=>{ if(!playing) return; const t=setTimeout(()=>step(1),HERO_INTERVAL); return ()=>clearTimeout(t); },[idx,playing,step]);
  useEffect(()=>{
    const onVis=()=>setDocVisible(!document.hidden);
    document.addEventListener("visibilitychange",onVis);
    let io;
    if("IntersectionObserver" in window && ref.current){ io=new IntersectionObserver(([en])=>setVisible(en.isIntersecting),{threshold:0.15}); io.observe(ref.current); }
    return ()=>{ document.removeEventListener("visibilitychange",onVis); if(io) io.disconnect(); };
  },[]);
  const swipe=useSwipe(()=>step(-1),()=>step(1));
  const cur=HERO_SLIDES[idx];

  return (
    <header className={`jit-hero ${playing?"":"is-paused"}`} id="top" ref={ref} aria-roledescription="carousel" aria-label="Featured photographs" {...swipe}>
      <div className="jit-hero-slides">
        {HERO_SLIDES.map((s,i)=>(
          <div key={i} className={`jit-hero-slide kb-${i%2} ${i===idx?"is-active":""} ${i===prev?"is-prev":""}`} aria-hidden={i!==idx}>
            {loaded.has(i) && (
              s.local
                ? <img src={s.src} alt={s.alt} style={{objectPosition:s.pos}} fetchpriority={i===0?"high":"auto"} decoding="async"/>
                : <img src={unsplash(s.id,1600)} srcSet={unsplashSet(s.id)} sizes="100vw" alt={s.alt} style={{objectPosition:s.pos}} decoding="async" onError={(e)=>{e.currentTarget.style.display="none";}}/>
            )}
          </div>
        ))}
      </div>
      <div className="jit-hero-shade" aria-hidden="true"/>
      <div className="jit-wrap jit-hero-grid">
        <div>
          <div className="jit-hero-kicker jit-rise">A LUCKNOW-BASED REAL ESTATE DEVELOPER</div>
          <h1 className="jit-rise jit-hero-title" style={{animationDelay:'.08s'}}><span>Land, planned</span> <em>properly.</em></h1>
          <p className="jit-hero-sub jit-rise" style={{animationDelay:'.18s'}}>
            Jigyasa Group Of Companies develops fully-documented residential plots across Lucknow —
            every site surveyed, every payment tracked, every registry followed through to possession.
          </p>
          <div className="jit-hero-actions jit-rise" style={{animationDelay:'.28s'}}>
            <a className="jit-btn jit-btn-gold" href="#contact" onClick={(e)=>scrollToId(e,'#contact')}>Book a Site Visit</a>
            <a className="jit-btn jit-btn-ghost-light" href="#projects" onClick={(e)=>scrollToId(e,'#projects')}>View Current Sites</a>
          </div>
          <div className="jit-hero-stats jit-rise" style={{animationDelay:'.38s'}}>
            <div className="jit-hero-stat"><div className="num"><CountUp to={9} suffix="+"/></div><div className="lbl">Sites developed</div></div>
            <div className="jit-hero-stat"><div className="num"><CountUp to={500} suffix="+"/></div><div className="lbl">Families settled</div></div>
            <div className="jit-hero-stat"><div className="num">2015</div><div className="lbl">ISO 9001 certified</div></div>
          </div>
        </div>
      </div>
      <div className="jit-hero-bar">
        <div className="jit-wrap jit-hero-bar-row">
          <div className="jit-hero-caption" aria-live="polite">
            <span key={idx} className="jit-caption-in">{cur.caption}{!cur.local && <em> · Representative image</em>}</span>
          </div>
          <div className="jit-hero-controls">
            <span className="jit-hero-count">{String(idx+1).padStart(2,"0")}<i>/</i>{String(n).padStart(2,"0")}</span>
            <div className="jit-hero-dots">
              {HERO_SLIDES.map((s,i)=>(
                <button key={i} className={`jit-hero-dot ${i===idx?"is-active":""} ${i<idx?"is-done":""}`} onClick={()=>goTo(i)} aria-label={`Show slide ${i+1}: ${s.caption}`} aria-current={i===idx?"true":undefined}>
                  <span key={i===idx?`a${idx}`:"x"} style={{animationDuration:`${HERO_INTERVAL}ms`}}/>
                </button>
              ))}
            </div>
            <button className="jit-hero-btn" onClick={()=>step(-1)} aria-label="Previous slide"><IconChevron dir="left"/></button>
            <button className="jit-hero-btn" onClick={()=>step(1)} aria-label="Next slide"><IconChevron/></button>
            <button className="jit-hero-btn" onClick={()=>setUserPaused(p=>!p)} aria-label={userPaused?"Play slideshow":"Pause slideshow"}>{userPaused?<IconPlay/>:<IconPause/>}</button>
          </div>
        </div>
      </div>
    </header>
  );
}

function About(){
  return (
    <section className="jit-section jit-about">
      <div className="jit-wrap jit-about-grid">
        <div className="jit-about-media">
          <div className="jit-mask" data-reveal="mask">
            <div className="jit-frame jit-slant"><img className="jit-photo" data-parallax="34" src={unsplash("1668911495278-487418f8f72d",1000)} srcSet={unsplashSet("1668911495278-487418f8f72d")} sizes="(max-width:900px) 100vw, 560px" alt="Modern two-storey home with a green front lawn" loading="lazy" decoding="async" onError={(e)=>{e.currentTarget.style.display="none";}}/></div>
          </div>
        <div className="jit-about-badge" data-reveal style={{"--d":".25s"}}>
          <div className="row"><span className="k">Entity</span><span className="v">Jigyasa Group Of Companies</span></div>
          <div className="row"><span className="k">Certification</span><span className="v">ISO 9001:2015</span></div>
          <div className="row"><span className="k">Head Office</span><span className="v">Telibagh, Lucknow</span></div>
          <div className="row"><span className="k">Focus</span><span className="v">Residential Plot Development</span></div>
        </div>
        </div>
        <div className="jit-about-copy">
          <div className="jit-section-head" style={{marginBottom:'18px'}} data-reveal>
            <div className="kicker">ABOUT US</div>
            <h2>A developer, not just a seller of land</h2>
          </div>
          <p data-reveal style={{"--d":".1s"}}>We plan sites the way a township should be planned first: surveyed layouts, marked plot boundaries,
          and infrastructure that's committed to on paper before a single plot is sold.</p>
          <p data-reveal style={{"--d":".18s"}}>Every buyer's file is tracked from booking to possession — payments, cheque clearance, PLC charges
          and registry status are all logged against the plot, not lost in a filing cabinet.</p>
        </div>
      </div>
    </section>
  );
}

function Swatch({pattern, color}){
  const cols=5, w=100, h=46, gap=3;
  const cw=(w-gap*(cols-1))/cols;
  const rowsPattern=[pattern.slice(0,5), pattern.slice(5,10)];
  return (
    <svg width="100" height="52" viewBox={`0 0 ${w} ${h+6}`} style={{marginBottom:'2px'}}>
      <rect x="0" y="0" width={w} height={h} rx="3" fill="var(--mist)"/>
      {rowsPattern.map((row,ri)=>row.map((filled,ci)=>(
        <rect key={`${ri}-${ci}`}
          x={ci*(cw+gap)+2} y={ri*20+3} width={cw} height="16" rx="1"
          fill={filled ? color : "var(--paper)"} stroke="var(--line)" strokeWidth="0.6"/>
      )))}
      <line x1={0} y1={h/2+1} x2={w} y2={h/2+1} stroke="var(--paper)" strokeWidth="2"/>
    </svg>
  );
}

function Projects(){
  const data=[
    {name:"Vrindavan Yojna", loc:"Telibagh, Lucknow", status:"Booking Open", color:"var(--gold)", swatchColor:"#10532A", photo:"1774697443203-0f54409d1613", pattern:[1,1,0,1,0,1,1,0,1,0], size:"1000–2400 sq ft", price:"₹11.5L onwards", plots:"180 plots"},
    {name:"Krishna Vihar Extension", loc:"Sultanpur Road, Lucknow", status:"Registry in Progress", color:"var(--pine)", swatchColor:"#E8AE2C", photo:"1666004095305-300183c896ed", pattern:[1,0,1,1,0,0,1,1,0,1], size:"1200–3000 sq ft", price:"₹14L onwards", plots:"110 plots"},
    {name:"Ganga Residency", loc:"Amausi, Lucknow", status:"Possession Ready", color:"var(--clay)", swatchColor:"#093B24", photo:"1647579350413-a6ada4e480ed", pattern:[1,1,1,0,1,0,1,0,1,1], size:"1500 sq ft (fixed)", price:"₹18L onwards", plots:"64 plots"},
  ];
  const [openViewer,viewer]=useLightbox();
  const images=data.map(p=>({full:unsplash(p.photo,2000), thumb:unsplash(p.photo,240), alt:`${p.name}, ${p.loc}`, title:`${p.name} — ${p.loc}`, note:"Representative image"}));
  return (
    <section className="jit-section jit-projects" id="projects">
      <div className="jit-wrap">
        <div className="jit-section-head jit-head-split">
          <div data-reveal>
            <div className="kicker">CURRENT SITES</div>
            <h2>Where we're developing right now</h2>
          </div>
          <p data-reveal style={{"--d":".1s"}}>Every site below is under an active layout plan. Site visits are free — bring your questions.</p>
        </div>
        <div className="jit-projects-list">
          {data.map((p,i)=>(
            <article className={`jit-proj-row ${i%2?"is-flip":""}`} key={i}>
              <div className="jit-mask" data-reveal="mask">
                <button type="button" className="jit-frame jit-proj-media" onClick={()=>openViewer(images,i)} aria-label={`View ${p.name} photo full screen`}>
                  <img className="jit-photo" src={unsplash(p.photo,1100)} srcSet={unsplashSet(p.photo)} sizes="(max-width:900px) 100vw, 680px" alt={`${p.name}, ${p.loc}`} loading="lazy" decoding="async" onError={(e)=>{e.currentTarget.style.display="none";}}/>
                  <span className="status" style={{background:p.swatchColor}}>{p.status.toUpperCase()}</span>
                  <span className="jit-proj-note">Representative image</span>
                  <span className="jit-proj-expand"><IconExpand/></span>
                </button>
              </div>
              <div className="jit-proj-body" data-reveal style={{"--d":".15s"}}>
                <div className="jit-proj-idx">{String(i+1).padStart(2,"0")}<span>/ {String(data.length).padStart(2,"0")}</span></div>
                <div className="jit-proj-title"><h3>{p.name}</h3><Swatch pattern={p.pattern} color={p.swatchColor}/></div>
                <div className="loc"><IconPin/>{p.loc}</div>
                <dl className="jit-proj-specs">
                  <div><dt>Plot size</dt><dd>{p.size}</dd></div>
                  <div><dt>Starting</dt><dd>{p.price}</dd></div>
                  <div><dt>Inventory</dt><dd>{p.plots}</dd></div>
                  <div><dt>Status</dt><dd>{p.status}</dd></div>
                </dl>
                <a className="plink" href="#contact" onClick={(e)=>scrollToId(e,'#contact')}>Enquire about this site <span aria-hidden="true">&#8594;</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
      {viewer}
    </section>
  );
}

function Process(){
  const steps=[
    {t:"Site Visit", d:"Walk the actual plot — see boundaries, road access and neighbouring development."},
    {t:"Booking", d:"Reserve your plot with a booking amount; your file opens under your name from day one."},
    {t:"Payment Plan", d:"Choose lump sum or EMI. PLC and any interest is disclosed upfront."},
    {t:"Registry", d:"Once your plan is fully paid, we initiate registry and keep you updated."},
    {t:"Possession", d:"Get physical possession of your plot with all documentation handed over."},
  ];
  return (
    <section className="jit-section jit-process" id="process">
      <div className="jit-wrap">
        <div className="jit-section-head" data-reveal>
          <div className="kicker">HOW IT WORKS</div>
          <h2>From site visit to possession, in five steps</h2>
          <p>The same sequence our team tracks internally for every buyer — nothing skipped, nothing informal.</p>
        </div>
        <div className="jit-steps" data-reveal="line">
          {steps.map((s,i)=>(
            <div className="jit-step" key={i} data-reveal style={{"--d":`${0.15+i*0.12}s`}}>
              <div className="idx">{String(i+1).padStart(2,'0')}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs(){
  const items=[
    {icon:<IconDoc/>, t:"A file for every plot", d:"Booking, payments, cheque clearance and registry status are logged against your plot."},
    {icon:<IconCoins/>, t:"Transparent EMI & charges", d:"Interest, PLC and deductions are disclosed at booking — not discovered later."},
    {icon:<IconShield/>, t:"ISO 9001:2015 certified process", d:"Site creation, plot allotment and payment workflows follow a documented, audited standard."},
    {icon:<IconHeadset/>, t:"A follow-up team, not a hotline", d:"A dedicated coordinator reaches out proactively — registry due, possession due, and beyond."},
    {icon:<IconUsers/>, t:"An partner & promoter network", d:"Verified brokers mapped to specific sites, so you always know who represents us."},
  ];
  return (
    <section className="jit-section jit-why" id="why">
      <div className="jit-wrap jit-why-grid">
        <div>
          <div className="jit-section-head" style={{marginBottom:0}} data-reveal>
            <div className="kicker">WHY BUYERS CHOOSE US</div>
            <h2>Process, kept honest</h2>
            <p>Most complaints against plot developers come down to one thing: no record of what was promised.</p>
          </div>
          <div className="jit-mask" data-reveal="mask">
            <div className="jit-frame jit-slant jit-why-media"><img className="jit-photo" data-parallax="30" src={unsplash("1744782351841-9cc6b86a5add",900)} srcSet={unsplashSet("1744782351841-9cc6b86a5add")} sizes="(max-width:900px) 100vw, 520px" alt="Hand holding the keys to a new home" loading="lazy" decoding="async" onError={(e)=>{e.currentTarget.style.display="none";}}/></div>
          </div>
        </div>
        <div className="jit-why-list">
          {items.map((it,i)=>(
            <div className="jit-why-row" key={i} data-reveal style={{"--d":`${i*0.08}s`}}>
              <div className="ico">{it.icon}</div>
              <div><h4>{it.t}</h4><p>{it.d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partner(){
  const roles=[["Partner / Broker","Bring buyers to our sites, earn on every closed booking."],["Promoter","Represent a site full-time with mapped territory."],["Franchise Partner","Run a Jigyasa Group Of Companies office in your city."]];
  return (
    <section className="jit-section jit-partner" id="partner">
      <div className="jit-wrap jit-partner-grid">
        <div data-reveal>
          <div className="jit-hero-kicker" style={{color:'#E8AE2C'}}>PARTNER WITH US</div>
          <h2>Grow with a developer that pays on record</h2>
          <p>Every partner, promoter and franchise is mapped to specific sites — your payouts are tracked on file.</p>
          <a className="jit-btn jit-btn-gold" href="#contact" onClick={(e)=>scrollToId(e,'#contact')} style={{marginTop:'22px',display:'inline-flex'}}>Apply to Partner</a>
        </div>
        <div>
          {roles.map(([t,d],i)=>(
            <div className="jit-partner-role" key={i} data-reveal style={{"--d":`${0.1+i*0.1}s`}}><b>{t}</b><span style={{maxWidth:'22ch',textAlign:'right',color:'#DCEDE4'}}>{d}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials(){
  const quotes=[
    {q:"I could see my payment and registry status update every time I paid.", who:"Buyer, Vrindavan Yojna"},
    {q:"The site visit matched exactly what was on paper.", who:"Buyer, Krishna Vihar Extension"},
    {q:"Possession came through faster than I expected.", who:"Buyer, Ganga Residency"},
  ];
  const n=quotes.length;
  const [idx,setIdx]=useState(0);
  const [hold,setHold]=useState(()=>prefersReducedMotion());
  const step=useCallback((d)=>setIdx(i=>(i+d+n)%n),[n]);
  useEffect(()=>{ if(hold) return; const t=setTimeout(()=>step(1),6500); return ()=>clearTimeout(t); },[idx,hold,step]);
  const swipe=useSwipe(()=>step(-1),()=>step(1));
  return (
    <section className="jit-section jit-testimonials">
      <div className="jit-wrap">
        <div className="jit-testi-layout">
          <div className="jit-section-head" data-reveal><div className="kicker">FROM OUR BUYERS</div><h2>What settling in looks like</h2></div>
          <div className="jit-testi-stage" data-reveal style={{"--d":".12s"}} onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(prefersReducedMotion())} onFocus={()=>setHold(true)} onBlur={()=>setHold(prefersReducedMotion())} {...swipe} aria-roledescription="carousel" aria-label="Buyer quotes">
            <div className="jit-testi-quote"><IconQuote/></div>
            <div className="jit-testi-track">
              {quotes.map((t,i)=>(
                <figure className={`jit-testi-slide ${i===idx?"is-active":""}`} key={i} aria-hidden={i!==idx}>
                  <blockquote className="quote">&ldquo;{t.q}&rdquo;</blockquote>
                  <figcaption className="who"><b>{t.who}</b></figcaption>
                </figure>
              ))}
            </div>
            <div className="jit-testi-nav">
              <button onClick={()=>step(-1)} aria-label="Previous quote"><IconChevron dir="left"/></button>
              <div className="jit-testi-dots">{quotes.map((_,i)=><button key={i} className={i===idx?"is-active":""} onClick={()=>setIdx(i)} aria-label={`Show quote ${i+1}`}/>)}</div>
              <button onClick={()=>step(1)} aria-label="Next quote"><IconChevron/></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact(){
  const [submitted,setSubmitted]=useState(false);
  return (
    <section className="jit-section jit-contact" id="contact">
      <div className="jit-wrap jit-contact-grid">
        <div>
          <div className="jit-section-head" style={{marginBottom:'22px'}} data-reveal>
            <div className="kicker">GET IN TOUCH</div>
            <h2>Plan a site visit this week</h2>
            <p>Open Monday to Saturday. Walk in, or leave your details for a call back.</p>
          </div>
          <div className="jit-info-row" data-reveal style={{"--d":".08s"}}><div className="ico"><IconPin/></div><div><div className="k">Office Address</div><div className="v">Sector 14/105, Vrindavan Yojan, Telibagh, Lucknow – 226029</div></div></div>
          <div className="jit-info-row" data-reveal style={{"--d":".14s"}}><div className="ico"><IconPhone/></div><div><div className="k">Call Us</div><div className="v"><a href="tel:+919336081002">+91 93360 81002</a></div></div></div>
          <div className="jit-map-frame" data-reveal style={{"--d":".2s"}}>
            <iframe
              title="Jigyasa Group Of Companies office location"
              src="https://maps.google.com/maps?q=Sector%2014%2F105%20Vrindavan%20Yojan%20Telibagh%20Lucknow%20226029&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="jit-form" data-reveal style={{"--d":".1s"}}>
          {submitted ? (
            <div><h3>Request received</h3><p className="hint">A coordinator will call you shortly.</p></div>
          ) : (
            <form onSubmit={(e)=>{e.preventDefault();setSubmitted(true);}}>
              <h3>Request a call back</h3>
              <p className="hint">Takes under a minute — no obligation.</p>
              <div className="jit-field"><label>Full name</label><input type="text" required placeholder="Your name"/></div>
              <div className="jit-field"><label>Phone number</label><input type="tel" required placeholder="10-digit mobile number"/></div>
              <div className="jit-field"><label>Which site are you interested in?</label>
                <select><option>Vrindavan Yojna</option><option>Krishna Vihar Extension</option><option>Ganga Residency</option><option>Not sure yet</option></select>
              </div>
              <button className="jit-btn jit-btn-gold" type="submit">Request Call Back</button>
              <div className="jit-form-note">By submitting, you agree to be contacted regarding this enquiry.</div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="jit-footer">
      <div className="jit-wrap jit-foot-cta">
        <div><div className="kicker-light">SITE VISITS ARE FREE</div><h3>Walk the plot before you decide.</h3></div>
        <div className="jit-foot-cta-actions">
          <a className="jit-btn jit-btn-gold" href="#contact" onClick={(e)=>scrollToId(e,'#contact')}>Book a Site Visit</a>
          <a className="jit-btn jit-btn-ghost-light" href="tel:+919336081002"><IconPhone/>+91 93360 81002</a>
        </div>
      </div>
      <div className="jit-wrap jit-foot-grid">
        <div className="jit-footer-brand"><img className="jit-footer-logo" src="/assets/jigyasa-logo-mark.png" alt="Jigyasa Group logo" loading="lazy"/><div><div className="fname">Jigyasa Group Of Companies</div><p className="desc">ISO 9001:2015 certified plot development, from site layout to registry and possession, based in Lucknow.</p></div></div>
        <div><h5>Company</h5><ul>
          <li><a href="#projects" onClick={(e)=>scrollToId(e,'#projects')}>Current Sites</a></li>
          <li><a href="#process" onClick={(e)=>scrollToId(e,'#process')}>How It Works</a></li>
          <li><a href="#why" onClick={(e)=>scrollToId(e,'#why')}>Why Us</a></li>
        </ul></div>
        <div><h5>Work With Us</h5><ul>
          <li><a href="#partner" onClick={(e)=>scrollToId(e,'#partner')}>Become an Partner</a></li>
          <li><a href="#partner" onClick={(e)=>scrollToId(e,'#partner')}>Franchise Enquiry</a></li>
          <li><a href="#contact" onClick={(e)=>scrollToId(e,'#contact')}>Careers</a></li>
        </ul></div>
        <div><h5>Contact</h5><ul><li>Sector 14/105, Vrindavan Yojan,<br/>Telibagh, Lucknow – 226029</li><li>+91 93360 81002</li></ul></div>
      </div>
      <div className="jit-foot-bottom"><span>© {new Date().getFullYear()} Jigyasa Group Of Companies. All rights reserved.</span><span>Plots shown are illustrative.</span></div>
    </footer>
  );
}

export default function App(){
  useScrollReveal();
  useParallax();
  return (
    <div className="jit-root">
      <style>{styles}</style>
      <Nav/>
      <Hero/>
      <About/>
      <Amenities/>
      <Projects/>
      <Process/>
      <WhyUs/>
      <Partner/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  );
}
