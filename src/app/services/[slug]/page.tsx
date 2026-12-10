import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Manrope } from "next/font/google";
import { Container } from "@/components/common/Container";
import { servicesData } from "@/data/services";
import { constructMetadata } from "@/lib/metadata";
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

const font = Manrope({ subsets: ["latin"], display: "swap" });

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
    title: `${service.title} | Roacs Corporation`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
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

const faqs = [
  { q: "How does an engagement start?", a: "We begin with a short discovery conversation, then propose an approach, team and timeline for your review. Nothing starts until the scope is agreed." },
  { q: "Who owns the code?", a: "You do. Source code, documentation and infrastructure definitions live in your repositories and are handed over in full." },
  { q: "How long will my project take?", a: "It depends on scope and integrations. After discovery we give a phased plan with milestones, so you can see what ships and when." },
  { q: "How do you handle security and compliance?", a: "Security is built into design, code review and deployment, with automated scans in the pipeline. We work to your compliance requirements from day one." },
  { q: "Do you support the system after launch?", a: "Yes. We can continue with monitoring, maintenance and new features, or hand over to your own team with full documentation." },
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
.sd{--bg:#F6F5F1;--surface:#FFFFFF;--ink:#0F1B2D;--ink-2:#46536A;--ink-3:#7A8599;--line:#E3E0D6;--brand:#ED1918;--brand-soft:rgba(237,25,24,.08);--ease:cubic-bezier(.2,.7,.2,1);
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
.sd-hero{position:relative;padding:clamp(2.5rem,6vw,4.5rem) 0 clamp(3.5rem,6vw,5rem);overflow:hidden}
.sd-hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(15,27,45,.09) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:linear-gradient(180deg,#000 10%,transparent 85%);mask-image:linear-gradient(180deg,#000 10%,transparent 85%);pointer-events:none}
.sd-blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;pointer-events:none}
.sd-blob.a{width:420px;height:420px;background:rgba(237,25,24,.22);top:-140px;right:8%;animation:sd-float 14s ease-in-out infinite}
.sd-blob.b{width:360px;height:360px;background:rgba(255,196,120,.38);bottom:-140px;left:-60px;animation:sd-float 17s ease-in-out infinite reverse}
.sd-blob.c{width:300px;height:300px;background:rgba(120,160,255,.22);top:30%;left:42%;animation:sd-float 20s ease-in-out infinite}
@keyframes sd-float{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.12)}}
.sd-hero .sd-wrap{position:relative;z-index:2}
.sd-crumb{display:flex;align-items:center;gap:.6rem;font-size:.875rem;color:var(--ink-3);margin-bottom:2rem;animation:sd-fade .8s var(--ease) both}
.sd-crumb a{display:inline-flex;align-items:center;gap:.4rem;transition:color .2s,gap .2s}
.sd-crumb a:hover{color:var(--brand);gap:.65rem}
.sd-crumb b{color:var(--ink);font-weight:600}
.sd-hero-grid{display:grid;grid-template-columns:1fr;gap:clamp(2.5rem,5vw,4rem);align-items:center}
@media(min-width:960px){.sd-hero-grid{grid-template-columns:1.05fr .95fr}}
.sd-pill{display:inline-flex;align-items:center;gap:.55rem;padding:.4rem .9rem;border-radius:999px;background:rgba(255,255,255,.75);border:1px solid var(--line);backdrop-filter:blur(8px);font-size:.82rem;font-weight:600;color:var(--ink-2);margin-bottom:1.5rem;animation:sd-fade .8s .1s var(--ease) both}
.sd-dot{position:relative;width:8px;height:8px;border-radius:50%;background:var(--brand)}
.sd-dot:after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--brand);animation:sd-ping 2s ease-out infinite}
@keyframes sd-ping{to{transform:scale(3.2);opacity:0}}
.sd-hero h1{font-size:clamp(2.2rem,5.4vw,4rem);font-weight:800;line-height:1.06;letter-spacing:-.04em;margin:0 0 1.25rem;max-width:15ch}
.sd-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-right:.25em}
.sd-w>span{display:inline-block;transform:translateY(110%);animation:sd-word .9s var(--ease) forwards}
@keyframes sd-word{to{transform:none}}
@keyframes sd-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.sd-lead{font-size:clamp(1rem,1.6vw,1.2rem);color:var(--ink-2);max-width:54ch;margin:0 0 2rem;animation:sd-fade .9s .45s var(--ease) both}
.sd-actions{display:flex;flex-wrap:wrap;gap:.75rem;animation:sd-fade .9s .6s var(--ease) both}

