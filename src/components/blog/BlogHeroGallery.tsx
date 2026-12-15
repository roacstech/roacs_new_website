"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import "./BlogHeroGallery.css";

interface GalleryCard {
  id: string;
  image: string;
  category: string;
  title: string;
}

const GALLERY_CARDS: GalleryCard[] = [
  { id: "b0", image: "/images/blog/insight-1-hd.jpg", category: "Custom Web", title: "Custom Web Applications Built for Scale" },
  { id: "b1", image: "/images/blog/insight-2-hd.jpg", category: "Applied AI", title: "Connecting LLMs to Your Production Stack" },
  { id: "b2", image: "/images/blog/insight-3-hd.jpg", category: "Cloud Solutions", title: "Elastic Cloud Platforms & Latency Control" },
  { id: "b3", image: "/images/blog/blog-4.jpg", category: "Web Security", title: "Defense-in-Depth for Modern Web Apps" },
  { id: "b4", image: "/images/blog/blog-5.jpg", category: "DevOps & CI/CD", title: "Automated Delivery Pipelines" },
  { id: "b5", image: "/images/blog/blog-6.jpg", category: "IT Consultancy", title: "Avoiding Costly Architecture Pitfalls" },
  { id: "b6", image: "/images/services/ai-solutions.jpg", category: "AI Systems", title: "Intelligent Automation in Enterprise Ops" },
  { id: "b7", image: "/images/services/cloud-devops.jpg", category: "Kubernetes", title: "Containerized Microservices at Scale" },
  { id: "b8", image: "/images/case-studies/cs-enterprise.jpg", category: "Case Study", title: "Enterprise Digital Transformation" },
  { id: "b9", image: "/images/services/api-microservices.jpg", category: "APIs", title: "High-Throughput System Integration" },
  { id: "b10", image: "/images/case-studies/cs-logistics.jpg", category: "Logistics", title: "Real-Time Fleet & Supply Automation" },
  { id: "b11", image: "/images/services/cybersecurity.jpg", category: "Security", title: "Zero-Trust Cloud Governance" },
];

