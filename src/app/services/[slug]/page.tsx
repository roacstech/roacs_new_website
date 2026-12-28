import React from "react";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { servicesData } from "@/data/services";
import { getServiceFaqs } from "@/data/serviceFaqs";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateServiceSchema,
} from "@/lib/metadata";
import type { Locale } from "@/lib/i18n";
import {
  SERVICE_DETAIL_COMMON,
  SERVICE_DETAIL_OVERRIDES,
} from "@/lib/translations/serviceDetailPages";

const VALID_LOCALES: Locale[] = ["en", "fr", "es", "ar"];
import {
  ScrollProgress,
  Reveal,
  CountUp,
  Spotlight,
  Parallax,
  SectionTabs,
  Tilt,
  Magnetic,
  ProcessExplorer,
  Faq,
  SlideInText,
  ServiceHeroScrollCurtain,
  AlternatingLetterHeading,
  WhyChooseCurtainShowcase,
  type Stage,
} from "./ServiceMotion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCheck2,
  ShieldCheck,
  Zap,
  Code2,
  Mail,
} from "lucide-react";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};
  return constructMetadata({
    title: service.seoTitle || service.title,
    description: service.metaDescription || service.shortDescription,
    path: `/services/${service.slug}`,
    ...(service.slug === "custom-software-development"
      ? {
          languages: {
            en: "/services/custom-software-development",
            es: "/es/custom-software-development",
            "fr-CA": "/fr-ca/custom-software-development",
            "x-default": "/services/custom-software-development",
          },
        }
      : {}),
  });
}

const stages: Stage[] = [
  {
    title: "Plan", sub: "Define and scope", icon: "rocket",
    desc: "We turn your idea into a clear, agreed scope before a line of code is written.",
    does: ["Stakeholder workshops and requirements capture", "Architecture options and risk review", "Milestones, team and budget agreed"],
    output: "A signed-off scope, roadmap and delivery plan",
  },
  {
    title: "Build", sub: "Develop and integrate", icon: "code",
    desc: "Senior engineers deliver in short, reviewed increments you can see and steer.",
    does: ["Clean architecture and peer-reviewed code", "CI/CD pipelines from the first commit", "Regular demos against the roadmap"],
    output: "Working software in your repository, every sprint",
  },
  {
    title: "Test", sub: "Validate and verify", icon: "test",
    desc: "Quality is checked continuously, then confirmed with you before release.",
    does: ["Automated unit, integration and load tests", "Security scans and dependency audits", "User acceptance testing with your team"],
    output: "Test reports and a release-ready build",
  },
  {
    title: "Deploy", sub: "Launch and monitor", icon: "deploy",
    desc: "We release safely, watch performance closely and keep the platform healthy.",
    does: ["Staged, reversible production rollout", "Monitoring, alerting and logging", "Infrastructure tuned to scale with demand"],
    output: "A live system, runbooks and a handover",
  },
];

const pillars = [
  { icon: ShieldCheck, title: "Enterprise security and compliance", text: "Secure-by-design practices, reviewed code and audited pipelines for regulated environments." },
  { icon: Zap, title: "Built to scale", text: "High-throughput architectures that stay fast and reliable as your users and data grow." },
  { icon: Code2, title: "Full code ownership", text: "Everything we build is yours: repositories, documentation and infrastructure, handed over complete." },
];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "capabilities", label: "Capabilities" },
  { id: "deliverables", label: "Deliverables" },
  { id: "process", label: "How we deliver" },
  { id: "faq", label: "FAQ" },
];

