"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";

const alternatives = [
  { name: "Coffee", flaw: "Crash", accent: "from-amber-300/30 to-orange-500/10" },
  { name: "Energy Drinks", flaw: "Sugar", accent: "from-lime-300/25 to-cyan-500/10" },
  { name: "Pills", flaw: "Inconvenient", accent: "from-slate-200/25 to-violet-500/10" },
  { name: "Supplements", flaw: "Forgettable", accent: "from-rose-300/25 to-fuchsia-500/10" }
];

const dayMoments = [
  {
    time: "06:42",
    title: "Morning",
    copy: "A quiet start. One small ritual before the world gets loud.",
    tone: "from-cyan-200/28 via-white/8 to-transparent"
  },
  {
    time: "09:18",
    title: "Work",
    copy: "Desk open. Calendar full. Something cleaner than another cup.",
    tone: "from-violet-300/28 via-cyan-200/8 to-transparent"
  },
  {
    time: "14:06",
    title: "Study",
    copy: "Deep focus without turning the moment into a production.",
    tone: "from-blue-300/24 via-violet-300/10 to-transparent"
  },
  {
    time: "18:31",
    title: "Training",
    copy: "Pocketable momentum before the next rep, lap, pitch, or set.",
    tone: "from-rose-300/26 via-orange-200/8 to-transparent"
  },
  {
    time: "23:09",
    title: "Creating",
    copy: "Late ideas. Clean interface. A daily object with more intent.",
    tone: "from-fuchsia-300/24 via-cyan-200/8 to-transparent"
  }
];

const features = [
  {
    title: "Focus",
    copy: "Designed for the rituals before deep work, study, and creative flow."
  },
  {
    title: "Energy",
    copy: "A familiar format for moments when you want momentum without ceremony."
  },
  {
    title: "Performance",
    copy: "Small enough for a pocket, intentional enough to become part of the routine."
  },
  {
    title: "Convenience",
    copy: "No shaker. No can. No capsule case. Just gum, redesigned for modern humans."
  },
  {
    title: "Freshness",
    copy: "The everyday cue that makes the experience feel effortless and repeatable."
  }
];

const signupLocations = [
  "Montreal",
  "London",
  "Los Angeles",
  "Berlin",
  "Tokyo",
  "New York",
  "Copenhagen"
];

