"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  BLOGS_PAGE_TRANSLATIONS,
  localizeBlogCategory,
} from "@/lib/translations/blogsPage";
import type { DbBlogPost } from "@/lib/content/blogs";
import "./BlogHeroSlider.css";

interface BlogSlide {
  title: string;
  description: string;
  image: string;
}

export function BlogHeroSlider({ posts }: { posts: DbBlogPost[] }) {
  const { locale } = useLanguage();
  const heroT = BLOGS_PAGE_TRANSLATIONS[locale].heroSlider;
  const BLOG_SLIDES = useMemo<BlogSlide[]>(
    () =>
      posts.slice(0, 5).map((p) => {
        const locTr = p.translations?.[locale];
        const tr = locTr ?? p.translations?.en;
        const cat = locTr?.category
          ? localizeBlogCategory(locTr.category, locale, p.category)
          : localizeBlogCategory(p.category, locale);
        return {
          title: cat || tr?.title || p.title,
          description: tr?.subtitle || p.subtitle || tr?.title || p.title,
          image: p.image,
        };
      }),
    [locale, posts]
  );
  const slidesRef = useRef<BlogSlide[]>(BLOG_SLIDES);
  const sliderRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const mainImgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    currentSlide: 1,
    isAnimating: false,
    scrollAllowed: true,
    lastScrollTime: 0,
  });

  const animateSlide = useCallback((direction: "down" | "up") => {
    const bgLayer = bgLayerRef.current;
    const mainImgContainer = mainImgRef.current;
    const titleContainer = titleRef.current;
    const descContainer = descRef.current;
    const counterContainer = countRef.current;
    const state = stateRef.current;

    if (
      !bgLayer ||
      !mainImgContainer ||
      !titleContainer ||
      !descContainer ||
      !counterContainer ||
      state.isAnimating ||
      !state.scrollAllowed
    ) {
      return;
    }

    state.isAnimating = true;
    state.scrollAllowed = false;

    const totalSlides = slidesRef.current.length;
    const currentBgSlide = bgLayer.querySelector<HTMLDivElement>(".bhs-slide");
    const currentMainWrapper = mainImgContainer.querySelector<HTMLDivElement>(".bhs-main-img-wrapper");
    const currentTitle = titleContainer.querySelector<HTMLHeadingElement>("h1");
    const currentDesc = descContainer.querySelector<HTMLParagraphElement>("p");
    const currentCounter = counterContainer.querySelector<HTMLParagraphElement>("p");

    if (direction === "down") {
      state.currentSlide = state.currentSlide === totalSlides ? 1 : state.currentSlide + 1;
    } else {
      state.currentSlide = state.currentSlide === 1 ? totalSlides : state.currentSlide - 1;
    }

    const slideData = slidesRef.current[state.currentSlide - 1];

    // New background slide
    const newSlide = document.createElement("div");
    newSlide.className = "bhs-slide";
    const newSlideBg = document.createElement("div");
    newSlideBg.className = "bhs-slide-bg-img";
    const newBgImg = document.createElement("img");
    newBgImg.src = slideData.image;
    newBgImg.alt = "";
    newSlideBg.appendChild(newBgImg);
    newSlide.appendChild(newSlideBg);
    newSlideBg.style.clipPath =
      direction === "down"
        ? "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
        : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";

    // New foreground framed image
    const newMainWrapper = document.createElement("div");
    newMainWrapper.className = "bhs-main-img-wrapper";
    const newMainImg = document.createElement("img");
    newMainImg.src = slideData.image;
    newMainImg.alt = `${slideData.title} — ${slideData.description}`;
    newMainWrapper.appendChild(newMainImg);
    newMainWrapper.style.clipPath =
      direction === "down"
        ? "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)"
        : "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)";

    // New text elements
    const newTitle = document.createElement("h1");
    newTitle.textContent = slideData.title;
    gsap.set(newTitle, { yPercent: direction === "down" ? 115 : -115 });

    const newDesc = document.createElement("p");
    newDesc.textContent = slideData.description;
    gsap.set(newDesc, { yPercent: direction === "down" ? 115 : -115 });

    const newCounter = document.createElement("p");
    newCounter.textContent = String(state.currentSlide);
    gsap.set(newCounter, { y: direction === "down" ? 20 : -20 });

    bgLayer.appendChild(newSlide);
    mainImgContainer.appendChild(newMainWrapper);
    titleContainer.appendChild(newTitle);
    descContainer.appendChild(newDesc);
    counterContainer.appendChild(newCounter);

    gsap.set(newMainImg, { y: direction === "down" ? "-50%" : "50%" });

    const ease = CustomEase.create("blogWipe", ".87, 0, .13, 1");

    const tl = gsap.timeline({
      onComplete: () => {
        currentBgSlide?.remove();
        currentMainWrapper?.remove();
        currentTitle?.remove();
        currentDesc?.remove();
        currentCounter?.remove();

        state.isAnimating = false;
        window.setTimeout(() => {
          state.scrollAllowed = true;
          state.lastScrollTime = Date.now();
        }, 100);
      },
    });

    tl.to(
      newSlideBg,
      {
        clipPath:
          direction === "down"
            ? "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)"
            : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.25,
        ease,
      },
      0
    )
      .to(
        newMainWrapper,
        {
          clipPath:
            direction === "down"
              ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
              : "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
          duration: 1.25,
          ease,
        },
        0
      )
      .to(newMainImg, { y: 0, duration: 1.25, ease }, 0)
      .to(newTitle, { yPercent: 0, duration: 1.25, ease }, 0)
      .to(newDesc, { yPercent: 0, duration: 1.25, ease }, 0)
      .to(newCounter, { y: 0, duration: 1.25, ease }, 0);

    if (currentBgSlide) {
      const oldBgImg = currentBgSlide.querySelector("img");
      if (oldBgImg) {
        tl.to(oldBgImg, { scale: 1.65, duration: 1.25, ease }, 0);
      }
    }
    if (currentMainWrapper) {
      const oldMainImg = currentMainWrapper.querySelector("img");
      if (oldMainImg) {
        tl.to(oldMainImg, { y: direction === "down" ? "50%" : "-50%", duration: 1.25, ease }, 0);
      }
    }
    if (currentTitle) {
      tl.to(currentTitle, { yPercent: direction === "down" ? -115 : 115, duration: 1.25, ease }, 0);
    }
    if (currentDesc) {
      tl.to(currentDesc, { yPercent: direction === "down" ? -115 : 115, duration: 1.25, ease }, 0);
    }
    if (currentCounter) {
      tl.to(currentCounter, { y: direction === "down" ? -20 : 20, duration: 1.25, ease }, 0);
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(CustomEase);

    // Preload all slide images for instant wipe transitions
    BLOG_SLIDES.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.image;
    });

    const el = sliderRef.current;
    if (!el) return;

    const handleScroll = (direction: "down" | "up") => {
      const state = stateRef.current;
      const now = Date.now();
      if (state.isAnimating || !state.scrollAllowed) return;
      if (now - state.lastScrollTime < 900) return;
      state.lastScrollTime = now;
      animateSlide(direction);
    };

    const onWheel = (e: WheelEvent) => {
      const state = stateRef.current;
      const totalSlides = slidesRef.current.length;
      const direction = e.deltaY > 0 ? "down" : "up";
      const rect = el.getBoundingClientRect();
      const isPinnedAtTop = Math.abs(rect.top - 70) <= 6;

      // If page is scrolled past the hero, let normal scrolling happen
      if (!isPinnedAtTop) return;

      // Allow normal page scroll down once on the last slide (and not animating)
      if (direction === "down" && state.currentSlide === totalSlides && !state.isAnimating) {
        return;
      }

      // Allow normal page scroll up once on the first slide (and not animating)
      if (direction === "up" && state.currentSlide === 1 && !state.isAnimating) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      handleScroll(direction);
    };

    let touchStartY = 0;
    let isTouchActive = false;

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      isTouchActive = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isTouchActive || stateRef.current.isAnimating || !stateRef.current.scrollAllowed) return;
      const diff = touchStartY - e.touches[0].clientY;
      if (Math.abs(diff) > 12) {
        const direction = diff > 0 ? "down" : "up";
        const state = stateRef.current;
        const totalSlides = slidesRef.current.length;
        const rect = el.getBoundingClientRect();
        const isPinnedAtTop = Math.abs(rect.top - 70) <= 6;

        if (!isPinnedAtTop) return;
        if (direction === "down" && state.currentSlide === totalSlides) return;
        if (direction === "up" && state.currentSlide === 1) return;

        e.preventDefault();
        isTouchActive = false;
        handleScroll(direction);
      }
    };

    const onTouchEnd = () => {
      isTouchActive = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        handleScroll("down");
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        handleScroll("up");
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false, capture: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      el.removeEventListener("wheel", onWheel, { capture: true });
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [animateSlide, BLOG_SLIDES]);

  // Sync active DOM slide text whenever locale or posts change (even after GSAP slide transitions)
  useEffect(() => {
    slidesRef.current = BLOG_SLIDES;
    const activeSlide = BLOG_SLIDES[stateRef.current.currentSlide - 1];
    if (!activeSlide) return;

    const titles = titleRef.current?.querySelectorAll("h1");
    const activeTitle = titles?.[titles.length - 1];
    if (activeTitle) activeTitle.textContent = activeSlide.title;

    const descs = descRef.current?.querySelectorAll("p");
    const activeDesc = descs?.[descs.length - 1];
    if (activeDesc) activeDesc.textContent = activeSlide.description;

    const mainImgs = mainImgRef.current?.querySelectorAll("img");
    const activeMainImg = mainImgs?.[mainImgs.length - 1];
    if (activeMainImg) {
      activeMainImg.alt = `${activeSlide.title} — ${activeSlide.description}`;
    }
  }, [BLOG_SLIDES]);

  const first = BLOG_SLIDES[0];
  if (!first) return null;

  return (
    <div className="bhs-sticky-wrap">
      <section ref={sliderRef} className="bhs-slider" aria-label={heroT.sectionAriaLabel}>
      {/* Background image wipe stack */}
      <div ref={bgLayerRef} style={{ position: "absolute", inset: 0 }}>
        <div className="bhs-slide">
          <div className="bhs-slide-bg-img">
            <img src={first.image} alt={`${first.title} background`} />
          </div>
        </div>
      </div>

      {/* Centered framed foreground image */}
      <div ref={mainImgRef} className="bhs-main-img">
        <div className="bhs-main-img-wrapper">
          <img src={first.image} alt={`${first.title} — ${first.description}`} />
        </div>
      </div>

      {/* Left-aligned title & subtitle */}
      <div className="bhs-copy">
        <div ref={titleRef} className="bhs-title">
          <h1>{first.title}</h1>
        </div>
        <div ref={descRef} className="bhs-description">
          <p>{first.description}</p>
        </div>
      </div>

      {/* Bottom label, arrow controls & animated counter */}
      <div className="bhs-footer">
        <a
          href="#all-articles"
          className="bhs-footer-label"
          style={{ textDecoration: "none" }}
        >
          {heroT.allArticlesLabel}
        </a>

        <div className="bhs-footer-right">
          <div className="bhs-arrows">
            <button
              type="button"
              className="bhs-arrow-btn"
              onClick={() => animateSlide("up")}
              aria-label={heroT.prevSlideLabel}
            >
              <ChevronUp size={16} />
            </button>
            <button
              type="button"
              className="bhs-arrow-btn"
              onClick={() => animateSlide("down")}
              aria-label={heroT.nextSlideLabel}
            >
              <ChevronDown size={16} />
            </button>
          </div>

          <div className="bhs-slider-counter" aria-live="polite">
            <div ref={countRef} className="bhs-count">
              <p>1</p>
            </div>
            <p>/</p>
            <p>{BLOG_SLIDES.length}</p>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
