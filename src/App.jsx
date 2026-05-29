import React, { useState, useEffect, useRef, useCallback } from "react";
import * as Tone from "tone";
import {
  Heart,
  Music2,
  Volume2,
  VolumeX,
  Star,
  Sparkles,
  Gift,
  Camera,
  Crown,
  Smile,
  Sun,
  Moon,
  Coffee,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* ============================================================
   A Birthday Surprise for Sanaa  ❤️
   Single-file React experience.
   - Replace the `src` fields in the `PHOTOS` array with your
     own image URLs to fill the Memory Gallery with real photos.
   ============================================================ */

const PALETTE = {
  pink: "#ff5fa2",
  pinkSoft: "#ff97c9",
  purple: "#a855f7",
  violet: "#7c3aed",
  magenta: "#d946ef",
  gold: "#f5d77a",
  goldDeep: "#e8b95a",
};

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Amiri:ital,wght@0,400;0,700;1,400&family=El+Messiri:wght@400;600;700&display=swap');

:root{
  --pink:#ff5fa2; --pink-soft:#ff97c9; --purple:#a855f7; --violet:#7c3aed;
  --magenta:#d946ef; --gold:#f5d77a; --gold-deep:#e8b95a;
  --ink:#07040c; --ink-2:#100619;
}
*{box-sizing:border-box;}
.sb-root{
  --serif:'Amiri', 'Times New Roman', serif;
  --display:'Aref Ruqaa', 'Amiri', serif;
  --script:'Aref Ruqaa', 'Amiri', cursive;
  direction:rtl;
  position:relative; width:100%; min-height:100vh; overflow-x:hidden;
  background:
    radial-gradient(1200px 800px at 18% -10%, rgba(168,85,247,.30), transparent 60%),
    radial-gradient(1000px 700px at 110% 12%, rgba(255,95,162,.26), transparent 55%),
    radial-gradient(900px 900px at 50% 120%, rgba(217,70,239,.22), transparent 60%),
    linear-gradient(160deg, #07040c 0%, #100619 45%, #0a0410 100%);
  color:#fff; font-family:var(--serif);
  -webkit-font-smoothing:antialiased; cursor:auto;
}
.sb-root.fine-pointer, .sb-root.fine-pointer *{cursor:none;}
html{scroll-behavior:smooth;}

/* ---------- custom cursor ---------- */
.cursor-dot,.cursor-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:11000;border-radius:50%;transform:translate(-50%,-50%);}
.cursor-dot{width:8px;height:8px;background:var(--gold);box-shadow:0 0 12px var(--gold),0 0 24px var(--pink);}
.cursor-ring{width:38px;height:38px;border:1.5px solid rgba(255,151,201,.8);box-shadow:0 0 18px rgba(255,95,162,.6);transition:width .2s,height .2s,border-color .2s,background .2s;}
.cursor-ring.tap{width:54px;height:54px;border-color:var(--gold);background:rgba(245,215,122,.08);}

/* ---------- backgrounds: particles ---------- */
.bg-layer{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;}
.bg-layer .clickable{pointer-events:auto;}
.float-heart{position:absolute;bottom:-40px;color:var(--pink-soft);filter:drop-shadow(0 0 8px rgba(255,95,162,.8));animation:floatUp linear infinite;opacity:0;cursor:pointer;}
.float-heart:hover{filter:drop-shadow(0 0 16px var(--gold));color:var(--gold);}
@keyframes floatUp{
  0%{transform:translateY(0) rotate(0deg) scale(var(--s,1));opacity:0;}
  10%{opacity:.9;}
  90%{opacity:.7;}
  100%{transform:translateY(-110vh) rotate(360deg) scale(var(--s,1));opacity:0;}
}
.twinkle{position:absolute;border-radius:50%;background:#fff;animation:twinkle ease-in-out infinite;}
@keyframes twinkle{0%,100%{opacity:.15;transform:scale(.6);}50%{opacity:1;transform:scale(1.2);box-shadow:0 0 8px #fff,0 0 16px var(--gold);}}
.dust{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(245,215,122,.9),transparent 70%);animation:drift linear infinite;}
@keyframes drift{0%{transform:translate(0,0);opacity:0;}15%{opacity:.8;}85%{opacity:.5;}100%{transform:translate(var(--dx,40px),-120vh);opacity:0;}}

/* easter egg popper */
.egg-pop{position:fixed;z-index:9000;pointer-events:none;font-family:var(--script);font-size:26px;color:var(--gold);text-shadow:0 0 14px rgba(255,95,162,.9);animation:eggPop 1.3s ease-out forwards;white-space:nowrap;}
@keyframes eggPop{0%{transform:translate(-50%,0) scale(.4);opacity:0;}20%{opacity:1;}100%{transform:translate(-50%,-90px) scale(1.1);opacity:0;}}

/* ---------- loading ---------- */
.loader{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;
  background:radial-gradient(circle at 50% 40%, #160a22, #07040c 70%);transition:opacity .9s ease, visibility .9s;}
.loader.hide{opacity:0;visibility:hidden;}
.loader .big-heart{position:relative;animation:beat 1.1s ease-in-out infinite;filter:drop-shadow(0 0 22px var(--pink)) drop-shadow(0 0 44px var(--magenta));}
@keyframes beat{0%,100%{transform:scale(1);}25%{transform:scale(1.16);}40%{transform:scale(.98);}}
.loader h2{font-family:var(--script);font-size:clamp(34px,8vw,68px);margin:0;
  background:linear-gradient(90deg,var(--pink-soft),var(--gold),var(--pink-soft));-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 0 30px rgba(255,95,162,.4);}
.loader .bar{width:min(280px,70vw);height:4px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;}
.loader .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pink),var(--gold));box-shadow:0 0 14px var(--pink);}
.loader p{font-family:var(--serif);letter-spacing:.18em;text-transform:uppercase;font-size:13px;color:rgba(255,255,255,.6);margin:0;}
.open-btn{margin-top:6px;font-family:var(--serif);font-weight:500;letter-spacing:.08em;font-size:18px;color:#1a0a14;
  padding:14px 34px;border:none;border-radius:99px;cursor:pointer;
  background:linear-gradient(135deg,var(--gold),var(--pink-soft));
  box-shadow:0 0 26px rgba(255,95,162,.7),0 0 60px rgba(245,215,122,.4);animation:pulseBtn 2.2s ease-in-out infinite;}
@keyframes pulseBtn{0%,100%{transform:scale(1);box-shadow:0 0 26px rgba(255,95,162,.7);}50%{transform:scale(1.05);box-shadow:0 0 40px rgba(255,95,162,.95),0 0 80px rgba(245,215,122,.5);}}

/* ---------- music button ---------- */
.music-btn{position:fixed;top:18px;right:18px;z-index:8000;width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,151,201,.5);
  display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;
  background:rgba(20,8,30,.45);backdrop-filter:blur(10px);box-shadow:0 0 18px rgba(168,85,247,.5);transition:transform .25s,box-shadow .25s;}
.music-btn:hover{transform:scale(1.08);box-shadow:0 0 28px rgba(255,95,162,.8);}
.music-btn.on{animation:spinGlow 6s linear infinite;}
@keyframes spinGlow{0%{box-shadow:0 0 18px rgba(255,95,162,.6);}50%{box-shadow:0 0 30px rgba(245,215,122,.7);}100%{box-shadow:0 0 18px rgba(255,95,162,.6);}}
.music-note{position:absolute;color:var(--pink-soft);animation:noteUp 1.6s ease-out forwards;pointer-events:none;}
@keyframes noteUp{0%{transform:translateY(0);opacity:0;}20%{opacity:1;}100%{transform:translateY(-40px) translateX(14px) rotate(20deg);opacity:0;}}

/* ---------- generic reveal ---------- */
.reveal{opacity:0;transform:translateY(48px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1);}
.reveal.in{opacity:1;transform:none;}

/* ---------- layout ---------- */
.section{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:clamp(70px,12vw,140px) 22px;}
.eyebrow{font-family:var(--serif);letter-spacing:.42em;text-transform:uppercase;font-size:13px;color:var(--gold);margin:0 0 14px;display:flex;align-items:center;gap:10px;}
.title-lg{font-family:var(--display);font-weight:700;font-size:clamp(30px,5.5vw,54px);margin:0;line-height:1.08;}
.grad-text{background:linear-gradient(100deg,var(--pink-soft) 10%,var(--gold) 50%,var(--magenta) 90%);-webkit-background-clip:text;background-clip:text;color:transparent;}

/* ---------- hero ---------- */
.hero{position:relative;z-index:2;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px 20px 60px;}
.hero .crown{filter:drop-shadow(0 0 18px var(--gold));margin-bottom:18px;animation:floaty 4s ease-in-out infinite;}
@keyframes floaty{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
.hero h1{font-family:var(--display);font-weight:900;font-size:clamp(38px,9vw,96px);line-height:1.02;margin:0;letter-spacing:.5px;
  background:linear-gradient(100deg,#fff 0%,var(--pink-soft) 30%,var(--gold) 55%,var(--magenta) 85%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 26px rgba(255,95,162,.55));animation:hueGlow 6s ease-in-out infinite;}
@keyframes hueGlow{0%,100%{filter:drop-shadow(0 0 26px rgba(255,95,162,.55));}50%{filter:drop-shadow(0 0 40px rgba(245,215,122,.6));}}
.hero .name-script{display:block;font-family:var(--script);font-weight:400;font-size:clamp(46px,12vw,128px);margin-top:6px;
  background:linear-gradient(90deg,var(--gold),var(--pink-soft),var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 30px rgba(245,215,122,.5));}
.hero .sub{font-family:var(--serif);font-style:italic;font-size:clamp(18px,3.4vw,28px);color:rgba(255,255,255,.82);margin:18px 0 0;letter-spacing:.04em;}
.typed-line{font-family:var(--serif);font-size:clamp(16px,3vw,22px);color:var(--gold);min-height:1.6em;margin-top:26px;letter-spacing:.05em;}
.typed-line .caret{display:inline-block;width:2px;margin-left:2px;background:var(--gold);animation:caret 1s steps(1) infinite;}
@keyframes caret{50%{opacity:0;}}
.scroll-cue{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;color:rgba(255,255,255,.55);font-family:var(--serif);letter-spacing:.3em;text-transform:uppercase;font-size:11px;animation:cue 2s ease-in-out infinite;}
@keyframes cue{0%,100%{transform:translate(-50%,0);opacity:.5;}50%{transform:translate(-50%,8px);opacity:1;}}

/* countdown */
.countdown{display:flex;gap:clamp(10px,3vw,26px);justify-content:center;margin-top:34px;flex-wrap:wrap;}
.cd-cell{min-width:74px;padding:14px 10px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,151,201,.28);
  backdrop-filter:blur(8px);box-shadow:0 0 22px rgba(168,85,247,.25),inset 0 0 18px rgba(255,95,162,.08);}
.cd-cell b{display:block;font-family:var(--display);font-weight:700;font-size:clamp(26px,6vw,40px);
  background:linear-gradient(180deg,#fff,var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent;}
.cd-cell span{font-family:var(--serif);letter-spacing:.22em;text-transform:uppercase;font-size:10px;color:rgba(255,255,255,.6);}

/* balloons */
.balloon{position:absolute;bottom:-160px;width:46px;height:58px;border-radius:50% 50% 48% 48%;opacity:.9;
  animation:balloonUp linear infinite;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4));z-index:1;}
.balloon::after{content:"";position:absolute;bottom:-44px;left:50%;width:1px;height:44px;background:rgba(255,255,255,.35);}
.balloon::before{content:"";position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid rgba(255,255,255,.5);}
@keyframes balloonUp{0%{transform:translateY(0) translateX(0);}100%{transform:translateY(-120vh) translateX(var(--bx,20px));}}

/* ---------- love letter ---------- */
.letter-card{position:relative;margin-top:30px;padding:clamp(28px,5vw,54px);border-radius:26px;
  background:linear-gradient(160deg, rgba(40,12,46,.55), rgba(18,6,28,.6));
  border:1px solid rgba(245,215,122,.32);backdrop-filter:blur(14px);
  box-shadow:0 0 50px rgba(168,85,247,.3),inset 0 0 40px rgba(255,95,162,.08);}
.letter-card .seal{position:absolute;top:-26px;left:50%;transform:translateX(-50%);width:52px;height:52px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--pink),var(--magenta));box-shadow:0 0 24px rgba(255,95,162,.8);}
.letter-card p{font-family:var(--serif);font-size:clamp(18px,3.2vw,26px);line-height:1.85;color:#fff;margin:0 0 14px;}
.letter-card p.fr{font-style:italic;color:rgba(255,255,255,.92);}
.letter-card p.dr{color:var(--gold);direction:auto;}
.letter-card .sign{font-family:var(--script);font-size:clamp(30px,6vw,46px);color:var(--pink-soft);text-align:left;margin-top:10px;filter:drop-shadow(0 0 14px rgba(255,95,162,.6));}

/* ---------- gallery ---------- */
.gallery-wrap{margin-top:34px;}
.gallery-track{display:flex;gap:24px;overflow-x:auto;padding:30px 6px 40px;scroll-snap-type:x mandatory;scrollbar-width:none;}
.gallery-track::-webkit-scrollbar{display:none;}
.polaroid{scroll-snap-align:center;flex:0 0 auto;width:clamp(220px,72vw,290px);background:#fbf6ee;padding:14px 14px 0;border-radius:8px;
  transform:rotate(var(--rot,-3deg));transition:transform .4s,box-shadow .4s;box-shadow:0 14px 30px rgba(0,0,0,.5);cursor:pointer;}
.polaroid:hover{transform:rotate(0deg) translateY(-12px) scale(1.04);box-shadow:0 0 40px rgba(255,95,162,.7),0 22px 40px rgba(0,0,0,.55);}
.polaroid .pic{width:100%;aspect-ratio:1/1;border-radius:4px;overflow:hidden;display:flex;align-items:center;justify-content:center;position:relative;}
.polaroid .pic img{width:100%;height:100%;object-fit:cover;}
.polaroid .ph{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;}
.polaroid .cap{font-family:var(--script);font-size:26px;color:#3a2230;text-align:center;padding:14px 4px 18px;}
.gallery-nav{display:flex;gap:14px;justify-content:center;margin-top:6px;}
.gnav-btn{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,151,201,.45);background:rgba(20,8,30,.5);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);transition:.25s;}
.gnav-btn:hover{box-shadow:0 0 22px rgba(255,95,162,.8);transform:scale(1.08);}

/* ---------- reasons cards ---------- */
.reason-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:22px;margin-top:34px;}
.reason-card{position:relative;padding:30px 24px;border-radius:22px;overflow:hidden;
  background:linear-gradient(160deg,rgba(255,95,162,.10),rgba(124,58,237,.10));
  border:1px solid rgba(255,151,201,.25);backdrop-filter:blur(10px);transition:transform .4s,box-shadow .4s,border-color .4s;}