const css = `
.sd{background:#FFFFFF;--bg:#F6F5F1;--surface:#FFFFFF;--ink:#0F1B2D;--ink-2:#46536A;--ink-3:#7A8599;--line:#E3E0D6;--brand:#A81010;--brand-soft:rgba(168, 16, 16,.08);--ease:cubic-bezier(.2,.7,.2,1);
  position:relative;background:var(--bg);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip}
.sd *{box-sizing:border-box}
.sd a{color:inherit;text-decoration:none}
.sd :focus-visible{outline:2px solid var(--brand);outline-offset:3px;border-radius:6px}

/* Scroll progress */
.sd-progress{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--brand),#ff7a59);transform-origin:0 50%;transform:scaleX(0);z-index:60}

/* Reveal system */
.sd-reveal{opacity:0;transition:opacity .9s var(--ease),transform .9s var(--ease)}
.sd-up{transform:translateY(32px)}
.sd-left{transform:translateX(-32px)}
.sd-reveal.in{opacity:1;transform:none}

/* Hero */
html{scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar{display:none}
.sd-hero{position:relative;padding:clamp(3rem,6vw,5rem) 0 clamp(3rem,5vw,4.5rem);overflow:hidden;background:radial-gradient(circle at 88% 42%,rgba(200,162,122,.22) 0%,rgba(200,162,122,.06) 36%,#FFFFFF 68%)}
.sd-hero .sd-wrap{position:relative;z-index:2}
.sd-hero-grid{display:grid;grid-template-columns:1fr;gap:clamp(2.5rem,5vw,4rem);align-items:center}
@media(min-width:960px){.sd-hero-grid{grid-template-columns:1fr 1.05fr}}
.sd-hero h1{font-size:clamp(2.6rem,5.5vw,4.35rem);font-weight:800;line-height:1.02;letter-spacing:-.045em;margin:0;max-width:14ch;color:#101D35}
.sd-hero-title-wrap{position:relative;padding-inline-start:1.5rem;margin-bottom:1.5rem}
.sd-hero-bar{position:absolute;inset-inline-start:0;top:-.35rem;bottom:-.35rem;width:54px;border-radius:0;background:rgba(200,162,122,.28);z-index:0}
.sd-hero-title-wrap h1{position:relative;z-index:1;margin:0}
.sd-hero-tagline{position:relative;display:inline-block;margin:0;padding:.75rem 0}
.sd-hero-tagline-text{font-size:clamp(1.1rem,1.65vw,1.35rem);font-weight:700;color:#101D35;line-height:1.35;margin:0}
.sd-slash-top{width:76px;height:8px;background:#c8a27a;transform:skewX(-28deg);margin-bottom:.5rem;border-radius:0}
.sd-slash-bot{width:84px;height:8px;background:#101D35;transform:skewX(-28deg);margin-top:.5rem;margin-inline-start:2.5rem;border-radius:0}
html[dir="rtl"] .sd-hero h1{letter-spacing:0;line-height:1.25;max-width:none}
.sd-lifecycle-card{position:relative;padding:0;background:transparent;border:none;box-shadow:none;transform-style:preserve-3d;perspective:1000px}
@keyframes sd-node-bob{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-4px,0)}}
@keyframes sd-dash-flow{to{stroke-dashoffset:-24}}
.sd-node{animation:sd-node-bob 5.5s cubic-bezier(.45,0,.55,1) infinite;transform-box:fill-box;transform-origin:center;will-change:transform;filter:drop-shadow(0 10px 16px rgba(16,29,53,.14))}
.sd-node.d1{animation-delay:0s}.sd-node.d2{animation-delay:.5s}.sd-node.d3{animation-delay:1s}.sd-node.d4{animation-delay:1.5s}
.sd-flow-anim{stroke-dasharray:5 4;animation:sd-dash-flow 1.8s linear infinite}
.sd-mosaic-grid{display:grid;grid-template-columns:1fr;gap:1rem;width:100%}
@media(min-width:640px){.sd-mosaic-grid{grid-template-columns:repeat(2,1fr)}}
@media(min-width:960px){.sd-mosaic-grid{grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(195px,27vh,250px)}}
.sd-mosaic-card{position:relative;border-radius:0;overflow:hidden;min-height:130px;display:flex;flex-direction:column;justify-content:flex-end;padding:1.25rem;border:1px solid rgba(16,29,53,.1);box-shadow:0 16px 32px -20px rgba(16,29,53,.28)}
.sd-mosaic-card img{transition:transform 1.1s cubic-bezier(.22,1,.36,1)}
.sd-mosaic-card:hover img{transform:scale(1.14)}
.sd-panel-thumb{position:relative}
.sd-panel-thumb-bg{position:absolute;inset:0;border:2px solid #c8a27a;background-image:radial-gradient(rgba(200,162,122,.45) 1px,transparent 1px);background-size:16px 16px;z-index:0;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s cubic-bezier(.22,1,.36,1)}
.sd-panel-thumb.odd .sd-panel-thumb-bg{transform:translate(14px,14px)}
.sd-panel-thumb.even .sd-panel-thumb-bg{transform:translate(-14px,14px)}
.sd-panel-thumb:hover .sd-panel-thumb-bg{transform:translate(0,0);box-shadow:0 0 0 2px #c8a27a,0 0 0 6px #F6F5F1,0 0 0 8px #101D35}
@media(max-width:767px){
  .sd-editorial-row{grid-template-columns:1fr!important;gap:1.5rem!important;padding:1.5rem 0!important}
  .sd-editorial-media{grid-column:1 / -1!important;grid-row:1!important}
  .sd-editorial-text{grid-column:1 / -1!important;grid-row:2!important;text-align:left!important;transform:none!important}
  .sd-editorial-text p{margin:0!important;max-width:100%!important}
  .sd-editorial-num{font-size:5rem!important;top:auto!important;bottom:.25rem!important;right:0!important;left:auto!important;transform:none!important}
  .sd-panel-thumb.odd .sd-panel-thumb-bg{transform:translate(8px,8px)}
  .sd-panel-thumb.even .sd-panel-thumb-bg{transform:translate(-8px,8px)}
}
.sd-mosaic-card p{max-height:0;opacity:0;overflow:hidden;margin:0;transition:max-height .35s var(--ease),opacity .3s var(--ease),margin-top .35s var(--ease)}
.sd-mosaic-card:hover p{max-height:120px;opacity:1;margin-top:.4rem}
@media(min-width:960px){
  .sd-mosaic-card.c1{grid-column:1;grid-row:1 / 3}
  .sd-mosaic-card.c2{grid-column:2;grid-row:1}
  .sd-mosaic-card.c3{grid-column:3;grid-row:1}
  .sd-mosaic-card.c4{grid-column:4;grid-row:1 / 3}
  .sd-mosaic-card.c5{grid-column:2;grid-row:2}
  .sd-mosaic-card.c6{grid-column:3;grid-row:2}
  .sd-mosaic-card.span2{grid-column:span 2}
  .sd-mosaic-card.span4{grid-column:span 4}
}
.sd-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-right:.25em}
.sd-w>span{display:inline-block;opacity:0;transform:translateX(-100%);animation:sd-word-left .75s var(--ease) forwards}
@keyframes sd-word-left{to{opacity:1;transform:translateX(0)}}
@keyframes sd-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.sd-lead{font-size:clamp(1rem,1.6vw,1.2rem);color:var(--ink-2);max-width:54ch;margin:0 0 2rem;animation:sd-fade .9s .45s var(--ease) both}
.sd-actions{display:flex;flex-wrap:wrap;gap:.75rem;animation:sd-fade .9s .6s var(--ease) both}

/* Buttons */
.sd-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:.6rem;padding:.95rem 1.6rem;border-radius:999px;font-weight:700;font-size:.95rem;transition:background .3s,color .3s,box-shadow .3s,transform .3s var(--ease)}
.sd-btn:hover{transform:translateY(-2px)}
.sd-btn-primary{background:var(--brand);color:#fff!important;box-shadow:0 10px 24px -10px rgba(168, 16, 16,.7)}
.sd-btn-primary:hover{box-shadow:0 16px 30px -10px rgba(168, 16, 16,.8)}
.sd-btn-primary:after{content:"";position:absolute;top:0;left:-70%;width:50%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);transition:left .7s var(--ease)}
.sd-btn-primary:hover:after{left:130%}
.sd-btn-ghost{border:1px solid var(--ink);color:var(--ink);background:transparent}
.sd-btn-ghost:hover{background:var(--ink);color:#fff!important}
.sd-btn svg{transition:transform .3s var(--ease)}
.sd-btn:hover svg{transform:translateX(4px)}

/* Hero media */
.sd-media{position:relative;animation:sd-fade 1s .25s var(--ease) both}
.sd-media-frame{position:relative;aspect-ratio:4/3.2;border-radius:30px;overflow:hidden;background:#E9E7DF;border:1px solid var(--line);box-shadow:0 40px 70px -40px rgba(15,27,45,.45);animation:sd-clip 1.3s .2s var(--ease) both}
@keyframes sd-clip{from{clip-path:inset(0 0 100% 0 round 30px)}to{clip-path:inset(0 0 0 0 round 30px)}}
.sd-parallax{position:absolute;inset:0;will-change:transform;transform:scale(1.08)}
.sd-media-frame:after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.18),transparent 40%);pointer-events:none}
.sd-glance{position:absolute;left:-1.25rem;bottom:-1.75rem;display:flex;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 44px -20px rgba(15,27,45,.35);animation:sd-bob 6s ease-in-out infinite}
@keyframes sd-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.sd-glance div{padding:1rem 1.4rem;min-width:100px}
.sd-glance div+div{border-left:1px solid var(--line)}
.sd-glance strong{display:block;font-size:1.9rem;font-weight:800;letter-spacing:-.03em;line-height:1.1}
.sd-glance span{font-size:.78rem;color:var(--ink-3)}
@media(max-width:959px){.sd-glance{position:static;margin-top:1rem;width:100%;animation:none}.sd-glance div{flex:1}}

/* Marquee */
.sd-marquee{border-block:1px solid var(--line);background:rgba(255,255,255,.55);overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.sd-track{display:flex;width:max-content;animation:sd-scroll 38s linear infinite}
.sd-marquee:hover .sd-track{animation-play-state:paused}
@keyframes sd-scroll{to{transform:translateX(-50%)}}
.sd-mq{display:inline-flex;align-items:center;gap:1.5rem;padding:1.15rem 0 1.15rem 1.5rem;font-weight:700;font-size:1.05rem;color:var(--ink-2);white-space:nowrap}
.sd-mq:after{content:"";width:7px;height:7px;border-radius:50%;background:var(--brand);opacity:.6}

/* Tabs */
.sd-tabs{position:sticky;top:0;z-index:50;background:rgba(246,245,241,.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.sd-tabs-inner{display:flex;gap:.25rem;overflow-x:auto;scrollbar-width:none}
.sd-tabs-inner::-webkit-scrollbar{display:none}
.sd-tabs a{position:relative;white-space:nowrap;padding:1.05rem 1.1rem;font-size:.9rem;font-weight:600;color:var(--ink-3);transition:color .25s}
.sd-tabs a:after{content:"";position:absolute;left:1.1rem;right:1.1rem;bottom:0;height:2px;background:var(--brand);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease)}
.sd-tabs a:hover,.sd-tabs a.on{color:var(--ink)}
.sd-tabs a.on:after,.sd-tabs a:hover:after{transform:scaleX(1)}

/* Layout */
.sd-body{padding:clamp(3.5rem,6vw,5.5rem) 0}
.sd-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:3rem}
@media(min-width:1024px){.sd-layout{grid-template-columns:minmax(0,1fr) 340px;gap:4.5rem}}
.sd-section{scroll-margin-top:76px;padding-bottom:clamp(3.5rem,6vw,5rem)}
.sd-section:last-child{padding-bottom:0}
.sd-kicker{display:flex;align-items:center;gap:.7rem;font-size:.85rem;font-weight:700;color:var(--brand);margin:0 0 .6rem}
.sd-kicker:before{content:"";width:28px;height:2px;background:var(--brand);transform-origin:left;transform:scaleX(0);transition:transform .9s .2s var(--ease)}
.in .sd-kicker:before,.sd-kicker.in:before{transform:scaleX(1)}
.sd-h2{font-size:clamp(1.65rem,3vw,2.4rem);font-weight:800;letter-spacing:-.03em;line-height:1.12;margin:0 0 2rem;max-width:22ch}
.sd-overview{font-size:clamp(1.05rem,1.8vw,1.3rem);line-height:1.75;max-width:62ch;margin:0;padding-left:1.5rem;border-left:3px solid var(--brand)}

/* Spotlight surface */
.sd-spot{position:relative;isolation:isolate}
.sd-spot:before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(168, 16, 16,.11),transparent 70%);opacity:0;transition:opacity .35s;z-index:-1;pointer-events:none}
.sd-spot:hover:before{opacity:1}

/* Features */
.sd-features{display:grid;grid-template-columns:1fr;border-top:1px solid var(--ink)}
@media(min-width:720px){.sd-features{grid-template-columns:1fr 1fr;column-gap:2.5rem}}
.sd-feature{position:relative;display:flex;gap:.9rem;align-items:center;padding:1.2rem .25rem;border-bottom:1px solid var(--line);font-weight:600;font-size:1.02rem;transition:padding-left .4s var(--ease),color .3s}
.sd-feature:after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:100%;background:var(--brand);transform:scaleX(0);transform-origin:left;transition:transform .6s var(--ease)}
.sd-feature:hover{padding-left:.9rem}
.sd-feature:hover:after{transform:scaleX(1)}
.sd-tick{flex:none;width:28px;height:28px;border-radius:50%;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center;transition:background .3s,color .3s,transform .5s var(--ease)}
.sd-feature:hover .sd-tick{background:var(--brand);color:#fff;transform:rotate(360deg) scale(1.1)}

/* Capabilities */
.sd-chips{display:flex;flex-wrap:wrap;gap:.7rem}
.sd-chip{padding:.65rem 1.2rem;border-radius:999px;background:var(--surface);border:1px solid var(--line);font-size:.92rem;font-weight:600;transition:transform .35s var(--ease),background .3s,color .3s,border-color .3s,box-shadow .3s}
.sd-chip:hover{transform:translateY(-4px);background:var(--ink);color:#fff;border-color:var(--ink);box-shadow:0 14px 24px -14px rgba(15,27,45,.6)}

/* Deliverables */
.sd-deliv{background:var(--surface);border:1px solid var(--line);border-radius:24px;overflow:hidden}
.sd-deliv-row{position:relative;display:flex;gap:1rem;align-items:center;padding:1.2rem 1.5rem;font-weight:600;transition:background .3s,padding-left .4s var(--ease)}
.sd-deliv-row+.sd-deliv-row{border-top:1px solid var(--line)}
.sd-deliv-row:before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--brand);transform:scaleY(0);transition:transform .4s var(--ease)}
.sd-deliv-row:hover{background:#FBFAF7;padding-left:2rem}
.sd-deliv-row:hover:before{transform:scaleY(1)}
.sd-deliv-ic{flex:none;width:38px;height:38px;border-radius:10px;background:var(--bg);display:grid;place-items:center;color:var(--ink-2);transition:background .3s,color .3s}
.sd-deliv-row:hover .sd-deliv-ic{background:var(--brand);color:#fff}
.sd-deliv-note{margin:1rem 0 0;font-size:.9rem;color:var(--ink-3)}

/* Process */
.sd-process{display:grid;grid-template-columns:1fr;gap:2rem;position:relative}
@media(min-width:760px){.sd-process{grid-template-columns:repeat(4,1fr);gap:1.25rem}
  .sd-process:before,.sd-process:after{content:"";position:absolute;left:28px;right:28px;top:27px;height:2px}
  .sd-process:before{background:var(--line)}
  .sd-process:after{background:linear-gradient(90deg,var(--brand),#ff7a59);transform:scaleX(0);transform-origin:left;transition:transform 2.2s .3s var(--ease)}
  .sd-reveal.in .sd-process:after{transform:scaleX(1)}}
.sd-step{position:relative;z-index:1}
.sd-step-icon{width:56px;height:56px;border-radius:50%;background:var(--surface);border:1px solid var(--line);display:grid;place-items:center;color:var(--brand);margin-bottom:1.2rem;transition:background .35s,color .35s,border-color .35s,transform .5s var(--ease),box-shadow .35s}
.sd-step:hover .sd-step-icon{background:var(--brand);color:#fff;border-color:var(--brand);transform:translateY(-6px) scale(1.06);box-shadow:0 18px 28px -14px rgba(168, 16, 16,.7)}
.sd-step-n{font-size:.8rem;font-weight:700;color:var(--ink-3)}
.sd-step h3{font-size:1.25rem;font-weight:800;margin:.15rem 0 .1rem;letter-spacing:-.01em}
.sd-step-sub{font-size:.92rem;font-weight:600;margin:0 0 .5rem}
.sd-step p{font-size:.9rem;color:var(--ink-2);margin:0}

/* Sidebar */
.sd-side{display:flex;flex-direction:column;gap:1.25rem}
@media(min-width:1024px){.sd-side{position:sticky;top:90px;align-self:start}}
.sd-card{background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:1.5rem;transition:box-shadow .4s,transform .4s var(--ease)}
.sd-card:hover{box-shadow:0 26px 46px -30px rgba(15,27,45,.35)}
.sd-card h3{font-size:1.15rem;font-weight:800;margin:0 0 1rem;letter-spacing:-.01em}
.sd-nav{display:flex;flex-direction:column;gap:.15rem}
.sd-nav-item{position:relative;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.85rem 1rem;border-radius:14px;font-size:.95rem;font-weight:600;color:var(--ink-2);overflow:hidden;transition:color .3s,padding-left .35s var(--ease)}
.sd-nav-item:before{content:"";position:absolute;inset:0;background:var(--bg);transform:translateX(-101%);transition:transform .45s var(--ease);z-index:-1}
.sd-nav-item span,.sd-nav-item svg{position:relative}
.sd-nav-item svg{opacity:0;transform:translate(-6px,6px);transition:opacity .3s,transform .4s var(--ease)}
.sd-nav-item:hover{color:var(--ink);padding-left:1.35rem}
.sd-nav-item:hover:before{transform:none}
.sd-nav-item:hover svg{opacity:1;transform:none}
.sd-nav-item.active{background:var(--ink);color:#fff}
.sd-nav-item.active:before{display:none}
.sd-nav-item.active svg{opacity:1;transform:none}
.sd-help p{font-size:.92rem;color:var(--ink-2);margin:0 0 1.25rem}
.sd-help .sd-btn{width:100%;justify-content:center}

/* Closing */
.sd-close{padding:0 0 clamp(3.5rem,6vw,5.5rem)}
.sd-close-box{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:32px;padding:clamp(2rem,5vw,3.5rem)}
.sd-close-box .sd-blob{opacity:.5}
.sd-close-box .a{width:320px;height:320px;top:-120px;right:-60px}
.sd-close-box .b{width:260px;height:260px;bottom:-120px;left:30%}
.sd-close-box>div,.sd-close-box>a{position:relative;z-index:1}
.sd-close-box h2{font-size:clamp(1.6rem,3.2vw,2.5rem);font-weight:800;letter-spacing:-.03em;line-height:1.12;margin:0 0 .6rem;max-width:22ch}
.sd-close-box p{margin:0;color:var(--ink-2);max-width:52ch}


/* Tilt + magnetic */
.sd-tilt{position:relative;transform-style:preserve-3d;will-change:transform}
.sd-glare{position:absolute;inset:0;border-radius:30px;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(380px circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.35),transparent 60%)}
.sd-tilt:hover .sd-glare{opacity:1}
.sd-mag{display:inline-block;transition:transform .35s var(--ease)}

/* Process explorer */
.sd-ex{display:grid;grid-template-columns:1fr;gap:1.25rem}
@media(min-width:820px){.sd-ex{grid-template-columns:280px minmax(0,1fr)}}
.sd-ex-list{display:flex;gap:.6rem;overflow-x:auto;scrollbar-width:none}
@media(min-width:820px){.sd-ex-list{flex-direction:column;overflow:visible}}
.sd-ex-tab{position:relative;overflow:hidden;display:flex;align-items:center;gap:.9rem;text-align:left;font:inherit;color:var(--ink-2);cursor:pointer;flex:none;min-width:200px;padding:1rem 1.1rem;border-radius:18px;background:transparent;border:1px solid var(--line);transition:background .3s,border-color .3s,color .3s,transform .4s var(--ease)}
@media(min-width:820px){.sd-ex-tab{min-width:0}.sd-ex-tab:hover{transform:translateX(4px)}}
.sd-ex-tab:hover{border-color:var(--ink-3)}
.sd-ex-tab.on{background:var(--surface);border-color:var(--ink);color:var(--ink);box-shadow:0 18px 30px -22px rgba(15,27,45,.5)}
.sd-ex-ic{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);transition:background .3s,color .3s,border-color .3s}
.sd-ex-tab.on .sd-ex-ic{background:var(--brand);color:#fff;border-color:var(--brand)}
.sd-ex-tab.done .sd-ex-ic{background:var(--ink);color:#fff;border-color:var(--ink)}
.sd-ex-txt b{display:block;font-size:1rem;font-weight:800;line-height:1.2}
.sd-ex-txt small{font-size:.8rem;color:var(--ink-3)}
.sd-ex-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--brand);transform-origin:left;transform:scaleX(0);animation:sd-bar 7s linear forwards}
.sd-ex.paused .sd-ex-bar{animation-play-state:paused}
@keyframes sd-bar{to{transform:scaleX(1)}}
.sd-ex-panel{position:relative;overflow:hidden;background:var(--surface);border:1px solid var(--line);border-radius:28px;padding:clamp(1.5rem,3.5vw,2.5rem);animation:sd-fade .6s var(--ease) both}
.sd-ex-mark{position:absolute;right:1.5rem;top:-1.5rem;font-size:11rem;font-weight:800;line-height:1;letter-spacing:-.06em;color:var(--brand);opacity:.06;pointer-events:none}
.sd-ex-head{position:relative;display:flex;align-items:center;gap:1rem;margin-bottom:1rem}
.sd-ex-big{width:56px;height:56px;border-radius:16px;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center}
.sd-ex-head h3{font-size:1.75rem;font-weight:800;letter-spacing:-.03em;line-height:1.1;margin:0}
.sd-ex-sub{margin:0;font-size:.9rem;color:var(--ink-3);font-weight:600}
.sd-ex-desc{position:relative;font-size:1.08rem;color:var(--ink-2);max-width:56ch;margin:0 0 1.5rem}
.sd-ex-panel ul{position:relative;list-style:none;padding:0;margin:0 0 1.75rem;display:grid;gap:.75rem}
.sd-ex-panel li{display:flex;gap:.75rem;align-items:flex-start;font-weight:600;animation:sd-fade .6s var(--ease) both}
.sd-ex-panel li svg{flex:none;margin-top:.25rem;color:var(--brand)}
.sd-ex-out{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;padding:.9rem 1.1rem;border-radius:16px;background:var(--bg);font-weight:700}
.sd-ex-out span{font-size:.78rem;padding:.25rem .65rem;border-radius:999px;background:var(--ink);color:#fff}

/* FAQ */
.sd-faq{border-top:1px solid var(--ink)}
.sd-faq-item{border-bottom:1px solid var(--line)}
.sd-faq h3{margin:0}
.sd-faq button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;padding:1.35rem .25rem;background:none;border:0;font:inherit;font-size:1.1rem;font-weight:700;color:var(--ink);text-align:left;cursor:pointer;transition:color .3s,padding-left .4s var(--ease)}
.sd-faq button:hover{color:var(--brand);padding-left:.75rem}
.sd-faq-plus{flex:none;width:36px;height:36px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;background:var(--surface);transition:transform .5s var(--ease),background .3s,color .3s,border-color .3s}
.sd-faq-item.on .sd-faq-plus{transform:rotate(135deg);background:var(--brand);color:#fff;border-color:var(--brand)}
.sd-faq-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s var(--ease)}
.sd-faq-body>div{overflow:hidden}
.sd-faq-body p{margin:0;padding:0 3rem 1.5rem .25rem;color:var(--ink-2);max-width:62ch}
.sd-faq-item.on .sd-faq-body{grid-template-rows:1fr}

/* Why */
.sd-why{padding:clamp(3.5rem,6vw,5rem) 0;background:rgba(255,255,255,.55);border-block:1px solid var(--line)}
.sd-why-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1.25rem}
.sd-why-card{height:100%;background:var(--surface);border:1px solid var(--line);border-radius:26px;padding:2rem 1.75rem;transition:transform .5s var(--ease),box-shadow .4s,border-color .3s}
.sd-why-card:hover{transform:translateY(-8px);border-color:var(--ink);box-shadow:0 30px 50px -32px rgba(15,27,45,.45)}
.sd-why-ic{width:56px;height:56px;border-radius:16px;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center;margin-bottom:1.5rem;transition:background .3s,color .3s,transform .5s var(--ease)}
.sd-why-card:hover .sd-why-ic{background:var(--brand);color:#fff;transform:rotate(-8deg) scale(1.08)}
.sd-why-card h3{font-size:1.2rem;font-weight:800;letter-spacing:-.015em;margin:0 0 .5rem}
.sd-why-card p{margin:0;color:var(--ink-2);font-size:.95rem}

/* Related */
.sd-rel{padding:clamp(3.5rem,6vw,5rem) 0 clamp(2rem,4vw,3rem)}
.sd-rel-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:1.5rem}
.sd-rel-card{display:flex;flex-direction:column;height:100%;background:var(--surface);border:1px solid var(--line);border-radius:26px;overflow:hidden;transition:transform .5s var(--ease),box-shadow .4s}
.sd-rel-card:hover{transform:translateY(-8px);box-shadow:0 34px 54px -34px rgba(15,27,45,.5)}
.sd-rel-img{position:relative;aspect-ratio:16/10;overflow:hidden;background:#E9E7DF}
.sd-rel-img img{transition:transform 1.1s var(--ease)}
.sd-rel-card:hover .sd-rel-img img{transform:scale(1.09)}
.sd-rel-body{display:flex;flex-direction:column;flex:1;padding:1.4rem 1.5rem 1.6rem}
.sd-rel-body h3{font-size:1.15rem;font-weight:800;letter-spacing:-.015em;margin:0 0 .4rem}
.sd-rel-body p{margin:0 0 1.25rem;font-size:.92rem;color:var(--ink-2);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.sd-rel-go{margin-top:auto;display:inline-flex;align-items:center;gap:.4rem;font-weight:700;font-size:.92rem;color:var(--ink);transition:color .3s,gap .3s}
.sd-rel-card:hover .sd-rel-go{color:var(--brand);gap:.7rem}

/* Service FAQs */
.sd-faq{padding:clamp(3.5rem,6vw,5rem) 0 clamp(4rem,7vw,5.5rem);border-top:1px solid var(--line)}
.sd-faq-head{max-width:720px;margin-bottom:2rem}
.sd-faq-kicker{display:inline-block;font-size:.76rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--brand);margin-bottom:.65rem}
.sd-faq-title{font-family:var(--font-bona-nova),Georgia,serif;font-size:clamp(1.75rem,3.2vw,2.65rem);font-weight:700;line-height:1.15;color:var(--ink);margin:0}
.sd-faq-list{border-top:1px solid var(--line);max-width:960px}
.sd-faq-item{border-bottom:1px solid var(--line)}
.sd-faq-q{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:1.25rem;padding:1.35rem 0;font-size:1.08rem;font-weight:700;color:var(--ink);line-height:1.4}
.sd-faq-q::-webkit-details-marker{display:none}
.sd-faq-icon{flex-shrink:0;width:28px;height:28px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-size:1.05rem;font-weight:500;color:var(--ink);transition:transform .25s ease,background-color .25s ease,color .25s ease}
.sd-faq-item[open] .sd-faq-icon{transform:rotate(45deg);background-color:var(--brand);border-color:var(--brand);color:#fff}
.sd-faq-a{margin:0 0 1.4rem;color:var(--ink-2);font-size:.98rem;line-height:1.7;max-width:72ch}

@media(prefers-reduced-motion:reduce){
  .sd *,.sd *:before,.sd *:after{animation:none!important;transition:none!important}
  .sd-reveal{opacity:1;transform:none}
  .sd-w>span{transform:none}
}
`;

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("roacs_locale")?.value;
  const locale: Locale =
    rawLocale && VALID_LOCALES.includes(rawLocale as Locale)
      ? (rawLocale as Locale)
      : "en";
  const common = SERVICE_DETAIL_COMMON[locale];
  const localized = SERVICE_DETAIL_OVERRIDES[slug]?.[locale];

  const displayTitle = localized?.title ?? service.title;
  const displayShortDesc = localized?.shortDescription ?? service.shortDescription;
  const displayFullDesc = localized?.fullDescription ?? service.fullDescription;
  const displayWhatIs =
    localized?.whatIsTitle ?? `${common.whatIsPrefix}${displayTitle}${common.whatIsSuffix}`;
  const displayMosaicHeading =
    localized?.mosaicHeading ??
    service.mosaicHeading ??
    `${common.ourServicesPrefix}${displayTitle}${common.ourServicesSuffix}`;
  const displayWhyChooseHeading =
    localized?.whyChooseHeading ??
    service.whyChooseHeading ??
    `${common.whyChoosePrefix}${displayTitle}`;
  const displayWhyChooseDesc =
    localized?.whyChooseDescription ??
    service.whyChooseDescription ??
    `Empowering businesses with practical, secure and scalable ${displayTitle.toLowerCase()} solutions that turn complex challenges into meaningful business outcomes.`;

  const words = displayTitle.split(" ");
  const loop = [...service.capabilities, ...service.capabilities];

  const mosaicImages = [
    "/images/services/ai-solutions.jpg",
    "/images/industries/ind-saas.jpg",
    "/images/industries/ind-ai.jpg",
    "/images/industries/ind-manufacturing.jpg",
    "/images/highlights/highlight-tech-v2.png",
    "/images/services/cloud-devops.jpg",
  ];

  const mosaicCards = (
    localized?.mosaicCards && localized.mosaicCards.length > 0
      ? localized.mosaicCards.map((c, idx) => ({
          ...c,
          img: mosaicImages[idx % mosaicImages.length],
        }))
      : service.mosaicCards && service.mosaicCards.length > 0
      ? service.mosaicCards
      : (service.features.length >= 6
          ? service.features.slice(0, 6)
          : [
              ...service.features,
              `${displayTitle} Strategy`,
              "Architecture & Design",
              "Custom Implementation",
              "Workflow Automation",
              "Security & Governance",
              "Ongoing Optimization",
            ].slice(0, 6)
        ).map((title, idx) => ({
          num: `0${idx + 1}`,
          title,
          desc:
            service.capabilities[idx] ||
            `Practical ${title.toLowerCase()} tailored to your business goals and technical environment.`,
          img: mosaicImages[idx % mosaicImages.length],
        }))
  ).map((card, idx) => {
    const colSpan = "colSpan" in card ? card.colSpan : undefined;
    return {
      ...card,
      cls: idx < 6 ? `c${idx + 1}` : colSpan === 2 ? "span2" : colSpan === 4 ? "span4" : "",
    };
  });

  const whyChooseSlides =
    localized?.whyChooseSlides && localized.whyChooseSlides.length > 0
      ? localized.whyChooseSlides.map((s, idx) => ({
          ...s,
          img: mosaicImages[idx % mosaicImages.length],
        }))
      : service.whyChooseSlides && service.whyChooseSlides.length > 0
      ? service.whyChooseSlides
      : (service.capabilities.length >= 4
          ? service.capabilities.slice(0, 6)
          : [
              "Business-Driven Strategy",
              "Tailored Engineering",
              "Seamless System Integration",
              "Enterprise-Ready Scalability",
              "Security & Reliability",
              "Continuous Improvement",
            ]
        ).map((title, idx) => ({
          num: `0${idx + 1}`,
          title,
          desc: service.deliverables[idx]
            ? `${service.deliverables[idx]}. We work closely with your team to ensure reliable delivery, clear documentation, and measurable business impact.`
            : `We design and deliver ${title.toLowerCase()} built around your operational needs, existing stack, and long-term growth.`,
          img: mosaicImages[idx % mosaicImages.length],
        }));

  const serviceFaqs = getServiceFaqs(service.slug, displayTitle);

  const serviceJsonLd = [
    generateServiceSchema({
      name: service.title,
      description: service.fullDescription,
      path: `/services/${service.slug}`,
      image: service.image,
      features: service.features,
    }),
    generateFaqSchema(serviceFaqs.map((f) => ({ question: f.q, answer: f.a }))),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];

  return (
    <div className="sd">
      <JsonLd data={serviceJsonLd} />
      <style>{css}</style>

      <ServiceHeroScrollCurtain
        hero={
          <section className="sd-hero">
        <div className="sd-wrap">
          <Container>
            <div className="sd-hero-grid">
              <div>
                <div className="sd-hero-title-wrap">
                  <span className="sd-hero-bar" aria-hidden="true" />
                  <h1 aria-label={displayTitle}>
                    {words.map((w, i) => (
                      <span className="sd-w" key={i} aria-hidden="true">
                        <span style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{w}</span>
                      </span>
                    ))}
                  </h1>
                </div>
                <div className="sd-hero-tagline">
                  <div className="sd-slash-top" aria-hidden="true" />
                  <SlideInText text={displayShortDesc} />
                  <div className="sd-slash-bot" aria-hidden="true" />
                </div>
              </div>

              <div className="sd-media">
                <div className="sd-lifecycle-card">
                  <svg
                    viewBox="0 0 560 390"
                    width="100%"
                    height="auto"
                    role="img"
                    aria-label={`${service.title} delivery lifecycle: Plan, Code, Build, Operate, Release, Monitor, Test, Deploy`}
                    style={{ display: "block" }}
                  >
                    {/* Subtle dashed guide lines */}
                    <line x1="40" y1="130" x2="135" y2="130" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1="165" y1="185" x2="225" y2="185" stroke="#101D35" strokeOpacity="0.3" strokeWidth="1.5" />
                    <line x1="345" y1="185" x2="395" y2="185" stroke="#101D35" strokeOpacity="0.3" strokeWidth="1.5" />
                    <line x1="170" y1="268" x2="240" y2="268" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1="455" y1="220" x2="455" y2="285" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />

                    {/* Curved animated flow arrows */}
                    <path d="M 145 112 Q 160 165 232 162" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" className="sd-flow-anim" />
                    <path d="M 226 158 L 234 162 L 228 168" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" />

                    <path d="M 332 88 Q 355 128 395 102" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="sd-flow-anim" />
                    <path d="M 388 99 L 396 101 L 392 109" fill="none" stroke="#c8a27a" strokeWidth="1.8" />

                    <path d="M 435 66 Q 485 78 475 125" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.75" className="sd-flow-anim" />
                    <path d="M 470 119 L 475 127 L 481 120" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.75" />

                    <path d="M 495 190 Q 505 225 462 232" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="sd-flow-anim" />
                    <path d="M 468 227 L 460 232 L 468 237" fill="none" stroke="#c8a27a" strokeWidth="1.8" />

                    <path d="M 410 325 Q 375 352 342 325" fill="none" stroke="#c8a27a" strokeWidth="1.6" className="sd-flow-anim" />
                    <path d="M 318 292 Q 285 268 248 295" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="sd-flow-anim" />
                    <path d="M 255 296 L 246 296 L 250 288" fill="none" stroke="#c8a27a" strokeWidth="1.8" />

                    <path d="M 135 322 Q 168 352 200 324" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="sd-flow-anim" />
                    <path d="M 193 324 L 201 323 L 198 331" fill="none" stroke="#c8a27a" strokeWidth="1.8" />

                    <path d="M 92 222 Q 62 248 86 286" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" className="sd-flow-anim" />
                    <path d="M 80 283 L 87 288 L 89 279" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" />

                    {/* Decorative accent dots */}
                    <circle cx="202" cy="70" r="6" fill="#c8a27a" opacity="0.65" />
                    <circle cx="308" cy="134" r="5" fill="#101D35" opacity="0.35" />
                    <circle cx="154" cy="312" r="9" fill="#c8a27a" opacity="0.5" />
                    <circle cx="378" cy="316" r="6" fill="#101D35" opacity="0.28" />

                    {/* Bold Center Typography */}
                    <text x="280" y="216" textAnchor="middle" fontFamily="inherit" letterSpacing={locale === "ar" ? "0" : "-0.04em"}>
                      <tspan fill="#c8a27a" fontSize={locale === "ar" ? "20" : "22"} fontWeight="800" dy="-14">{common.lifecycleCenterTop}</tspan>
                      <tspan fill="#101D35" fontSize={locale === "ar" ? "34" : "42"} fontWeight="900" dy="14">{common.lifecycleCenterMain}</tspan>
                      <tspan fill="#101D35" fontSize={locale === "ar" ? "16" : "18"} fontWeight="700" dx="4">{common.lifecycleCenterSub}</tspan>
                    </text>

                    {/* PLAN */}
                    <g className="sd-node d1">
                      <text x="82" y="82" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.plan}</text>
                      <circle cx="122" cy="76" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                      <path d="M114 82l3-8 7-7 3 3-7 7-6 5z M122 69l3 3" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* CODE */}
                    <g className="sd-node d2">
                      <text x="208" y="130" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.code}</text>
                      <circle cx="248" cy="122" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                      <path d="M242 117l-5 5 5 5 M254 117l5 5-5 5 M250 115l-4 14" stroke="#101D35" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* BUILD */}
                    <g className="sd-node d3">
                      <text x="345" y="76" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.build}</text>
                      <circle cx="408" cy="60" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                      <path d="M400 68h16 M403 68v-7l6-5 5 4 M412 60v4" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* OPERATE */}
                    <g className="sd-node d4">
                      <text x="455" y="168" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.operate}</text>
                      <circle cx="496" cy="160" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                      <path d="M492 165a6 6 0 1 1 8 0c-1 1-1.5 2-1.5 3h-5c0-1-.5-2-1.5-3z M493.5 170h5" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                    </g>

                    {/* RELEASE */}
                    <g className="sd-node d1">
                      <text x="466" y="316" textAnchor="start" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.release}</text>
                      <circle cx="432" cy="310" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                      <path d="M432 299c3 3 4 7 4 11l-4 3-4-3c0-4 1-8 4-11z M428 310l-3 3 M436 310l3 3" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* MONITOR */}
                    <g className="sd-node d2">
                      <text x="275" y="366" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.monitor}</text>
                      <circle cx="332" cy="316" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                      <rect x="322" y="308" width="20" height="13" rx="2" stroke="#101D35" strokeWidth="1.6" fill="none" />
                      <path d="M328 325h8 M332 321v4 M325 315l4-3 3 3 5-4" stroke="#101D35" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </g>

                    {/* TEST */}
                    <g className="sd-node d3">
                      <text x="172" y="348" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.test}</text>
                      <circle cx="222" cy="312" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                      <path d="M219 304h6 M220 304v5l-5 8a1.5 1.5 0 0 0 1.3 2.2h11.4a1.5 1.5 0 0 0 1.3-2.2l-5-8v-5" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* DEPLOY */}
                    <g className="sd-node d4">
                      <text x="92" y="362" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">{common.lifecycleNodes.deploy}</text>
                      <circle cx="96" cy="308" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                      <circle cx="96" cy="302" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                      <circle cx="90" cy="313" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                      <circle cx="102" cy="313" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                      <path d="M94.5 304l-3 7 M97.5 304l3 7 M92.5 313h7" stroke="#101D35" strokeWidth="1.4" fill="none" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>
        }
        nextTitle={displayWhatIs}
        nextDescription={displayFullDesc}
        thirdTitle={displayMosaicHeading}
        thirdGrid={
          <div className="sd-mosaic-grid">
            {mosaicCards.slice(0, 6).map((card) => (
              <div key={card.num} className={`sd-mosaic-card ${card.cls}`}>
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="(max-width: 960px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(16,29,53,0.18) 0%, rgba(16,29,53,0.88) 100%)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: "#c8a27a",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {card.num}
                  </span>
                  <h3
                    style={{
                      fontSize: "1.02rem",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      margin: "0 0 0.35rem",
                      lineHeight: 1.25,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      lineHeight: 1.45,
                      color: "rgba(255,255,255,0.84)",
                      margin: 0,
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        }
      />

      {mosaicCards.length > 6 && (
        <section
          style={{
            backgroundColor: "transparent",
            padding: "1rem clamp(1rem, 2.5vw, 2rem) clamp(2.5rem, 4vw, 3.5rem)",
            maxWidth: "1440px",
            margin: "0 auto",
          }}
        >
          <div className="sd-mosaic-grid sd-mosaic-extra">
            {mosaicCards.slice(6).map((card) => (
              <div key={card.num} className={`sd-mosaic-card ${card.cls}`}>
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="(max-width: 960px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(16,29,53,0.18) 0%, rgba(16,29,53,0.88) 100%)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: "#c8a27a",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {card.num}
                  </span>
                  <h3
                    style={{
                      fontSize: "1.02rem",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      margin: "0 0 0.35rem",
                      lineHeight: 1.25,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      lineHeight: 1.45,
                      color: "rgba(255,255,255,0.84)",
                      margin: 0,
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 4: Why Choose ROACS */}
      <WhyChooseCurtainShowcase
        heading={displayWhyChooseHeading}
        description={displayWhyChooseDesc}
        slides={whyChooseSlides}
      />

      {/* Section 5: Service-Specific FAQs (matches FAQPage schema 1:1) */}
      <section className="sd-faq" aria-labelledby="sd-faq-heading">
        <Container wide>
          <div className="sd-faq-head">
            <span className="sd-faq-kicker">Frequently Asked Questions</span>
            <h2 id="sd-faq-heading" className="sd-faq-title">
              {displayTitle} — Common Questions
            </h2>
          </div>

          <div className="sd-faq-list">
            {serviceFaqs.map((item) => (
              <details key={item.q} className="sd-faq-item">
                <summary className="sd-faq-q">
                  <span>{item.q}</span>
                  <span className="sd-faq-icon" aria-hidden="true">+</span>
                </summary>
                <p className="sd-faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