/* Buttons */
.sd-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:.6rem;padding:.95rem 1.6rem;border-radius:999px;font-weight:700;font-size:.95rem;transition:background .3s,color .3s,box-shadow .3s,transform .3s var(--ease)}
.sd-btn:hover{transform:translateY(-2px)}
.sd-btn-primary{background:var(--brand);color:#fff!important;box-shadow:0 10px 24px -10px rgba(237,25,24,.7)}
.sd-btn-primary:hover{box-shadow:0 16px 30px -10px rgba(237,25,24,.8)}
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
.sd-spot:before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(237,25,24,.11),transparent 70%);opacity:0;transition:opacity .35s;z-index:-1;pointer-events:none}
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
.sd-step:hover .sd-step-icon{background:var(--brand);color:#fff;border-color:var(--brand);transform:translateY(-6px) scale(1.06);box-shadow:0 18px 28px -14px rgba(237,25,24,.7)}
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

  const words = service.title.split(" ");
  const loop = [...service.capabilities, ...service.capabilities];

  return (
    <div className={`sd ${font.className}`}>
      <style>{css}</style>
      <ScrollProgress />

      {/* Hero */}
      <section className="sd-hero">
        <span className="sd-blob a" />
        <span className="sd-blob b" />
        <span className="sd-blob c" />
        <div className="sd-wrap">
          <Container>
            <nav className="sd-crumb" aria-label="Breadcrumb">
              <Link href="/services">
                <ArrowLeft size={15} />
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <b>{service.title}</b>
            </nav>

            <div className="sd-hero-grid">
              <div>
                <div className="sd-pill">
                  <span className="sd-dot" />
                  Roacs engineering practice
                </div>
                <h1 aria-label={service.title}>
                  {words.map((w, i) => (
                    <span className="sd-w" key={i} aria-hidden="true">
                      <span style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{w}</span>
                    </span>
                  ))}
                </h1>
                <p className="sd-lead">{service.shortDescription}</p>
                <div className="sd-actions">
                  <Magnetic>
                    <Link href="/contact" className="sd-btn sd-btn-primary">
                      Talk to our team <ArrowRight size={17} />
                    </Link>
                  </Magnetic>
                  <a href="#deliverables" className="sd-btn sd-btn-ghost">
                    See what you get
                  </a>
                </div>
              </div>

              <div className="sd-media">
                <Tilt>
                <div className="sd-media-frame">
                  <Parallax>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 960px) 100vw, 560px"
                      style={{ objectFit: "cover" }}
                      priority
                    />
                  </Parallax>
                </div>
                </Tilt>
                <div className="sd-glance">
                  <div>
                    <CountUp to={service.features.length} />
                    <span>Core features</span>
                  </div>
                  <div>
                    <CountUp to={service.capabilities.length} />
                    <span>Capabilities</span>
                  </div>
                  <div>
                    <CountUp to={service.deliverables.length} />
                    <span>Deliverables</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Capability marquee */}
      <div className="sd-marquee" aria-hidden="true">
        <div className="sd-track">
          {loop.map((c, i) => (
            <span className="sd-mq" key={i}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Sticky tabs with scroll-spy */}
      <div className="sd-tabs">
        <Container>
          <SectionTabs items={tabs} />
        </Container>
      </div>

      {/* Body */}
      <section className="sd-body">
        <Container>
          <div className="sd-layout">
            <div style={{ minWidth: 0 }}>
              <div id="overview" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">Overview</p>
                  <h2 className="sd-h2">What this practice delivers</h2>
                  <p className="sd-overview">{service.fullDescription}</p>
                </Reveal>
              </div>

              <div id="features" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">Features</p>
                  <h2 className="sd-h2">Built into every engagement</h2>
                </Reveal>
                <div className="sd-features">
                  {service.features.map((feat, idx) => (
                    <Reveal key={idx} delay={(idx % 2) * 80 + Math.floor(idx / 2) * 70}>
                      <div className="sd-feature">
                        <span className="sd-tick">
                          <Check size={15} strokeWidth={3} />
                        </span>
                        <span>{feat}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div id="capabilities" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">Capabilities</p>
                  <h2 className="sd-h2">Where our engineers go deep</h2>
                </Reveal>
                <div className="sd-chips">
                  {service.capabilities.map((cap, idx) => (
                    <Reveal key={idx} delay={idx * 55} variant="fade">
                      <span className="sd-chip" style={{ display: "inline-block" }}>
                        {cap}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div id="deliverables" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">Deliverables</p>
                  <h2 className="sd-h2">What you receive</h2>
                </Reveal>
                <div className="sd-deliv">
                  {service.deliverables.map((deliv, idx) => (
                    <Reveal key={idx} delay={idx * 90} variant="left">
                      <div className="sd-deliv-row">
                        <span className="sd-deliv-ic">
                          <FileCheck2 size={19} />
                        </span>
                        <span>{deliv}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <p className="sd-deliv-note">
                  Everything is documented, tested and handed over with version control and audit logs.
                </p>
              </div>

              <div id="process" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">How we deliver</p>
                  <h2 className="sd-h2">Four stages from brief to production</h2>
                </Reveal>
                <Reveal variant="fade">
                  <ProcessExplorer stages={stages} />
                </Reveal>
              </div>

              <div id="faq" className="sd-section">
                <Reveal>
                  <p className="sd-kicker in">FAQ</p>
                  <h2 className="sd-h2">Questions we hear most</h2>
                </Reveal>
                <Reveal>
                  <Faq items={faqs} />
                </Reveal>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="sd-side">
              <Reveal variant="fade">
                <Spotlight className="sd-card">
                  <h3>Our services</h3>
                  <nav className="sd-nav" aria-label="All services">
                    {servicesData.map((s) => {
                      const isActive = s.slug === service.slug;
                      return (
                        <Link
                          key={s.id}
                          href={`/services/${s.slug}`}
                          className={`sd-nav-item ${isActive ? "active" : ""}`}
                          aria-current={isActive ? "page" : undefined}
                        >
                          <span>{s.title}</span>
                          <ArrowUpRight size={17} style={{ flexShrink: 0 }} />
                        </Link>
                      );
                    })}
                  </nav>
                </Spotlight>
              </Reveal>

              <Reveal variant="fade" delay={150}>
                <Spotlight className="sd-card sd-help">
                  <h3>Have a project in mind?</h3>
                  <p>Share your scope and timeline. A senior engineer will reply within one business day.</p>
                  <Link href="/contact" className="sd-btn sd-btn-primary">
                    <Mail size={17} /> Contact us
                  </Link>
                </Spotlight>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {/* Why Roacs */}
      <section className="sd-why">
        <Container>
          <Reveal>
            <p className="sd-kicker in">Why Roacs</p>
            <h2 className="sd-h2">Engineering you can put your name to</h2>
          </Reveal>
          <div className="sd-why-grid">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={idx * 120}>
                  <Spotlight className="sd-why-card">
                    <span className="sd-why-ic">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Related services */}
      <section className="sd-rel">
        <Container>
          <Reveal>
            <p className="sd-kicker in">Keep exploring</p>
            <h2 className="sd-h2">More from our practice</h2>
          </Reveal>
          <div className="sd-rel-grid">
            {servicesData
              .filter((s) => s.slug !== service.slug)
              .slice(0, 3)
              .map((s, idx) => (
                <Reveal key={s.id} delay={idx * 120}>
                  <Link href={`/services/${s.slug}`} className="sd-rel-card">
                    <div className="sd-rel-img">
                      <Image src={s.image} alt={s.title} fill sizes="(max-width: 760px) 100vw, 360px" style={{ objectFit: "cover" }} />
                    </div>
                    <div className="sd-rel-body">
                      <h3>{s.title}</h3>
                      <p>{s.shortDescription}</p>
                      <span className="sd-rel-go">
                        Explore <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </Container>
      </section>

      {/* Closing band */}
      <section className="sd-close">
        <Container>
          <Reveal>
            <div className="sd-close-box">
              <span className="sd-blob a" />
              <span className="sd-blob b" />
              <div>
                <h2>Ready to start with {service.title}?</h2>
                <p>Tell us what you are building and we will propose an approach, team and timeline.</p>
              </div>
              <Link href="/contact" className="sd-btn sd-btn-primary">
                Start a conversation <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}