.reason-card:hover{transform:translateY(-10px);border-color:rgba(245,215,122,.6);box-shadow:0 0 40px rgba(255,95,162,.45);}
.reason-card .ic{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;
  background:linear-gradient(135deg,var(--pink),var(--violet));box-shadow:0 0 22px rgba(255,95,162,.7);}
.reason-card h3{font-family:var(--display);font-weight:700;font-size:22px;margin:0 0 8px;color:#fff;}
.reason-card p{font-family:var(--serif);font-size:17px;line-height:1.6;color:rgba(255,255,255,.78);margin:0;}
.reason-card .glow{position:absolute;inset:auto -30% -60% -30%;height:120px;background:radial-gradient(circle,rgba(245,215,122,.5),transparent 70%);opacity:0;transition:opacity .4s;}
.reason-card:hover .glow{opacity:1;}

/* ---------- timeline ---------- */
.timeline{position:relative;margin-top:40px;padding-right:8px;}
.timeline::before{content:"";position:absolute;right:24px;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--pink),var(--gold),var(--magenta));box-shadow:0 0 14px rgba(255,95,162,.7);}
.tl-item{position:relative;padding:0 64px 38px 0;}
.tl-dot{position:absolute;right:14px;top:4px;width:22px;height:22px;border-radius:50%;
  background:radial-gradient(circle,var(--gold),var(--pink));box-shadow:0 0 18px var(--pink),0 0 36px rgba(245,215,122,.6);animation:dotPulse 2.4s ease-in-out infinite;}