export function BlogHeroGallery() {
  const mainRef = useRef<HTMLDivElement>(null);
  const boxesRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLDivElement>(null);
  const [zoomedCard, setZoomedCard] = useState<GalleryCard | null>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    const boxesEl = boxesRef.current;
    const closeEl = closeRef.current;
    if (!mainEl || !boxesEl || !closeEl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = "ontouchstart" in window;

    let currentImg: HTMLDivElement | null = null;
    const currentImgProps = { x: 0, y: 0 };
    let isZooming = false;
    const mouse = { x: isTouch ? window.innerWidth - 50 : mainEl.clientWidth / 2, y: isTouch ? 60 : mainEl.clientHeight / 2 };
    let delayedPlay: gsap.core.Tween | null = null;

    const boxNodes = Array.from(boxesEl.querySelectorAll<HTMLDivElement>(".blog-hero-photoBox"));
    const timelines = new Map<HTMLDivElement, gsap.core.Timeline>();

    const ctx = gsap.context(() => {
      let column = -1;

      boxNodes.forEach((b, i) => {
        if (i % 4 === 0) column++;
        b.dataset.col = `pb-col${column}`;

        gsap.set(b, {
          x: [60, 280, 500][column],
          width: 400,
          height: 640,
          borderRadius: 20,
          scale: 0.5,
          zIndex: 1,
          opacity: 1,
        });

        const tl = gsap
          .timeline({ paused: true, repeat: -1 })
          .fromTo(
            b,
            { y: [-575, 800, 800][column], rotation: -0.05 },
            {
              duration: [40, 35, 26][column],
              y: [800, -575, -575][column],
              rotation: 0.05,
              ease: "none",
            }
          )
          .progress((i % 4) / 4);

        timelines.set(b, tl);
      });

      const pauseBoxes = (target: HTMLDivElement) => {
        const colClass = target.dataset.col;
        boxNodes.forEach((box) => {
          if (box.dataset.col === colClass) {
            const tl = timelines.get(box);
            if (tl) gsap.to(tl, { timeScale: 0, ease: "sine", overwrite: true });
          }
        });
      };

      const playBoxes = () => {
        if (prefersReducedMotion) return;
        boxNodes.forEach((box) => {
          const tl = timelines.get(box);
          if (tl) {
            tl.play();
            gsap.to(tl, { duration: 0.4, timeScale: 1, ease: "sine.in", overwrite: true });
          }
        });
      };

      const closeZoom = () => {
        if (!currentImg || isZooming) return;
        isZooming = true;
        gsap.delayedCall(0.8, () => {
          isZooming = false;
        });

        const target = currentImg;
        currentImg = null;
        setZoomedCard(null);

        gsap
          .timeline({ defaults: { ease: "expo.inOut" } })
          .to(closeEl, { duration: 0.1, autoAlpha: 0, overwrite: true }, 0)
          .to(
            boxesEl,
            {
              duration: 0.5,
              scale: 1,
              left: "75%",
              width: 1200,
              rotationX: 14,
              rotationY: -15,
              rotationZ: 10,
              overwrite: true,
            },
            0
          )
          .to(boxNodes, { duration: 0.6, opacity: 1, ease: "power4.inOut" }, 0)
          .to(
            target,
            {
              duration: 0.6,
              width: 400,
              height: 640,
              borderRadius: 20,
              x: currentImgProps.x,
              y: currentImgProps.y,
              scale: 0.5,
              rotation: 0,
              zIndex: 1,
            },
            0
          )
          .add(playBoxes, 0.65);
      };

      // Intro setup matching reference choreography
      gsap
        .timeline({ onStart: playBoxes })
        .set(mainEl, { perspective: 800 })
        .set(boxNodes, { opacity: 1, cursor: "pointer" })
        .set(boxesEl, {
          left: "75%",
          xPercent: -50,
          width: 1200,
          rotationX: 14,
          rotationY: -15,
          rotationZ: 10,
        })
        .set(closeEl, { autoAlpha: 0, width: 60, height: 60, pointerEvents: "none" })
        .fromTo(mainEl, { autoAlpha: 0 }, { duration: 0.6, ease: "power2.inOut", autoAlpha: 1 }, 0.1);

      const handleEnter = (e: Event) => {
        const target = e.currentTarget as HTMLDivElement;
        if (currentImg) return;
        if (delayedPlay) delayedPlay.kill();
        pauseBoxes(target);
        gsap.to(boxNodes, {
          duration: 0.2,
          overwrite: "auto",
          opacity: (_i, el) => (el === target ? 1 : 0.33),
        });
        gsap.fromTo(target, { zIndex: 100 }, { duration: 0.2, scale: 0.62, overwrite: "auto", ease: "power3" });
      };

      const handleLeave = (e: Event) => {
        const target = e.currentTarget as HTMLDivElement;
        if (currentImg) return;
        if (Number(gsap.getProperty(target, "scale")) > 0.62) {
          delayedPlay = gsap.delayedCall(0.3, playBoxes);
        } else {
          playBoxes();
        }
        gsap
          .timeline()
          .set(target, { zIndex: 1 })
          .to(target, { duration: 0.3, scale: 0.5, overwrite: "auto", ease: "expo" }, 0)
          .to(boxNodes, { duration: 0.5, opacity: 1, ease: "power2.inOut" }, 0);
      };

      const handleClick = (e: Event) => {
        const target = e.currentTarget as HTMLDivElement;
        if (isZooming) return;

        if (currentImg) {
          closeZoom();
          return;
        }

        isZooming = true;
        gsap.delayedCall(0.8, () => {
          isZooming = false;
        });

        pauseBoxes(target);
        currentImg = target;
        currentImgProps.x = Number(gsap.getProperty(target, "x"));
        currentImgProps.y = Number(gsap.getProperty(target, "y"));

        const cardIdx = Number(target.dataset.idx);
        setZoomedCard(GALLERY_CARDS[cardIdx] ?? null);

        gsap
          .timeline({ defaults: { duration: 0.6, ease: "expo.inOut" } })
          .set(target, { zIndex: 100 })
          .fromTo(
            closeEl,
            { x: mouse.x, y: mouse.y, background: "rgba(0,0,0,0)" },
            { autoAlpha: 1, duration: 0.3, ease: "power3.inOut" },
            0
          )
          .to(boxNodes, { opacity: 0 }, 0)
          .to(target, { width: "100%", height: "100%", borderRadius: 0, x: 0, top: 0, y: 0, scale: 1, opacity: 1 }, 0)
          .to(boxesEl, { duration: 0.5, left: "50%", width: "100%", rotationX: 0, rotationY: 0, rotationZ: 0 }, 0.15)
          .to(boxesEl, { duration: 5, scale: 1.06, rotation: 0.05, ease: "none" }, 0.65);
      };

      const handleMouseMove = (e: MouseEvent) => {
        const rect = mainEl.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        if (currentImg) {
          gsap.to(closeEl, { duration: 0.1, x: mouse.x, y: mouse.y, overwrite: "auto" });
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && currentImg) closeZoom();
      };

      boxNodes.forEach((b) => {
        b.addEventListener("mouseenter", handleEnter);
        b.addEventListener("mouseleave", handleLeave);
        b.addEventListener("click", handleClick);
      });

      if (!isTouch) {
        mainEl.addEventListener("mousemove", handleMouseMove);
      }
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        boxNodes.forEach((b) => {
          b.removeEventListener("mouseenter", handleEnter);
          b.removeEventListener("mouseleave", handleLeave);
          b.removeEventListener("click", handleClick);
        });
        if (!isTouch) {
          mainEl.removeEventListener("mousemove", handleMouseMove);
        }
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={mainRef}
      className={`blog-hero-main${zoomedCard ? " is-zoomed" : ""}`}
      aria-label="Engineering Blog Gallery Hero"
    >
      <div ref={boxesRef} className="blog-hero-boxes">
        {GALLERY_CARDS.map((card, idx) => (
          <div
            key={card.id}
            id={card.id}
            data-idx={idx}
            className="blog-hero-photoBox"
            style={{ backgroundImage: `url(${card.image})` }}
            role="button"
            tabIndex={0}
            aria-label={`Preview ${card.title}`}
          />
        ))}
      </div>

      <div className="blog-hero-scrim" aria-hidden="true" />

      <div className="blog-hero-copy">
        <div className="blog-hero-copy-inner">
          <nav className="blog-hero-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Blog</span>
          </nav>

          <p className="blog-hero-kicker">
            <span className="blog-hero-kicker-bar" aria-hidden="true" />
            <span>Engineering Blog</span>
          </p>

          <h1 className="blog-hero-title">Practical guides from our engineers.</h1>

          <p className="blog-hero-lead">
            Hands-on architecture notes, framework comparisons, and lessons learned building production software at scale.
          </p>

          <div className="blog-hero-actions">
            <a href="#all-insights" className="blog-hero-btn-primary">
              <span>Browse Articles</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <Link href="/insights" className="blog-hero-btn-secondary">
              <span>View Strategic Insights</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <p className="blog-hero-hint">Hover a column to pause · Click any visual to expand</p>
        </div>
      </div>

      {zoomedCard && (
        <div className="blog-hero-caption" aria-live="polite">
          <p className="blog-hero-caption-cat">{zoomedCard.category}</p>
          <p className="blog-hero-caption-title">{zoomedCard.title}</p>
        </div>
      )}

      <div ref={closeRef} className="blog-hero-close" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="none" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="30" fill="#000" opacity="0.4" />
          <path d="M15,16L45,46 M45,16L15,46" stroke="#000" strokeWidth="3.5" opacity="0.5" />
          <path d="M15,15L45,45 M45,15L15,45" stroke="#fff" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
}
