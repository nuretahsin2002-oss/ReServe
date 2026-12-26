import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ASSETS,
  CatalogProduct,
  FlavorId,
  PlanId,
  PRODUCTS,
} from '../data/catalog';
import { AppRoute } from '../lib/router';
import { ProductImage } from './ProductImage';

const ITEM_COUNT = PRODUCTS.length;
const STEP_RAD = (Math.PI * 2) / ITEM_COUNT;

interface OrbitalHeroProps {
  onNavigate: (route: AppRoute) => void;
  onSelectPlanAndGo: (planId: PlanId, focusFlavor?: FlavorId) => void;
  onScrollToDetails: () => void;
}

export const OrbitalHero: React.FC<OrbitalHeroProps> = ({
  onNavigate,
  onSelectPlanAndGo,
  onScrollToDetails,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [dimensions, setDimensions] = useState({ width: 1080, height: 480 });
  const [angle, setAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const dragStartRef = useRef<{ x: number; startAngle: number } | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const updateSize = () => {
      setDimensions({
        width: node.clientWidth || 1080,
        height: node.clientHeight || 480,
      });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      if (y < 950 && !reducedMotionRef.current) {
        targetAngleRef.current += dy * 0.0024;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isPaused && !dragStartRef.current && !reducedMotionRef.current) {
        targetAngleRef.current += dt * 0.12;
      }

      const diff = targetAngleRef.current - currentAngleRef.current;
      currentAngleRef.current += diff * Math.min(1, dt * 8.5);
      setAngle(currentAngleRef.current);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused]);

  const activeIndex = (() => {
    let bestIdx = 0;
    let bestDepth = -Infinity;
    for (let i = 0; i < ITEM_COUNT; i++) {
      const theta = angle + Math.PI / 2 + i * STEP_RAD;
      const depth = Math.sin(theta);
      if (depth > bestDepth) {
        bestDepth = depth;
        bestIdx = i;
      }
    }
    return bestIdx;
  })();

  const activeItem = PRODUCTS[activeIndex];

  const focusIndex = (idx: number) => {
    const desiredMod = -idx * STEP_RAD;
    const current = targetAngleRef.current;
    const delta =
      (((desiredMod - current) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    targetAngleRef.current = current + delta;
  };

  const stepOrbit = (dir: -1 | 1) => {
    const nextIdx = (activeIndex + dir + ITEM_COUNT) % ITEM_COUNT;
    focusIndex(nextIdx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = { x: e.clientX, startAngle: targetAngleRef.current };
    setIsPaused(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    targetAngleRef.current = dragStartRef.current.startAngle + dx * 0.0052;
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetAngleRef.current -= delta * 0.003;
    }
  };

  const openActiveItem = (item: CatalogProduct) => {
    if (item.targetRoute === '/subscribe' && item.planId) {
      onSelectPlanAndGo(item.planId, item.flavorId);
    } else {
      onNavigate(item.targetRoute);
    }
  };

  const isMobile = dimensions.width < 640;
  const isTablet = dimensions.width >= 640 && dimensions.width < 1024;
  const radiusX = isMobile
    ? Math.max(122, dimensions.width * 0.37)
    : isTablet
      ? Math.min(320, dimensions.width * 0.39)
      : Math.min(460, dimensions.width * 0.4);
  const radiusY = isMobile ? 74 : isTablet ? 98 : 116;
  const cardWidth = isMobile ? 114 : isTablet ? 144 : 168;
  const cardHeight = isMobile ? 144 : isTablet ? 180 : 206;

  const formatNum = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B0D0C] text-[#FCFCFA] overflow-x-clip border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(52% 46% at 50% 48%, rgba(27,67,39,0.42) 0%, rgba(186,126,17,0.09) 42%, rgba(11,13,12,0) 76%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-10 sm:pb-14">
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9FB0A4]">
            Bashundhara R/A · IUB &amp; NSU · 10 Official Products
          </p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.03] tracking-tight font-semibold text-[#FCFCFA]">
            Hot bhuna khichuri in five kettle minutes.
          </h1>
          <p className="text-sm sm:text-base text-[#A7ACA8] max-w-xl mx-auto leading-relaxed">
            Drag, swipe, or scroll around the ReServe emblem to explore all four flavors, weekly boxes, monthly plans, and the 5 kg relief sack.
          </p>
        </div>

        {/* Central Orbital Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            dragStartRef.current = null;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative mt-6 sm:mt-8 h-[350px] sm:h-[440px] lg:h-[500px] w-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-pan-y"
          aria-label="Interactive rotating showcase of all 10 ReServe products"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[270px] h-[270px] sm:w-[440px] sm:h-[440px] lg:w-[540px] lg:h-[540px] rounded-full border border-dashed border-white/[0.12] orbit-ring-slow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[350px] h-[350px] sm:w-[580px] sm:h-[580px] lg:w-[780px] lg:h-[780px] rounded-full border border-white/[0.06] orbit-ring-reverse"
          />

          {/* Centerpiece: ReServe Seed-and-Leaf Logo */}
          <div
            className="relative z-20 w-[124px] h-[124px] sm:w-[190px] sm:h-[190px] lg:w-[222px] lg:h-[222px] rounded-full bg-[#FAF9F5] border border-white/70 flex flex-col items-center justify-center p-4 sm:p-7"
            style={{
              boxShadow:
                '0 0 0 10px rgba(255,255,255,0.04), 0 28px 80px rgba(0,0,0,0.65), 0 0 70px rgba(63,166,99,0.22)',
            }}
          >
            <img
              src={ASSETS.logo}
              alt="ReServe seed and leaf brand emblem"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain"
              draggable={false}
            />
            <span className="mt-2 sm:mt-3 font-mono text-[10px] sm:text-[11px] font-medium text-[#5C615B] tracking-wide">
              10 items · BD made
            </span>
          </div>

          {/* 10 Orbiting Round-Rolling Product Cards */}
          {PRODUCTS.map((item, idx) => {
            const theta = angle + Math.PI / 2 + idx * STEP_RAD;
            const x = Math.cos(theta) * radiusX;
            const y = Math.sin(theta) * radiusY;
            const depth = (Math.sin(theta) + 1) / 2;
            const scale = isMobile ? 0.6 + depth * 0.42 : 0.62 + depth * 0.44;
            const opacity = 0.22 + depth * 0.78;
            const zIndex = Math.round(10 + depth * 30);
            const tiltDeg = -Math.cos(theta) * 16;
            const isFront = idx === activeIndex;
            const displayPrice = item.salePriceBdt ?? item.priceBdt;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (isFront) {
                    openActiveItem(item);
                  } else {
                    focusIndex(idx);
                  }
                }}
                aria-label={`${item.name} — Tk ${displayPrice.toLocaleString()}`}
                className="absolute top-1/2 left-1/2 rounded-2xl border p-2 sm:p-3 text-left flex flex-col justify-between transition-[border-color,box-shadow,background-color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3FA663]"
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(900px) rotateY(${tiltDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex,
                  backgroundColor: isFront
                    ? 'rgba(24, 30, 26, 0.94)'
                    : 'rgba(18, 22, 19, 0.78)',
                  borderColor: isFront
                    ? 'rgba(63, 166, 99, 0.7)'
                    : 'rgba(255, 255, 255, 0.14)',
                  boxShadow: isFront
                    ? '0 24px 55px rgba(0,0,0,0.65), 0 0 28px rgba(63,166,99,0.18)'
                    : '0 14px 30px rgba(0,0,0,0.45)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono text-[#A7ACA8]">
                  <span className="tabular-nums">{formatNum(item.order)}</span>
                  <span className="font-semibold text-[#FCFCFA] tabular-nums">
                    Tk {displayPrice.toLocaleString()}
                  </span>
                </div>

                <div className="flex-1 min-h-0 my-1.5 rounded-xl bg-[#F4F1EA] p-2 flex items-center justify-center overflow-hidden">
                  <ProductImage
                    src={item.image}
                    alt={item.shortName}
                    fallbackTitle={item.shortName}
                    className="w-full h-full object-contain pointer-events-none"
                  />
                </div>

                <div className="space-y-0.5 min-w-0">
                  <p className="font-sans text-[10px] sm:text-xs font-semibold text-[#FCFCFA] truncate">
                    {item.shortName}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#9FB0A4] truncate">
                    {item.categoryLabel}
                  </p>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => stepOrbit(-1)}
            aria-label="Rotate previous item to front"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-[#FCFCFA] transition-colors absolute left-2 top-1/2 -translate-y-1/2 z-40 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepOrbit(1)}
            aria-label="Rotate next item to front"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-[#FCFCFA] transition-colors absolute right-2 top-1/2 -translate-y-1/2 z-40 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Dock: Focused Rolling Item Readout + Primary Action */}
        <div className="mt-4 sm:mt-6 bg-[#131715]/95 border border-white/12 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9FB0A4]">
              <span className="font-mono tabular-nums text-[#FCFCFA]">
                {formatNum(activeItem.order)} / {formatNum(ITEM_COUNT)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeItem.meta}</span>
              <span aria-hidden="true">·</span>
              {activeItem.salePriceBdt ? (
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <span className="line-through text-[#7E8580]">
                    Tk {activeItem.priceBdt.toLocaleString()}
                  </span>
                  <span className="font-semibold text-[#3FA663]">
                    Tk {activeItem.salePriceBdt.toLocaleString()}
                  </span>
                </span>
              ) : (
                <span className="font-mono font-semibold text-[#3FA663] tabular-nums">
                  Tk {activeItem.priceBdt.toLocaleString()}
                </span>
              )}
              <span aria-hidden="true">·</span>
              <span>Origin: {activeItem.origin}</span>
            </div>

            <h2 className="font-sans text-lg sm:text-2xl font-semibold text-[#FCFCFA]">
              {activeItem.name}
            </h2>

            <p className="text-sm text-[#A7ACA8] leading-relaxed">
              {activeItem.shortSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openActiveItem(activeItem)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B0D0C] bg-[#FCFCFA] hover:bg-[#EAE7DF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeItem.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onScrollToDetails}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#D2D6D3] hover:text-[#FCFCFA] border border-white/15 hover:border-white/35 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse All 10
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Quick Item Strip for All 10 Products */}
        <div
          className="mt-4 flex items-center justify-start gap-2 overflow-x-auto pb-1.5"
          aria-label="Jump to any of the 10 ReServe products"
        >
          {PRODUCTS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => focusIndex(idx)}
                className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B4327] border-[#3FA663]/60 text-[#FCFCFA]'
                    : 'bg-transparent border-white/12 text-[#9CA39E] hover:text-[#FCFCFA] hover:border-white/30'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5 opacity-75">
                  {formatNum(item.order)}
                </span>
                {item.shortName}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