@keyframes dotPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.25);}}
.tl-card{padding:18px 22px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,151,201,.25);backdrop-filter:blur(8px);transition:.35s;}
.tl-card:hover{box-shadow:0 0 30px rgba(168,85,247,.5);transform:translateX(-6px);}
.tl-date{font-family:var(--serif);letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:var(--gold);}
.tl-card h3{font-family:var(--display);font-weight:700;font-size:21px;margin:6px 0 6px;color:#fff;}
.tl-card p{font-family:var(--serif);font-size:16px;line-height:1.6;color:rgba(255,255,255,.76);margin:0;}

/* ---------- final ---------- */
.final{position:relative;z-index:2;text-align:center;padding:clamp(80px,14vw,150px) 22px;}
.final .princess-btn{margin-top:20px;font-family:var(--serif);font-weight:500;font-size:clamp(18px,3.4vw,24px);letter-spacing:.06em;color:#1a0a14;
  padding:20px 42px;border:none;border-radius:99px;cursor:pointer;position:relative;
  background:linear-gradient(135deg,var(--gold),var(--pink-soft),var(--magenta));
  box-shadow:0 0 30px rgba(255,95,162,.8),0 0 70px rgba(245,215,122,.45);animation:pulseBtn 2.4s ease-in-out infinite;transition:transform .2s;}
.final .princess-btn:hover{transform:scale(1.06);}
.final .princess-btn:active{transform:scale(.97);}

/* finale overlay */
.finale{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:24px;
  background:radial-gradient(circle at 50% 50%, rgba(20,6,30,.62), rgba(7,4,12,.92));opacity:0;visibility:hidden;transition:opacity .8s,visibility .8s;}
.finale.show{opacity:1;visibility:visible;}
.finale canvas{position:absolute;inset:0;width:100%;height:100%;}
.finale .msg{position:relative;z-index:2;max-width:640px;animation:msgIn 1.2s .3s cubic-bezier(.2,.7,.2,1) both;}
@keyframes msgIn{0%{opacity:0;transform:scale(.8) translateY(30px);}100%{opacity:1;transform:none;}}
.finale .msg .crown{filter:drop-shadow(0 0 22px var(--gold));margin-bottom:14px;}
.finale .msg h2{font-family:var(--script);font-size:clamp(40px,10vw,84px);margin:0 0 14px;
  background:linear-gradient(90deg,var(--gold),var(--pink-soft),var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 26px rgba(255,95,162,.6));}
.finale .msg p{font-family:var(--display);font-weight:500;font-style:italic;font-size:clamp(18px,4vw,28px);line-height:1.5;color:#fff;margin:0;}
.finale .close{margin-top:30px;font-family:var(--serif);letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:rgba(255,255,255,.7);
  background:none;border:1px solid rgba(255,151,201,.4);padding:12px 24px;border-radius:99px;cursor:pointer;transition:.25s;}
.finale .close:hover{box-shadow:0 0 20px rgba(255,95,162,.7);color:#fff;}

/* footer */
.footer{position:relative;z-index:2;text-align:center;padding:40px 20px 60px;font-family:var(--serif);color:rgba(255,255,255,.5);letter-spacing:.06em;font-size:15px;}
.footer .hb{color:var(--pink-soft);}

@media (max-width:640px){
  .cd-cell{min-width:58px;}
  .timeline::before{right:18px;}
  .tl-dot{right:8px;}
  .tl-item{padding-right:50px;padding-left:0;}
}
.eyebrow,.typed-line,.cd-cell span,.cd-cell b,.hero .sub,.tl-date,.scroll-cue,.footer,.loader p,.open-btn,.final .princess-btn,.finale .close,.title-lg,h1,h2,h3{letter-spacing:normal;}
@media (prefers-reduced-motion: reduce){
  *{animation-duration:.001ms!important;animation-iteration-count:1!important;}
}
`;

/* ---------------- DATA (edit me!) ---------------- */
// المسار الأساسي — كيتعامل مع GitHub Pages أوتوماتيكياً حسب base فـ vite.config.js
const BASE = import.meta.env.BASE_URL;

const PHOTOS = [
  { src: BASE + "photos/1.jpg", cap: "أول صورة لينا", grad: "linear-gradient(135deg,#ff5fa2,#7c3aed)", emoji: "📸" },
  // { src: BASE + "photos/2.jpg", cap: "ديك الليلة", grad: "linear-gradient(135deg,#d946ef,#f5d77a)", emoji: "🌃" },
  // { src: BASE + "photos/3.jpg", cap: "صباحات هادئة", grad: "linear-gradient(135deg,#a855f7,#ff5fa2)", emoji: "☕" },
  // { src: BASE + "photos/4.jpg", cap: "حنا بجوج", grad: "linear-gradient(135deg,#f5d77a,#d946ef)", emoji: "💞" },
  // { src: BASE + "photos/5.jpg", cap: "أحلى ابتسامة", grad: "linear-gradient(135deg,#7c3aed,#ff97c9)", emoji: "😊" },
];

const REASONS = [
  { icon: Smile, t: "ابتسامتك", d: "كتنوّر كل بلاصة، وكتمسح أي نهار صعيب فثانية وحدة." },
  { icon: Heart, t: "قلبك", d: "حنين وصافي…   ." },
  { icon: Sparkles, t: "جمالك", d: "من برّا ومن داخل… نتي أجمل روح عرفت فحياتي." },
  { icon: Star, t: "نتي بحالك", d: "كنبغي فيك ألف حاجة، ولكن أكثر وحدة هي بلي نتي ديالي." },
];

const TIMELINE = [
  { date: "فـ Devosoft", t: "أول مرة شفتك", d: "كنا فالستاج، وما كنتش عارف بلي ديك البلاصة غادي تبدّل حياتي كاملة." },
  { date: "حديقة الحسن الثاني", t: "أول مرة تلاقينا", d: "تمّ، بين الخضرة والورد، بدات قصتنا بصّح… ومنّ ديك اللحظة عرفت." },
  { date: "أول «كنبغيك»", t: "قلبي كان متأكّد", d: "كلمة صغيرة، ولكن كانت كتسوى الدنيا كاملة." },
  { date: "وكل نهار من بعد", t: "وما زلت كنطيح فيك", d: "كل صباح كنبغيك أكثر من اللي قبلو." },
  { date: "اليوم", t: "عيد ميلادك ❤️", d: "كنحتافل بأحلى سبب كيخلّي حياتي بحال الحلم." },
];

/* ======================================================================
   موسيقى الخلفية:  حطّ هنا رابط الـ MP3 ديالك (مثلاً أغنية ديال شيرين).
   مثال:  const AUDIO_SRC = "https://your-host.com/sherine.mp3";
   - تقدر تستعمل رابط مباشر للملف (.mp3) من شي استضافة عندك الحق فيها.
   - إلا خلّيتيه خاوي "" → كترجع الموسيقى الهادئة الأصلية (Tone.js).
   ملاحظة: حقوق الأغاني محمية، خاصك تستعمل ملف عندك الحق باش تستعملو.
   ====================================================================== */
const AUDIO_SRC = BASE + "music/song.mp3"; // ملف محلي فـ public/music/  ·  لرابط خارجي بدّلو لـ "https://..."

const TYPED = [
  "نتي أجمل قصة فحياتي…",
  "كنبغيك بزاف يا حياتي ❤️",
  "كل لحظة معاك سحر ما كيسالاش.",
  "اليوم… الدنيا كاملة ملك ليك.",
];

const EGG_MESSAGES = [
  "كنبغيك ❤️", "نحبّك 💕", "حبيبتي 💖", "إلى الأبد ✨",
  "أميرتي 👑", "نتي وأنا 💞", "أحلى وحدة 🌹", "فرحتي 🌙",
];

/* ---------------- HOOKS / UTILS ---------------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function useCountdown() {
  const calc = () => {
    const now = new Date();
    const mid = new Date(now);
    mid.setHours(24, 0, 0, 0);
    let diff = Math.max(0, mid - now);
    const h = Math.floor(diff / 3.6e6);
    const m = Math.floor((diff % 3.6e6) / 6e4);
    const s = Math.floor((diff % 6e4) / 1000);
    return { h, m, s };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* ---------------- BACKGROUND ---------------- */
function Background({ onEgg }) {
  const [hearts] = useState(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 24,
      dur: 9 + Math.random() * 10,
      delay: Math.random() * 12,
      s: 0.6 + Math.random() * 0.9,
    }))
  );
  const [stars] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 1 + Math.random() * 2.5,
      dur: 2 + Math.random() * 4,
      delay: Math.random() * 5,
    }))
  );
  const [dust] = useState(() =>
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 3 + Math.random() * 5,
      dur: 14 + Math.random() * 14,
      delay: Math.random() * 10,
      dx: (Math.random() - 0.5) * 120,
    }))
  );
  return (
    <div className="bg-layer">
      {stars.map((s) => (
        <span key={"s" + s.id} className="twinkle" style={{ left: s.left + "%", top: s.top + "%", width: s.size, height: s.size, animationDuration: s.dur + "s", animationDelay: s.delay + "s" }} />
      ))}
      {dust.map((d) => (
        <span key={"d" + d.id} className="dust" style={{ left: d.left + "%", width: d.size, height: d.size, animationDuration: d.dur + "s", animationDelay: d.delay + "s", "--dx": d.dx + "px" }} />
      ))}
      {hearts.map((h) => (
        <span
          key={"h" + h.id}
          className="float-heart clickable"
          style={{ left: h.left + "%", animationDuration: h.dur + "s", animationDelay: h.delay + "s", "--s": h.s }}
          onClick={(e) => { e.stopPropagation(); onEgg(e.clientX, e.clientY); }}
        >
          <Heart size={h.size} fill="currentColor" />
        </span>
      ))}
    </div>
  );
}

/* ---------------- BALLOONS + CONFETTI (hero) ---------------- */
function Balloons() {
  const colors = [PALETTE.pink, PALETTE.purple, PALETTE.gold, PALETTE.magenta, PALETTE.pinkSoft];
  const [items] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 6 + Math.random() * 88,
      dur: 13 + Math.random() * 10,
      delay: Math.random() * 14,
      c: colors[i % colors.length],
      bx: (Math.random() - 0.5) * 80,
    }))
  );
  return (
    <>
      {items.map((b) => (
        <span key={b.id} className="balloon" style={{ left: b.left + "%", background: `radial-gradient(circle at 35% 30%, #ffffffaa, ${b.c})`, animationDuration: b.dur + "s", animationDelay: b.delay + "s", "--bx": b.bx + "px" }} />
      ))}
    </>
  );
}