const futureProducts = [
  { name: "Focus", hint: "01", gradient: "from-cyan-200/70 to-violet-400/40" },
  { name: "Glow", hint: "02", gradient: "from-fuchsia-200/70 to-rose-400/40" },
  { name: "Recover", hint: "03", gradient: "from-emerald-200/70 to-cyan-400/40" },
  { name: "Energy", hint: "04", gradient: "from-amber-200/70 to-orange-400/40" }
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const lines = useMemo(
    () => ["Reimagining gum...", "Loading the future...", "Preparing your ritual..."],
    []
  );

  useEffect(() => {
    const textTimer = window.setInterval(() => {
      setTextIndex((index) => (index + 1) % lines.length);
    }, 620);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 1800);

    return () => {
      window.clearInterval(textTimer);
      window.clearTimeout(hideTimer);
    };
  }, [lines.length]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          aria-label="Loading SomeGum"
          className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[#050507]"
          exit={{ opacity: 0, scale: 1.03, filter: "blur(18px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute h-[34rem] w-[34rem] rounded-full opacity-70 blur-3xl orbital-gradient"
            animate={{ rotate: 360, scale: [0.88, 1.08, 0.88] }}
            transition={{ rotate: { duration: 9, repeat: Infinity, ease: "linear" }, scale: { duration: 2.8, repeat: Infinity } }}
          />
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              className="mb-7 grid h-24 w-24 place-items-center rounded-[2rem] border border-white/15 bg-white/[0.06] shadow-[0_0_90px_rgba(169,255,242,0.28)] backdrop-blur-2xl"
              initial={{ opacity: 0, y: 18, rotateX: 60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="text-4xl font-semibold tracking-[-0.12em]"
                animate={{ letterSpacing: ["-0.16em", "-0.06em", "-0.12em"] }}
                transition={{ duration: 1.7, repeat: Infinity, repeatDelay: 0.2 }}
              >
                SG
              </motion.span>
            </motion.div>
            <motion.p
              className="text-xs font-medium uppercase tracking-[0.46em] text-white/48"
              key={lines[textIndex]}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {lines[textIndex]}
            </motion.p>
            <div className="mt-7 h-px w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CursorLighting() {
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--spotlight-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--spotlight-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return null;
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const particleCount = reduceMotion ? 34 : 96;
    const particles = Array.from({ length: particleCount }, (_, index) => ({
      x: (index * 137.5) % 1000,
      y: (index * 211.7) % 1000,
      radius: 0.65 + (index % 5) * 0.23,
      speed: 0.16 + (index % 7) * 0.035,
      drift: (index % 2 === 0 ? 1 : -1) * (0.12 + (index % 11) * 0.012),
      opacity: 0.16 + (index % 6) * 0.035
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        if (!reduceMotion) {
          particle.y -= particle.speed;
          particle.x += Math.sin((particle.y + index * 15) * 0.01) * particle.drift;
          if (particle.y < -20) particle.y = height + 20;
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
        }

        const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
        const boost = Math.max(0, 1 - distance / 220);
        context.beginPath();
        context.fillStyle = `rgba(${boost > 0.2 ? "169, 255, 242" : "255, 255, 255"}, ${particle.opacity + boost * 0.34})`;
        context.arc(particle.x, particle.y, particle.radius + boost * 1.6, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    resize();
    particles.forEach((particle) => {
      particle.x = Math.random() * width;
      particle.y = Math.random() * height;
    });
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] opacity-70" />;
}

function MagneticButton({
  children,
  href,
  variant = "primary",
  type = "button",
  onClick
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const x = useSpring(0, { stiffness: 280, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 280, damping: 18, mass: 0.4 });

  const baseClass = cn(
    "magnetic-button group inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-[-0.01em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]",
    variant === "primary" &&
      "bg-white text-black shadow-[0_0_42px_rgba(255,255,255,0.18)] hover:bg-cyan-100",
    variant === "secondary" &&
      "border border-white/15 bg-white/[0.055] text-white backdrop-blur-xl hover:border-white/30 hover:bg-white/[0.095]",
    variant === "ghost" && "text-white/70 hover:text-white"
  );

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    element.style.setProperty("--mx", `${localX}px`);
    element.style.setProperty("--my", `${localY}px`);
    x.set((localX - rect.width / 2) * 0.18);
    y.set((localY - rect.height / 2) * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <motion.span style={{ x, y }} className="relative z-10 inline-flex items-center gap-2">
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
        →
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.985 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={baseClass}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.985 }}
    >
      {content}
    </motion.button>
  );
}

function Header() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-40 px-4 py-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.75, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-2xl"
        aria-label="Primary navigation"
      >
        <a href="#top" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-black tracking-[-0.12em] text-black">
            SG
          </span>
          <span className="text-sm font-semibold tracking-[-0.02em] text-white">SomeGum</span>
        </a>
        <div className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.22em] text-white/48 md:flex">
          <a className="transition-colors hover:text-white" href="#ritual">
            Ritual
          </a>
          <a className="transition-colors hover:text-white" href="#product">
            Product
          </a>
          <a className="transition-colors hover:text-white" href="#waitlist">
            Waitlist
          </a>
        </div>
        <a
          href="#waitlist"
          className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-white/25 hover:text-white"
        >
          Join Early
        </a>
      </nav>
    </motion.header>
  );
}

function GumPack({
  scrollProgress
}: {
  scrollProgress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const rotateY = useTransform(scrollProgress, [0, 1], reduceMotion ? [-8, -8] : [-10, 36]);
  const rotateX = useTransform(scrollProgress, [0, 1], reduceMotion ? [7, 7] : [8, -10]);
  const packY = useTransform(scrollProgress, [0, 1], [0, 120]);
  const packOpacity = useTransform(scrollProgress, [0.78, 1], [1, 0.38]);
  const pieceLeft = useTransform(scrollProgress, [0.14, 1], [0, -190]);
  const pieceRight = useTransform(scrollProgress, [0.14, 1], [0, 208]);
  const pieceTop = useTransform(scrollProgress, [0.14, 1], [0, -128]);
  const pieceRotate = useTransform(scrollProgress, [0.14, 1], [0, 34]);
  const pieceRotateReverse = useTransform(pieceRotate, (value) => -value);
  const sparkY = useTransform(scrollProgress, [0.14, 1], [0, -176]);
  const shadowY = useTransform(scrollProgress, [0.14, 1], [0, 96]);
  const labelScale = useTransform(scrollProgress, [0, 1], [1, 0.72]);

  return (
    <div className="product-stage relative mx-auto h-[18rem] w-[18rem] sm:h-[31rem] sm:w-[28rem] lg:h-[38rem] lg:w-[34rem]">
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl orbital-gradient"
        animate={reduceMotion ? undefined : { rotate: 360, scale: [0.92, 1.06, 0.92] }}
        transition={{ rotate: { duration: 18, repeat: Infinity, ease: "linear" }, scale: { duration: 7, repeat: Infinity } }}
      />

      <motion.div
        className="gum-pack absolute left-1/2 top-1/2 h-[13.5rem] w-[9.5rem] -translate-x-1/2 -translate-y-1/2 sm:h-[20rem] sm:w-[14rem] lg:h-[23rem] lg:w-[16rem]"
        style={{ rotateY, rotateX, y: packY, opacity: packOpacity }}
      >
        <div className="pack-edge absolute -right-4 top-5 h-[90%] w-9 skew-y-6 rounded-r-[1.6rem] opacity-80 blur-[0.2px]" />
        <div className="pack-edge absolute -top-4 left-5 h-9 w-[88%] skew-x-12 rounded-t-[1.6rem] opacity-70" />
        <div className="pack-face absolute inset-0 overflow-hidden rounded-[2rem] border border-white/35">
          <div className="absolute left-5 top-5 rounded-full border border-black/10 bg-black/75 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/80 sm:text-[0.66rem]">
            Launch 01
          </div>
          <motion.div style={{ scale: labelScale }} className="absolute inset-x-5 top-20 sm:top-24">
            <p className="text-center text-[0.6rem] font-bold uppercase tracking-[0.44em] text-black/50">
              SomeGum
            </p>
            <p className="mt-2 text-center text-5xl font-black tracking-[-0.12em] text-black/80 sm:text-7xl">
              SG
            </p>
          </motion.div>
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/22 bg-black/45 p-4 backdrop-blur-xl">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cyan-100/70">Gum, Reimagined.</p>
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {Array.from({ length: 10 }).map((_, index) => (
                <span key={index} className="h-1.5 rounded-full bg-white/45" />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="gum-piece absolute left-[20%] top-[36%] h-8 w-24 rounded-full sm:h-10 sm:w-32"
        style={{ x: pieceLeft, y: pieceTop, rotate: pieceRotate }}
      />
      <motion.div
        aria-hidden="true"
        className="gum-piece absolute right-[18%] top-[48%] h-8 w-24 rounded-full sm:h-10 sm:w-32"
        style={{ x: pieceRight, y: pieceTop, rotate: pieceRotateReverse }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute left-[48%] top-[20%] h-3 w-3 rounded-full bg-cyan-100 shadow-[0_0_28px_rgba(169,255,242,0.95)]"
        style={{ x: pieceRight, y: sparkY }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[18%] left-[42%] h-2 w-20 rounded-full bg-white/35 blur-sm"
        style={{ x: pieceLeft, y: shadowY }}
      />
    </div>
  );
}

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[100svh] items-start overflow-hidden px-4 pt-28 sm:px-6 sm:pt-32 lg:min-h-[130vh] lg:px-8"
    >
      <div className="hero-orb absolute inset-x-0 top-0 h-[52rem] bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.12),transparent_34rem)]" />
      <div className="mx-auto grid min-h-[calc(100svh-7rem)] w-full max-w-7xl items-center gap-8 py-10 sm:gap-10 sm:py-16 lg:min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="relative z-10 max-w-3xl"
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-3 py-2 text-xs font-medium uppercase tracking-[0.24em] text-white/58 backdrop-blur-2xl">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(169,255,242,0.9)]" />
            Consumer brand / Launch 01
          </div>
          <h1 className="text-balance text-6xl font-black tracking-[-0.08em] text-white sm:text-7xl md:text-8xl lg:text-[7.8rem] lg:leading-[0.84]">
            Chew <span className="text-gradient">Differently.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/62 sm:text-xl">
            The future of focus, energy, and performance — built into the most familiar ritual on earth.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#waitlist">Join the Waitlist</MagneticButton>
            <MagneticButton href="#ritual" variant="secondary">
              Experience the Future
            </MagneticButton>
          </div>
          <div className="mt-7 grid max-w-md grid-cols-3 gap-2 text-white/52 sm:mt-12 sm:gap-3">
            {["Not pills", "Not cans", "Not supplements"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-xl">
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.92, y: 34 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 2, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <GumPack scrollProgress={scrollYProgress} />
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-36 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/38 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.45, duration: 0.8 }}
      >
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.34em]">Scroll to disassemble</span>
        <span className="h-16 w-px overflow-hidden bg-white/12">
          <motion.span
            className="block h-6 w-px bg-cyan-100"
            animate={{ y: [-26, 72] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}

function WhySection() {
  return (
    <section id="ritual" className="relative px-4 pb-10 pt-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100/62">Why SomeGum</p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Everything Else Stayed the Same.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {alternatives.map((item, index) => (
            <motion.article
              key={item.name}
              className="why-card glass-card group relative min-h-[13rem] overflow-hidden rounded-[2rem] p-6 sm:min-h-[18rem]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ delay: index * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100", item.accent)} />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-white/38">Old ritual</span>
                  <h3 className="mt-5 text-3xl font-black tracking-[-0.05em] text-white">{item.name}</h3>
                </div>
                <div className="relative mt-16">
                  <motion.div
                    className="absolute -top-10 left-0 h-12 w-12 rounded-full border border-white/10 bg-white/[0.06]"
                    animate={{ x: [0, 18, 0], rotate: [0, 18, 0] }}
                    transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <p className="text-4xl font-black tracking-[-0.08em] text-white/16 transition-colors duration-500 group-hover:text-white/70">
                    {item.flaw}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="relative mt-5 overflow-hidden rounded-[2.4rem] border border-cyan-100/22 bg-cyan-100/[0.06] p-6 shadow-[0_0_100px_rgba(169,255,242,0.12)] backdrop-blur-3xl sm:p-10"
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-18%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />
          <div className="absolute -bottom-36 left-10 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.36em] text-cyan-100/72">Reveal</p>
              <h3 className="mt-4 text-5xl font-black tracking-[-0.08em] text-white sm:text-7xl">SomeGum</h3>
              <p className="mt-4 max-w-2xl text-xl text-white/64">A better ritual. A daily object redesigned with taste, motion, and intent.</p>
            </div>
            <div className="grid h-44 w-full place-items-center rounded-[2rem] border border-white/12 bg-black/20 lg:w-72">
              <div className="relative h-24 w-40">
                <div className="gum-piece absolute left-2 top-4 h-10 w-32 rounded-full" />
                <div className="gum-piece absolute bottom-4 right-2 h-10 w-32 rounded-full opacity-80" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="relative px-4 pb-10 pt-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-violet-100/62">The Experience</p>
            <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              One object. All day.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-white/54">
            A cinematic ritual built around moments people already understand: leaving, starting, focusing, moving, making.
          </p>
        </div>

        <div className="no-scrollbar hidden snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-5 lg:flex">
          {dayMoments.map((moment, index) => (
            <motion.article
              key={moment.title}
              className="relative h-[clamp(26rem,56svh,30rem)] w-[clamp(27rem,38vw,34rem)] shrink-0 snap-center overflow-hidden rounded-[2.6rem] border border-white/12 bg-white/[0.045] p-8 backdrop-blur-2xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ delay: index * 0.06, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br", moment.tone)} />
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/12 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-white/62">
                    {moment.time}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/34">
                    0{index + 1}
                  </span>
                </div>
                <div className="grid place-items-center py-8">
                  <div className="product-stage relative h-40 w-48">
                    <div className="gum-piece absolute left-8 top-14 h-12 w-36 rounded-full rotate-[-14deg]" />
                    <div className="absolute left-20 top-4 h-5 w-5 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
                    <div className="absolute bottom-6 left-4 h-px w-44 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-5xl font-black tracking-[-0.07em] text-white">{moment.title}</h3>
                  <p className="mt-4 max-w-sm text-lg leading-7 text-white/58">{moment.copy}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid gap-4 lg:hidden">
          {dayMoments.map((moment) => (
            <article key={moment.title} className="relative min-h-[17rem] overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.045] p-6 backdrop-blur-2xl sm:min-h-[22rem]">
              <div className={cn("absolute inset-0 bg-gradient-to-br", moment.tone)} />
              <div className="relative flex h-full flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/48">{moment.time}</span>
                <div className="my-10 h-10 w-32 rounded-full gum-piece" />
                <div>
                  <h3 className="text-4xl font-black tracking-[-0.07em] text-white">{moment.title}</h3>
                  <p className="mt-3 text-white/58">{moment.copy}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductRevealSection() {
  return (
    <section id="product" className="relative px-4 pb-10 pt-16 sm:px-6 sm:py-24 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100/62">Product Reveal</p>
            <h2 className="mt-4 text-balance text-5xl font-black tracking-[-0.07em] text-white sm:text-7xl">
              More than gum. Still gum.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/58">
              SomeGum treats chewing gum as a premium consumer interface: portable, intuitive, repeatable, and built around modern daily rituals.
            </p>
            <div className="mt-9 hidden grid-cols-2 gap-3 lg:grid">
              {features.map((feature, index) => (
                <motion.article
                  key={feature.title}
                  className={cn(
                    "reveal-card glass-card rounded-[1.55rem] p-4",
                    index === features.length - 1 && "col-span-2"
                  )}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-14%" }}
                  transition={{ delay: index * 0.045, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-black tracking-[-0.04em] text-white">{feature.title}</h3>
                    <span className="text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/30">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-white/48">{feature.copy}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="relative min-h-[25rem] overflow-hidden rounded-[3rem] border border-white/12 bg-white/[0.045] p-6 backdrop-blur-2xl sm:min-h-[34rem] sm:p-10 lg:min-h-[min(34rem,calc(100svh-14rem))]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_40%,rgba(169,255,242,0.22),transparent_20rem),radial-gradient(circle_at_20%_70%,rgba(255,123,221,0.16),transparent_18rem)]" />
            <div className="product-stage relative mx-auto h-[23rem] max-w-[28rem] sm:h-[31rem] lg:h-[min(31rem,calc(100svh-17rem))]">
              <motion.div
                className="pack-face absolute left-1/2 top-1/2 h-72 w-48 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/30"
                animate={{ rotateY: [-18, 18, -18], rotateX: [8, -6, 8], y: [0, -18, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              {[
                "left-[5%] top-[18%] rotate-[-22deg]",
                "right-[1%] top-[28%] rotate-[18deg]",
                "bottom-[20%] left-[8%] rotate-[12deg]",
                "bottom-[15%] right-[10%] rotate-[-16deg]"
              ].map((position, index) => (
                <motion.div
                  aria-hidden="true"
                  key={position}
                  className={cn("gum-piece absolute h-10 w-32 rounded-full", position)}
                  animate={{ y: [0, index % 2 ? 16 : -16, 0], x: [0, index % 2 ? -10 : 10, 0] }}
                  transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="reveal-card glass-card min-h-[12rem] rounded-[2rem] p-5 sm:min-h-[15rem]"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-14%" }}
              transition={{ delay: index * 0.06, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-white/34">0{index + 1}</span>
              <h3 className="mt-10 text-2xl font-black tracking-[-0.05em] text-white">{feature.title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/52">{feature.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  const [count, setCount] = useState(1847);
  const [locationIndex, setLocationIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCount((value) => value + Math.ceil(Math.random() * 3));
      setLocationIndex((index) => (index + 1) % signupLocations.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const activeLocation = signupLocations[locationIndex];

  return (
    <section className="relative px-4 pb-10 pt-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass-card relative overflow-hidden rounded-[2.6rem] p-8 sm:p-10">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-200/16 blur-3xl" />
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100/62">Community</p>
            <h2 className="mt-4 text-balance text-5xl font-black tracking-[-0.07em] text-white sm:text-7xl">
              Join Early.
            </h2>
            <div className="mt-12">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/38">Waitlist signal</p>
              <motion.p
                key={count}
                className="mt-3 text-7xl font-black tracking-[-0.09em] text-white sm:text-8xl"
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45 }}
              >
                {count.toLocaleString()}
              </motion.p>
              <p className="mt-4 text-sm text-white/42">Simulated launch activity for the early-access experience.</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.6rem] border border-white/12 bg-white/[0.045] p-5 backdrop-blur-2xl sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(141,125,255,0.18),transparent_20rem)]" />
            <div className="relative">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/42">Global pulse</p>
                <span className="rounded-full border border-cyan-100/18 bg-cyan-100/[0.06] px-3 py-1 text-xs text-cyan-100/72">Live visual</span>
              </div>
              <div className="relative min-h-[23rem] overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
                <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 800 420" role="img" aria-label="Abstract global map visualization">
                  <path d="M71 154C146 107 220 118 274 153C331 190 381 156 433 132C511 96 612 120 733 174" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />
                  <path d="M88 265C189 221 287 243 360 278C443 318 560 286 713 238" stroke="rgba(255,255,255,0.14)" strokeWidth="1" fill="none" />
                  <path d="M167 93C205 79 242 80 285 99L311 132L263 159L197 146Z" fill="rgba(255,255,255,0.075)" />
                  <path d="M418 109L497 82L575 114L546 180L466 183L400 152Z" fill="rgba(255,255,255,0.075)" />
                  <path d="M574 238L677 226L725 281L674 338L580 310Z" fill="rgba(255,255,255,0.07)" />
                  {[
                    [206, 142],
                    [387, 172],
                    [482, 122],
                    [612, 255],
                    [690, 286],
                    [322, 282],
                    [542, 196]
                  ].map(([cx, cy], index) => (
                    <circle
                      key={`${cx}-${cy}`}
                      className="map-dot"
                      cx={cx}
                      cy={cy}
                      r={index === locationIndex ? 7 : 4}
                      fill={index === locationIndex ? "#a9fff2" : "rgba(255,255,255,0.62)"}
                      style={{ animationDelay: `${index * 0.25}s` }}
                    />
                  ))}
                </svg>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLocation}
                    className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/12 bg-black/45 p-4 backdrop-blur-2xl"
                    initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                    transition={{ duration: 0.45 }}
                    aria-live="polite"
                  >
                    <p className="text-sm font-semibold text-white">Someone from {activeLocation} joined.</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/38">Early access pulse</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FutureProductsSection() {
  return (
    <section className="relative px-4 pb-10 pt-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-fuchsia-100/62">Future Products</p>
            <h2 className="mt-4 text-balance text-5xl font-black tracking-[-0.07em] text-white sm:text-7xl">
              The system is just beginning.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-white/54">
            Blurred by design. Enough to create curiosity. Not enough to make the line feel finished.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {futureProducts.map((product, index) => (
            <motion.article
              key={product.name}
              className="group relative min-h-[18rem] overflow-hidden rounded-[2.4rem] border border-white/12 bg-white/[0.04] p-5 backdrop-blur-2xl sm:min-h-[25rem]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-14%" }}
              transition={{ delay: index * 0.08, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={cn("absolute inset-x-8 top-16 h-64 rounded-[2rem] bg-gradient-to-br opacity-60 blur-xl transition duration-700 group-hover:opacity-90 group-hover:blur-md", product.gradient)} />
              <div className="floating-silhouette absolute left-1/2 top-24 h-52 w-28 -translate-x-1/2 rounded-[2rem] border border-white/20 bg-white/12 opacity-60 blur-sm transition duration-700 group-hover:opacity-80 group-hover:blur-[2px]" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/34">{product.hint}</span>
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-white/34">Hover to almost reveal</p>
                  <h3 className="text-4xl font-black tracking-[-0.07em] text-white blur-[3px] transition duration-500 group-hover:blur-0">
                    {product.name}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WaitlistSection() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("success");
  };

  return (
    <section id="waitlist" className="relative px-4 pb-12 pt-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[3rem] border border-white/14 bg-white/[0.055] p-6 shadow-[0_0_140px_rgba(169,255,242,0.12)] backdrop-blur-3xl sm:p-10 lg:p-14">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-cyan-200/16 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-fuchsia-300/14 blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100/62">Waitlist</p>
              <h2 className="mt-4 text-balance text-5xl font-black tracking-[-0.075em] text-white sm:text-7xl">
                Become One of the First.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
                Get early access, launch pricing, exclusive drops, and first product announcements.
              </p>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    className="relative min-h-[27rem] overflow-hidden rounded-[2.4rem] border border-cyan-100/20 bg-black/28 p-8 backdrop-blur-2xl"
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    role="status"
                    aria-live="polite"
                  >
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200/20 blur-3xl"
                      animate={{ scale: [0.7, 1.25, 0.95], opacity: [0.35, 0.85, 0.48] }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                    <div className="relative grid min-h-[21rem] place-items-center text-center">
                      <div>
                        <motion.div
                          className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-[2rem] border border-white/16 bg-white/[0.08]"
                          animate={{ boxShadow: ["0 0 0 rgba(169,255,242,0)", "0 0 90px rgba(169,255,242,0.42)", "0 0 36px rgba(169,255,242,0.2)"] }}
                          transition={{ duration: 1.4 }}
                        >
                          <span className="text-4xl font-black tracking-[-0.12em] text-white">SG</span>
                        </motion.div>
                        <h3 className="text-4xl font-black tracking-[-0.07em] text-white sm:text-5xl">
                          Welcome to SomeGum.
                        </h3>
                        <p className="mx-auto mt-4 max-w-sm text-white/54">
                          You are on the early-access list. The next signal arrives first here.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="rounded-[2.4rem] border border-white/12 bg-black/24 p-5 backdrop-blur-2xl sm:p-7"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="grid gap-4">
                      <label className="block">
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.24em] text-white/44">
                          First Name
                        </span>
                        <input
                          required
                          name="firstName"
                          autoComplete="given-name"
                          className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.055] px-4 text-white outline-none transition placeholder:text-white/26 focus:border-cyan-100/50 focus:bg-white/[0.08]"
                          placeholder="Alex"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.24em] text-white/44">
                          Email Address
                        </span>
                        <input
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.055] px-4 text-white outline-none transition placeholder:text-white/26 focus:border-cyan-100/50 focus:bg-white/[0.08]"
                          placeholder="alex@domain.com"
                        />
                      </label>
                    </div>
                    <div className="mt-6">
                      <MagneticButton type="submit">Reserve My Spot</MagneticButton>
                    </div>
                    <p className="mt-5 text-xs leading-5 text-white/36">
                      No spam. No supplement tropes. Just launch access and product signals.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-black tracking-[-0.12em] text-black">SG</span>
          <div>
            <p className="text-sm font-semibold text-white">SomeGum</p>
            <p className="text-xs text-white/38">Gum, Reimagined.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-white/44">
          <a className="transition hover:text-white" href="mailto:hello@somegum.com">
            hello@somegum.com
          </a>
          <a className="transition hover:text-white" href="#" aria-label="SomeGum on X">
            X
          </a>
          <a className="transition hover:text-white" href="#" aria-label="SomeGum on Instagram">
            Instagram
          </a>
          <a className="transition hover:text-white" href="#" aria-label="SomeGum on TikTok">
            TikTok
          </a>
        </div>
      </div>
    </footer>
  );
}

function MotionEnhancements() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    let cleanup = () => {};
    let mounted = true;

    const loadGsap = async () => {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      if (!mounted) return;

      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        gsap.to(".hero-orb", {
          yPercent: -16,
          rotate: 24,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "bottom top",
            scrub: 1.4
          }
        });

        gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((card, index) => {
          gsap.to(card, {
            y: index % 2 === 0 ? -26 : 26,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2
            }
          });
        });
      }, document.body);

      cleanup = () => context.revert();
    };

    void loadGsap();

    return () => {
      mounted = false;
      cleanup();
    };
  }, [reduceMotion]);

  return null;
}

export function SomeGumLanding() {
  return (
    <>
      <Preloader />
      <CursorLighting />
      <ParticleField />
      <MotionEnhancements />
      <main className="premium-shell">
        <Header />
        <HeroSection />
        <WhySection />
        <ExperienceSection />
        <ProductRevealSection />
        <CommunitySection />
        <FutureProductsSection />
        <WaitlistSection />
        <Footer />
      </main>
    </>
  );
}