function HeroConfetti({ active }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return;
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    let raf;
    const resize = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const cols = ["#ff5fa2", "#a855f7", "#f5d77a", "#d946ef", "#ff97c9", "#ffffff"];
    let parts = Array.from({ length: 70 }, () => ({
      x: Math.random() * cv.width,
      y: -20 - Math.random() * cv.height,
      r: 3 + Math.random() * 5,
      c: cols[(Math.random() * cols.length) | 0],
      sp: 1 + Math.random() * 2.2,
      sway: Math.random() * 2 * Math.PI,
      sw: 0.5 + Math.random(),
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
    }));
    const loop = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach((p) => {
        p.y += p.sp;
        p.sway += 0.03;
        p.x += Math.sin(p.sway) * p.sw;
        p.rot += p.vr;
        if (p.y > cv.height + 20) { p.y = -20; p.x = Math.random() * cv.width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        ctx.restore();
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [active]);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }} />;
}

/* ---------------- TYPEWRITER ---------------- */
function Typewriter({ lines }) {
  const [li, setLi] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = lines[li];
    let to;
    if (!del && txt.length < full.length) {
      to = setTimeout(() => setTxt(full.slice(0, txt.length + 1)), 65);
    } else if (!del && txt.length === full.length) {
      to = setTimeout(() => setDel(true), 1900);
    } else if (del && txt.length > 0) {
      to = setTimeout(() => setTxt(full.slice(0, txt.length - 1)), 32);
    } else {
      setDel(false);
      setLi((li + 1) % lines.length);
    }
    return () => clearTimeout(to);
  }, [txt, del, li, lines]);
  return (
    <div className="typed-line">
      {txt}
      <span className="caret">&nbsp;</span>
    </div>
  );
}

/* ---------------- CUSTOM CURSOR ---------------- */
function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    let rx = 0, ry = 0, x = 0, y = 0;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    };
    const down = () => ring.current && ring.current.classList.add("tap");
    const up = () => ring.current && ring.current.classList.remove("tap");
    let raf;
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

/* ---------------- FIREWORKS (finale) ---------------- */
function Fireworks({ active }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return;
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const resize = () => { cv.width = window.innerWidth; cv.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const cols = ["#ff5fa2", "#f5d77a", "#a855f7", "#d946ef", "#ff97c9", "#ffffff"];
    let parts = [];
    let raf;
    const heartPt = (t, s) => ({
      x: 16 * Math.pow(Math.sin(t), 3) * s,
      y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s,
    });
    const burst = (x, y, heart) => {
      const c = cols[(Math.random() * cols.length) | 0];
      const n = heart ? 46 : 60;
      for (let i = 0; i < n; i++) {
        let vx, vy;
        if (heart) {
          const t = (i / n) * Math.PI * 2;
          const p = heartPt(t, 0.55 + Math.random() * 0.2);
          vx = p.x * (0.5 + Math.random() * 0.2);
          vy = p.y * (0.5 + Math.random() * 0.2);
        } else {
          const a = Math.random() * Math.PI * 2;
          const sp = 1 + Math.random() * 5;
          vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
        }
        parts.push({ x, y, vx, vy, c, life: 1, decay: 0.012 + Math.random() * 0.012, sz: 2 + Math.random() * 2 });
      }
    };
    let tick = 0;
    const loop = () => {
      ctx.fillStyle = "rgba(7,4,12,0.22)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      tick++;
      if (tick % 22 === 0) {
        const heart = Math.random() < 0.4;
        burst(cv.width * (0.15 + Math.random() * 0.7), cv.height * (0.18 + Math.random() * 0.45), heart);
      }
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.vx *= 0.99; p.life -= p.decay;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.c;
        ctx.shadowBlur = 12; ctx.shadowColor = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      parts = parts.filter((p) => p.life > 0);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [active]);
  return <canvas ref={ref} />;
}

/* ---------------- AUDIO (MP3 track or Tone.js ambient fallback) ---------------- */
function useAmbientMusic() {
  const built = useRef(false);
  const refs = useRef({});
  const audioRef = useRef(null);
  const useFile = !!AUDIO_SRC;
  const [on, setOn] = useState(false);

  // إنشاء عنصر الصوت ديال الـ MP3 إلا كان عندنا رابط
  useEffect(() => {
    if (!useFile) return;
    const a = new Audio(AUDIO_SRC);
    a.loop = true;
    a.volume = 0.5;
    a.preload = "auto";
    audioRef.current = a;
    return () => { a.pause(); audioRef.current = null; };
  }, [useFile]);

  const build = useCallback(() => {
    if (built.current) return;
    built.current = true;
    const reverb = new Tone.Reverb({ decay: 9, wet: 0.55 }).toDestination();
    const pad = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: { attack: 1.6, decay: 0.4, sustain: 0.7, release: 5 },
    }).connect(reverb);
    pad.volume.value = -20;
    const bell = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 1.4, sustain: 0, release: 1.6 },
    }).connect(reverb);
    bell.volume.value = -24;

    const chords = [
      ["C4", "E4", "G4", "B4"],
      ["A3", "C4", "E4", "G4"],
      ["F3", "A3", "C4", "E4"],
      ["G3", "B3", "D4", "F4"],
    ];
    const melody = ["E5", "G5", "C6", "B5", "A5", "G5", "E5", "D5"];
    let ci = 0, mi = 0;
    const chordLoop = new Tone.Loop((time) => {
      pad.triggerAttackRelease(chords[ci % chords.length], "2n", time);
      ci++;
    }, "2n");
    const melLoop = new Tone.Loop((time) => {
      if (Math.random() < 0.7) {
        bell.triggerAttackRelease(melody[mi % melody.length], "8n", time);
        mi++;
      }
    }, "4n");
    Tone.Transport.bpm.value = 60;
    chordLoop.start(0);
    melLoop.start("2n");
    refs.current = { reverb, pad, bell, chordLoop, melLoop };
  }, []);

  const toggle = useCallback(async () => {
    if (useFile) {
      const a = audioRef.current;
      if (!a) return;
      if (a.paused) { try { await a.play(); setOn(true); } catch (e) {} }
      else { a.pause(); setOn(false); }
      return;
    }
    await Tone.start();
    build();
    if (!on) { Tone.Transport.start(); setOn(true); }
    else { Tone.Transport.pause(); setOn(false); }
  }, [on, build, useFile]);

  const start = useCallback(async () => {
    if (useFile) {
      const a = audioRef.current;
      if (a) { try { await a.play(); setOn(true); } catch (e) {} }
      return;
    }
    await Tone.start();
    build();
    Tone.Transport.start();
    setOn(true);
  }, [build, useFile]);

  return { on, toggle, start };
}

/* ---------------- MUSIC BUTTON ---------------- */
function MusicButton({ on, toggle }) {
  const [notes, setNotes] = useState([]);
  const handle = () => {
    toggle();
    const id = Date.now();
    setNotes((n) => [...n, id]);
    setTimeout(() => setNotes((n) => n.filter((x) => x !== id)), 1600);
  };
  return (
    <button className={"music-btn" + (on ? " on" : "")} onClick={handle} aria-label="Toggle music">
      {on ? <Volume2 size={22} /> : <VolumeX size={22} />}
      {notes.map((id) => (
        <Music2 key={id} size={16} className="music-note" />
      ))}
    </button>
  );
}

/* ---------------- LOADER ---------------- */
function Loader({ onOpen }) {
  const [p, setP] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setP((v) => {
        const nv = Math.min(100, v + Math.random() * 16);
        if (nv >= 100) { clearInterval(id); setTimeout(() => setReady(true), 250); }
        return nv;
      });
    }, 180);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="loader">
      <div className="big-heart"><Heart size={70} fill={PALETTE.pink} color={PALETTE.pink} /></div>
      <h2>مفاجأة صغيرة…</h2>
      {!ready ? (
        <>
          <div className="bar"><i style={{ width: p + "%" }} /></div>
          <p>كنوجّد ليك شي حاجة خاصة</p>
        </>
      ) : (
        <button className="open-btn" onClick={onOpen}>افتحي مفاجأتك ❤️</button>
      )}
    </div>
  );
}

/* ---------------- POLAROID (with graceful image fallback) ---------------- */
function Polaroid({ p, i }) {
  const [err, setErr] = useState(false);
  const showImg = p.src && !err;
  return (
    <figure className="polaroid" style={{ "--rot": (i % 2 ? 3 : -3) + "deg" }}>
      <div className="pic" style={{ background: p.grad }}>
        {showImg ? (
          <img src={p.src} alt={p.cap} onError={() => setErr(true)} />
        ) : (
          <div className="ph">
            <span style={{ fontSize: 46 }}>{p.emoji}</span>
            <span style={{ fontFamily: "var(--serif)", fontSize: 12, letterSpacing: ".15em", opacity: 0.85, textTransform: "uppercase" }}>زيدي الصورة</span>
          </div>
        )}
      </div>
      <figcaption className="cap">{p.cap}</figcaption>
    </figure>
  );
}

/* ---------------- APP ---------------- */
export default function App() {
  const [opened, setOpened] = useState(false);
  const [finale, setFinale] = useState(false);
  const [eggs, setEggs] = useState([]);
  const [eggCount, setEggCount] = useState(0);
  const [secret, setSecret] = useState(false);
  const galleryRef = useRef(null);
  const music = useAmbientMusic();
  useReveal();
  const cd = useCountdown();

  const fine = typeof window !== "undefined" && window.matchMedia("(pointer:fine)").matches;

  const handleEgg = (x, y) => {
    const id = Date.now() + Math.random();
    const msg = EGG_MESSAGES[(Math.random() * EGG_MESSAGES.length) | 0];
    setEggs((e) => [...e, { id, x, y, msg }]);
    setTimeout(() => setEggs((e) => e.filter((it) => it.id !== id)), 1300);
    setEggCount((c) => {
      const nc = c + 1;
      if (nc === 7) setSecret(true);
      return nc;
    });
  };

  const openSurprise = async () => {
    setOpened(true);
    try { await music.start(); } catch (e) { /* user can use the music button */ }
  };

  const scrollGallery = (dir) => {
    const el = galleryRef.current;
    if (el) el.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  const fireFinale = () => {
    setFinale(true);
    handleEgg(window.innerWidth / 2, window.innerHeight / 2);
  };

  return (
    <div className={"sb-root" + (fine ? " fine-pointer" : "")} dir="rtl" lang="ar">
      <style>{STYLES}</style>
      {fine && <CustomCursor />}
      {!opened && <Loader onOpen={openSurprise} />}

      <Background onEgg={handleEgg} />
      <MusicButton on={music.on} toggle={music.toggle} />

      {/* easter-egg poppers */}
      {eggs.map((e) => (
        <span key={e.id} className="egg-pop" style={{ left: e.x, top: e.y }}>{e.msg}</span>
      ))}

      {/* secret reveal */}
      {secret && (
        <div
          onClick={() => setSecret(false)}
          style={{ position: "fixed", inset: 0, zIndex: 9200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(7,4,12,.7)", backdropFilter: "blur(6px)", cursor: "pointer", padding: 24 }}
        >
          <div style={{ textAlign: "center", maxWidth: 420 }}>
            <Sparkles size={40} color={PALETTE.gold} style={{ filter: "drop-shadow(0 0 16px " + PALETTE.gold + ")" }} />
            <p style={{ fontFamily: "var(--script)", fontSize: 40, color: PALETTE.pinkSoft, margin: "10px 0", filter: "drop-shadow(0 0 14px rgba(255,95,162,.6))" }}>لقيتي السرّ ديالي 🤍</p>
            <p style={{ fontFamily: "var(--display)", fontStyle: "italic", fontSize: 20, color: "#fff" }}>
              مهما دوستي على القلوب، حتى وحدة فيهم ما غادي تخفق بحال ما كيخفق قلبي عليك.
            </p>
            <p style={{ fontFamily: "var(--serif)", letterSpacing: ".2em", textTransform: "uppercase", fontSize: 11, color: "rgba(255,255,255,.5)", marginTop: 20 }}>دوسي باش تسدّي</p>
          </div>
        </div>
      )}

      {/* ============ HERO ============ */}
      <header className="hero">
        <HeroConfetti active={opened} />
        <Balloons />
        <Crown className="crown" size={46} color={PALETTE.gold} />
        <h1>
          عيد ميلاد سعيد
          <span className="name-script">سناء ❤️</span>
        </h1>
        <p className="sub">« الليلة كلها ليك يا حُبّي. »</p>
        <Typewriter lines={TYPED} />
        <div className="countdown">
          {[["ساعات", cd.h], ["دقائق", cd.m], ["ثواني", cd.s]].map(([l, v]) => (
            <div className="cd-cell" key={l}>
              <b>{String(v).padStart(2, "0")}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "var(--serif)", fontSize: 14, letterSpacing: ".12em", color: "rgba(255,255,255,.55)", marginTop: 14 }}>
          العدّ التنازلي لمنتصف ليلتك الخاصة 🕛
        </p>
        <div className="scroll-cue"><span>تابعي</span><Heart size={14} fill={PALETTE.pinkSoft} color={PALETTE.pinkSoft} /></div>
      </header>

      {/* ============ LOVE LETTER ============ */}
      <section className="section">
        <div className="reveal">
          <p className="eyebrow"><Quote size={16} /> رسالة من قلبي</p>
          <h2 className="title-lg grad-text">رسالتي ليك</h2>
        </div>
        <div className="letter-card reveal">
          <div className="seal"><Heart size={24} fill="#fff" color="#fff" /></div>
          <p className="fr">« من نهار دخلتي لحياتي، كلشي ولّى أزين. »</p>
          <p className="dr">كنبغيك بزاف، وكنتمنى نعيش معاك أجمل الأيام. 💫</p>
          <p>« نتي فرحتي، وابتسامتي، وأحلى حاجة فحياتي. » ❤️</p>
          <p className="sign">— ديالك إلى الأبد</p>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="section">
        <div className="reveal">
          <p className="eyebrow"><Camera size={16} /> لحظات عمري ما ننساها</p>
          <h2 className="title-lg grad-text">ألبوم ذكرياتنا</h2>
        </div>
        <div className="gallery-wrap reveal">
          <div className="gallery-track" ref={galleryRef}>
            {PHOTOS.map((p, i) => (
              <Polaroid key={i} p={p} i={i} />
            ))}
          </div>
          {/* <div className="gallery-nav">
            <button className="gnav-btn" onClick={() => scrollGallery(-1)} aria-label="Previous"><ChevronLeft size={22} /></button>
            <button className="gnav-btn" onClick={() => scrollGallery(1)} aria-label="Next"><ChevronRight size={22} /></button>
          </div> */}
        </div>
      </section>

      {/* ============ REASONS ============ */}
      <section className="section">
        <div className="reveal">
          <p className="eyebrow"><Heart size={16} /> شوية من الأسباب اللي ما كيتسالاوش</p>
          <h2 className="title-lg grad-text">علاش كنبغيك</h2>
        </div>
        <div className="reason-grid">
          {REASONS.map((r, i) => {
            const Ic = r.icon;
            return (
              <article className="reason-card reveal" key={i} style={{ transitionDelay: (i * 0.08) + "s" }}>
                <span className="glow" />
                <div className="ic"><Ic size={26} color="#fff" /></div>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="section">
        <div className="reveal">
          <p className="eyebrow"><Star size={16} /> قصتنا حنا</p>
          <h2 className="title-lg grad-text">خط حكايتنا</h2>
        </div>
        <div className="timeline">
          {TIMELINE.map((t, i) => (
            <div className="tl-item reveal" key={i} style={{ transitionDelay: (i * 0.06) + "s" }}>
              <span className="tl-dot" />
              <div className="tl-card">
                <span className="tl-date">{t.date}</span>
                <h3>{t.t}</h3>
                <p>{t.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FINAL SURPRISE ============ */}
      <section className="final">
        <div className="reveal">
          <Gift size={44} color={PALETTE.gold} style={{ filter: "drop-shadow(0 0 18px " + PALETTE.gold + ")", marginBottom: 10 }} />
          <h2 className="title-lg grad-text">آخر مفاجأة…</h2>
          <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(17px,3.4vw,22px)", color: "rgba(255,255,255,.8)", maxWidth: 520, margin: "12px auto 0" }}>
            خبّيت أهم حاجة للأخير. واجدة يا أميرتي؟
          </p>
          <button className="princess-btn" onClick={fireFinale}>دوسي هنا يا أميرتي ❤️</button>
        </div>
      </section>

      <footer className="footer">
        مصنوع بكل ❤️ ديالي لـ <strong>سناء</strong> · 
      </footer>

      {/* ============ FINALE OVERLAY ============ */}
      <div className={"finale" + (finale ? " show" : "")}>
        <Fireworks active={finale} />
        <div className="msg">
          <Crown className="crown" size={48} color={PALETTE.gold} />
          <h2>سناء</h2>
          <p>نتي أحسن حاجة وقعات ليا فحياتي. ❤️<br />عيد ميلاد سعيد يا حُبّي — اليوم ودائماً.</p>
          <button className="close" onClick={() => setFinale(false)}>رجعي للسحر</button>
        </div>
      </div>
    </div>
  );
}
