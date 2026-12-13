import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { about, cover, digis, instagramPosts, issue, profile, reel, shoot, stats, ticker, workedWith } from "./content";
import { Cursor, Reveal, prefersReducedMotion, useMediaQuery, useScrollProgress } from "./motion";
import moodboard from "../assets/photos/moodboard.jpg";
import pink from "../assets/photos/pink.jpg";

type Photo = { src: string; caption: string };

// Any photo can open full-screen through this.
const LightboxContext = createContext<(photo: Photo) => void>(() => {});

export function BrandSite() {
  const [open, setOpen] = useState<Photo | null>(null);
  return (
    <LightboxContext.Provider value={setOpen}>
      <div className="grain overflow-x-clip">
        <Cursor />
        <Nav />
        <main>
          <Cover />
          <Ticker />
          <Feature />
          <Digis />
          <Intro />
          <About />
          <OffDuty />
          <BackCover />
        </main>
        <Footer />
        {open && <Lightbox photo={open} onClose={() => setOpen(null)} />}
      </div>
    </LightboxContext.Provider>
  );
}

const navLinks = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#digis", label: "Digis" },
  { href: "#about", label: "About" },
  { href: "#offduty", label: "Off Duty" },
  { href: "#contact", label: "Contact" },
];

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[color:var(--paper)]/85 backdrop-blur-md">
      <nav className="flex items-center justify-between px-5 py-3 text-[color:var(--ink)] md:px-10 md:py-4" aria-label="Main">
        <a href="#cover" className="font-serif-display text-xl font-semibold tracking-tight md:text-2xl">
          {profile.name}
        </a>
        <ul className="font-mono-caps flex gap-5 text-xs md:gap-9 md:text-xs">
          {navLinks.map((l) => (
            <li key={l.href} className={l.href === "#contact" ? "" : "hidden md:block"}>
              <a href={l.href} className="group relative">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Cover() {
  const ref = useScrollProgress<HTMLElement>((p, el) => {
    // p is ~0.5 while the cover fills the screen; --out grows from 0 as it scrolls away
    el.style.setProperty("--out", (Math.max(0, p - 0.5) * 2).toFixed(4));
  });
  const letters = profile.first.toUpperCase().split("");

  return (
    <section id="cover" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-paper">
      <h1 className="sr-only">
        {profile.name}: {profile.titles.join(", ")}
      </h1>

      {/* Issue line */}
      <div
        className="font-mono-caps fade-up absolute inset-x-0 top-[4.5rem] z-30 flex justify-between px-5 text-[11px] md:top-24 md:px-10 md:text-xs"
        style={{ animationDelay: "1.2s" }}
      >
        <span>Issue Nº {issue.number}</span>
        <span className="hidden md:inline">{profile.city}</span>
        <span>{issue.season}</span>
      </div>

      {/* Masthead, behind the cut-out so the hair sits in front of the letters */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[6.5rem] z-10 flex justify-center md:top-[7.5rem]"
        style={{ transform: "translateY(calc(var(--out, 0) * -30vh))" }}
        aria-hidden="true"
      >
        <div className="font-serif-display masthead flex overflow-hidden text-[36vw] leading-[0.78] text-cobalt md:text-[25vw]">
          {letters.map((l, i) => (
            <span key={i} className="letter" style={{ animationDelay: `${0.5 + i * 0.09}s` }}>
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Cover star: photo cut-out layered over the masthead */}
      <img
        src={cover.cutout}
        alt={cover.alt}
        className="cover-rise absolute bottom-0 left-1/2 z-20 h-[66svh] w-auto max-w-none [-webkit-mask-composite:source-in] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_14%,black_84%,transparent),linear-gradient(to_top,transparent,black_18%)] md:h-[82svh]"
        style={{ translate: "-50% calc(var(--out, 0) * 6vh)" }}
      />

      {/* Cover lines */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between bg-gradient-to-t from-paper via-paper/90 to-transparent px-5 pb-6 pt-16 md:bg-none md:px-10 md:pb-10 md:pt-0">
        <div className="fade-up relative z-30 space-y-1.5 md:space-y-3" style={{ animationDelay: "1.4s" }}>
          <p className="font-serif-display text-[2rem] italic leading-[0.95] md:text-5xl lg:text-6xl">{cover.headline}.</p>
          <p className="font-mono-caps text-[10px] md:text-xs">{cover.sub}</p>
        </div>
        <div className="fade-up hidden space-y-3 text-right md:block" style={{ animationDelay: "1.6s" }}>
          {cover.lines.map((l) => (
            <a key={l.href} href={l.href} className="font-serif-display block text-xl transition-colors hover:text-cobalt lg:text-2xl">
              {l.text} <span className="text-cobalt">→</span>
            </a>
          ))}
          <Barcode className="ml-auto mt-4 h-11 w-32" />
        </div>
      </div>
    </section>
  );
}

function Barcode({ className = "" }: { className?: string }) {
  const bars = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1];
  let x = 0;
  return (
    <svg viewBox="0 0 90 40" className={className} aria-hidden="true">
      {bars.map((w, i) => {
        const rect = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="32" fill="currentColor" /> : null;
        x += w + 0.6;
        return rect;
      })}
      <text x="0" y="39.5" fontSize="6" fontFamily="JetBrains Mono, monospace" fill="currentColor">
        0 26 FIZA {issue.number}
      </text>
    </svg>
  );
}

function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden bg-cobalt py-4 text-paper md:py-5" aria-label={ticker.join(", ")}>
      <div className="marquee flex w-max" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((t, i) => (
              <span key={i} className="font-serif-display flex items-center whitespace-nowrap text-3xl italic md:text-5xl">
                {t}
                <span className="mx-8 not-italic text-[color:var(--blush)] md:mx-12">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Editorial profile: pull quote, bio, credentials on the left; a candid from the shoot on the right.
function About() {
  const openPhoto = useContext(LightboxContext);
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:pb-24 md:pt-32">
      <div className="font-mono-caps flex items-baseline justify-between border-b border-black/15 pb-4 text-xs">
        <span className="text-cobalt">About</span>
        <span className="text-black/60">Profile · Nº {issue.number}</span>
      </div>

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-x-16">
        <div className="md:col-span-7">
          <Reveal>
            <blockquote>
              <p className="font-serif-display text-[2.6rem] italic leading-[1.04] tracking-[-0.01em] md:text-[4rem]">
                <span className="text-cobalt">“</span>
                {about.quote}
                <span className="text-cobalt">”</span>
              </p>
              <footer className="font-mono-caps mt-6 text-xs text-black/60">— {profile.name}</footer>
            </blockquote>
          </Reveal>
          <div className="mt-12 max-w-[36rem] space-y-5 text-[1.075rem] leading-[1.8] text-[color:var(--ink)]/85">
            {about.paragraphs.map((para, i) => (
              <Reveal key={i} delay={120 + i * 100}>
                <p className={i === 0 ? "dropcap" : ""}>{para}</p>
              </Reveal>
            ))}
          </div>
          <dl className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {about.credentials.map((c, i) => (
              <Reveal key={c.title} delay={i * 110} className="border-t border-black/80 pt-4">
                <span className="font-mono-caps text-[11px] text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                <dt className="font-serif-display mt-2 text-2xl leading-tight">{c.title}</dt>
                <dd className="mt-1.5 text-sm text-black/65">{c.detail}</dd>
              </Reveal>
            ))}
          </dl>
          <WorkedWith />
        </div>

        <div className="md:col-span-5 md:pt-2">
          <Reveal from="curtain" className="md:sticky md:top-28">
            <figure>
              <button
                type="button"
                data-cursor="View"
                onClick={() => openPhoto(about.photo)}
                className="photo-hover block aspect-[4/5] w-full overflow-hidden"
                aria-label={`Open photo: ${about.photo.caption}`}
              >
                <img src={about.photo.src} alt={`${profile.name} laughing in white linen`} loading="lazy" className="h-full w-full object-cover" />
              </button>
              <figcaption className="font-mono-caps mt-3 flex justify-between text-[11px] text-black/60">
                <span>Fig. 01</span>
                <span>{about.photo.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WorkedWith() {
  const openPhoto = useContext(LightboxContext);
  const brand = "font-serif-display text-lg italic text-black/80 underline decoration-black/20 underline-offset-[5px] transition-colors hover:text-cobalt hover:decoration-[color:var(--cobalt)]";
  return (
    <Reveal delay={200} className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-black/15 pt-5">
      <span className="font-mono-caps text-xs text-black/70">Worked with</span>
      {workedWith.map((w) =>
        w.src ? (
          <button key={w.brand} type="button" data-cursor="View" onClick={() => openPhoto({ src: w.src!, caption: w.brand })} className={brand}>
            {w.brand}
          </button>
        ) : (
          <a key={w.brand} href={w.href} target="_blank" rel="noreferrer" className={brand}>
            {w.brand}
          </a>
        ),
      )}
    </Reveal>
  );
}

// A silent looping video; clicking toggles the sound. Pauses while off screen.
function VideoTile({ src, poster, title, children }: { src: string; poster?: string; title: string; children?: React.ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      data-cursor={muted ? "Sound on" : "Mute"}
      className="photo-hover relative block h-full w-full overflow-hidden"
      onClick={() => {
        const v = videoRef.current;
        if (!v) return;
        v.muted = !v.muted;
        if (!v.muted) v.play().catch(() => {});
        setMuted(v.muted);
      }}
      aria-label={`${title} video: ${muted ? "turn sound on" : "mute"}`}
    >
      <video ref={videoRef} src={src} poster={poster} className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" />
      <span className="font-mono-caps absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
        {muted ? "Sound off" : "Sound on"}
      </span>
      {children}
    </button>
  );
}

// "The Feature": the test shoot, laid out like a magazine spread.
function Feature() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
      <div className="font-mono-caps flex items-baseline justify-between border-b border-black/15 pb-4 text-xs">
        <span className="text-cobalt">The Feature</span>
        <span className="text-black/60">Portfolio · Nº {issue.number}</span>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-6 md:mt-16">
        <Reveal>
          <h2 className="font-serif-display text-6xl italic leading-[0.95] md:text-8xl">
            Four looks,
            <br />
            one afternoon.
          </h2>
        </Reveal>
        <Reveal delay={150} className="font-mono-caps space-y-1 text-xs text-black/70 md:text-right">
          <p>{shoot.credit}</p>
          <p>{shoot.date}</p>
        </Reveal>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-12 md:gap-5">
        <Reveal from="curtain" className="col-span-2 md:col-span-6 md:row-span-2">
          <FeaturePhoto photo={shoot.lead} index={1} tall />
        </Reveal>
        {shoot.grid.map((p, i) => (
          <Reveal key={p.src} delay={i * 90} className="md:col-span-3">
            <FeaturePhoto photo={p} index={i + 2} />
          </Reveal>
        ))}
        <Reveal className="md:col-span-3">
          <FeaturePhoto photo={shoot.last} index={shoot.grid.length + 2} />
        </Reveal>
        <Reveal delay={120} className="flex flex-col justify-between border-t border-black/80 pt-4 md:col-span-9 md:ml-6">
          <div>
            <p className="font-mono-caps text-[10px] text-cobalt md:text-[11px]">The looks</p>
            <ol className="font-serif-display mt-3 space-y-1 text-xl leading-snug md:mt-5 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-2 md:space-y-0 md:text-4xl">
              {shoot.looks.map((l, i) => (
                <li key={l} className="flex items-baseline gap-2 md:gap-4">
                  <span className="font-mono-caps text-[10px] text-black/50 md:text-xs">{String(i + 1).padStart(2, "0")}</span>
                  <span className="italic">{l}</span>
                </li>
              ))}
            </ol>
          </div>
          <a
            href={profile.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono-caps mt-6 inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-[10px] hover:border-cobalt hover:text-cobalt md:text-xs"
          >
            Book through {profile.agency} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturePhoto({ photo, index, tall = false }: { photo: Photo; index: number; tall?: boolean }) {
  const openPhoto = useContext(LightboxContext);
  return (
    <figure className={tall ? "flex h-full flex-col" : ""}>
      <button
        type="button"
        data-cursor="View"
        onClick={() => openPhoto(photo)}
        className={`photo-hover block w-full overflow-hidden ${tall ? "aspect-[4/5] md:aspect-auto md:flex-1" : "aspect-[4/5]"}`}
        aria-label={`Open photo: ${photo.caption}`}
      >
        <img src={photo.src} alt={`${profile.name}, ${photo.caption.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover" />
      </button>
      <figcaption className="font-mono-caps mt-2 flex justify-between gap-3 text-[10px] text-black/60 md:text-[11px]">
        <span>{String(index).padStart(2, "0")}</span>
        <span className="text-right">{photo.caption}</span>
      </figcaption>
    </figure>
  );
}

function Digis() {
  const desktop = useMediaQuery("(min-width: 768px)");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>();
  const openPhoto = useContext(LightboxContext);

  // On desktop the section pins and scrolling down slides the photos sideways.
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || !desktop || prefersReducedMotion()) {
      setHeight(undefined);
      if (track) track.style.transform = "";
      return;
    }
    let overflow = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const p = overflow ? Math.min(1, Math.max(0, -top / overflow)) : 0;
      track.style.transform = `translate3d(${-p * overflow}px,0,0)`;
      section.style.setProperty("--book", p.toFixed(4));
    };
    const measure = () => {
      overflow = Math.max(0, track.scrollWidth - window.innerWidth);
      setHeight(window.innerHeight + overflow);
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    measure();
    const imgs = Array.from(track.querySelectorAll("img"));
    imgs.forEach((img) => img.addEventListener("load", measure));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      imgs.forEach((img) => img.removeEventListener("load", measure));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, [desktop]);

  return (
    <section id="digis" ref={sectionRef} className="relative bg-ink text-paper" style={{ height }}>
      <div className={desktop ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-16"}>
        <div className="mb-8 flex items-end justify-between px-5 md:mb-0 md:px-10">
          <div>
            <h2 className="font-serif-display text-6xl italic md:text-7xl">Digis</h2>
            <p className="font-mono-caps mt-3 text-xs text-white/80">For agencies & casting</p>
          </div>
        </div>
        <div className="mb-8 flex flex-col gap-5 px-5 md:mt-6 md:mb-8 md:flex-row md:items-end md:justify-between md:px-10">
          <dl className="grid grid-cols-4 gap-x-5 gap-y-3 md:flex md:gap-x-7">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono-caps text-[10px] text-white/60">{s.label}</dt>
                <dd className="font-serif-display mt-0.5 text-xl md:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="font-mono-caps flex gap-6 text-xs">
            <a href={profile.compCard} download className="border-b border-[color:var(--blush)] pb-1 text-[color:var(--blush)] hover:text-white">
              Comp card ↓
            </a>
            <a href={profile.agencyUrl} target="_blank" rel="noreferrer" className="border-b border-white/40 pb-1 hover:border-white">
              {profile.agency} ↗
            </a>
          </div>
        </div>
        <div
          ref={trackRef}
          className={`flex gap-4 px-5 will-change-transform md:gap-6 md:px-10 ${desktop ? "" : "snap-x snap-mandatory overflow-x-auto pb-4"}`}
        >
          {digis.map((b, i) => (
            <figure key={b.caption} className="w-[62vw] shrink-0 snap-center md:w-[min(26vw,34.7vh)]">
              <button
                type="button"
                data-cursor="View"
                onClick={() => openPhoto(b)}
                className="photo-hover block aspect-[2/3] max-h-[52vh] w-full overflow-hidden"
                aria-label={`Open photo: ${b.caption}`}
              >
                <img src={b.src} alt={b.caption} loading="lazy" className="h-full w-full object-cover" />
              </button>
              <figcaption className="font-mono-caps mt-3 flex justify-between gap-3 text-xs text-white/80">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-right">
                  {b.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {desktop && (
          <div className="mx-10 mt-10 h-px bg-white/15">
            <div className="h-px origin-left bg-[color:var(--blush)]" style={{ transform: "scaleX(var(--book, 0))" }} />
          </div>
        )}
      </div>
    </section>
  );
}

// The intro video, full width with the sound toggle.
function Intro() {
  return (
    <section
      id="intro"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-24 md:px-10 md:pt-32"
    >
      <div className="font-mono-caps flex items-baseline justify-between border-b border-black/15 pb-4 text-xs">
        <span className="text-cobalt">Intro</span>
        <span className="text-black/60">Reel · Nº {issue.number}</span>
      </div>
      <Reveal from="curtain" className="mt-10 md:mt-14">
        <figure>
          <div className="aspect-video overflow-hidden">
            <VideoTile
              src={reel.src}
              poster={reel.poster}
              title={reel.caption}
            />
          </div>
          <figcaption className="font-mono-caps mt-3 flex justify-between text-[11px] text-black/60">
            <span>Fig. 01 · Tap for sound</span>
            <span>{reel.caption}</span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

// "Off Duty": the personality half. On desktop the mood board pins and opens out
// to fill the screen as you scroll onto it; then recent Instagram posts.
function OffDuty() {
  const desktop = useMediaQuery("(min-width: 768px)");
  const openPhoto = useContext(LightboxContext);
  const boardRef = useScrollProgress<HTMLDivElement>((p, el) => {
    // p ≈ 0.31 when the board pins at the top of the screen; open fully just before that
    const t = Math.min(1, Math.max(0, (p - 0.12) / 0.2));
    el.style.setProperty("--fill", (1 - Math.pow(1 - t, 3)).toFixed(4));
  });

  const board = (
    <img
      src={moodboard}
      alt="Fiza's mood board: photos from the gym, UCLA, city trips and hikes with Fiza's dog, plus notes on Fiza's niches (beauty & style, lifestyle & wellness, career) and simple pleasures (gaming, basketball, video games, horror movies, R&B and dancing, nightlife)."
      loading="lazy"
      className={desktop ? "h-full w-full object-cover" : "block w-full"}
      style={
        desktop
          ? { transform: "scale(calc(1.12 - var(--fill, 0) * 0.12))" }
          : undefined
      }
    />
  );

  return (
    <section
      id="offduty"
      className="scroll-mt-16 border-t border-black/10 bg-paper pt-24 md:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="font-mono-caps flex items-baseline justify-between border-b border-black/15 pb-4 text-xs">
          <span className="text-cobalt">Off Duty</span>
          <span className="text-black/60">Life · Nº {issue.number}</span>
        </div>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-4 md:mt-16">
          <Reveal>
            <h2 className="font-serif-display text-6xl italic leading-[0.95] md:text-8xl">
              The Mood Board
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="font-mono-caps text-xs text-black/70">
              Pages from my life, cut & taped
            </p>
          </Reveal>
        </div>
      </div>

      <div
        ref={boardRef}
        className={desktop ? "relative mt-10 h-[220vh]" : "mt-8"}
      >
        {desktop ? (
          <div className="sticky top-0 h-screen overflow-hidden">
            <button
              type="button"
              data-cursor="View"
              onClick={() =>
                openPhoto({ src: moodboard, caption: "The Mood Board" })
              }
              className="absolute inset-0 block overflow-hidden"
              style={{
                clipPath:
                  "inset(calc((1 - var(--fill, 0)) * 7%) calc((1 - var(--fill, 0)) * 8%) round calc((1 - var(--fill, 0)) * 6px))",
              }}
              aria-label="Open the mood board full screen"
            >
              {board}
            </button>
          </div>
        ) : (
          <Reveal from="curtain">
            <button
              type="button"
              onClick={() =>
                openPhoto({ src: moodboard, caption: "The Mood Board" })
              }
              className="block w-full"
              aria-label="Open the mood board full screen"
            >
              {board}
            </button>
          </Reveal>
        )}
      </div>

      <div className="py-16 md:py-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 px-5 md:mb-8 md:px-10">
          <Reveal>
            <h3 className="font-serif-display text-5xl italic md:text-7xl">
              On Instagram
            </h3>
          </Reveal>
          <Reveal delay={120}>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-mono-caps text-xs text-black/70 hover:text-cobalt"
            >
              Follow {profile.instagramHandle} ↗
            </a>
          </Reveal>
        </div>
        <div className="grid grid-cols-3 gap-1 md:grid-cols-6">
          {instagramPosts.map((p, i) => (
            <Reveal key={p.href} delay={i * 60}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent p-3 text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {p.caption}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Back cover: one screen, the pink photo full bleed with booking and socials on top.
function BackCover() {
  const links = [
    { href: profile.instagram, label: "Instagram", value: profile.instagramHandle },
    { href: profile.tiktok, label: "TikTok", value: profile.tiktokHandle },
  ];

  return (
    <section id="contact" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#d9668f] text-white">
      <h2 className="sr-only">Contact: bookings, collaborations and press</h2>
      <img src={pink} alt={`${profile.name} winking on a pink backdrop`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-black/10 md:bg-gradient-to-r md:from-black/30 md:via-transparent md:to-black/30" />

      <div className="absolute inset-0 flex flex-col justify-between px-6 pb-10 pt-24 [text-shadow:0_1px_12px_rgba(0,0,0,0.25)] md:block md:p-0">
        <Reveal className="md:absolute md:left-[7%] md:top-[26%] md:max-w-[32%]">
          <p className="font-mono-caps text-xs md:text-sm">Start the spark.</p>
          <a
            href={profile.agencyUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="Book"
            className="font-serif-display group mt-4 inline-flex items-center gap-3 text-6xl italic leading-none md:text-8xl"
          >
            Book me
            <ArrowUpRight className="h-[0.6em] w-[0.6em] transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" />
          </a>
          <p className="font-mono-caps mt-3 text-[11px] text-white/85">Model bookings via {profile.agency}</p>
          <a href={`mailto:${profile.email}`} className="mt-6 block text-base underline decoration-white/50 underline-offset-4 hover:decoration-white md:text-lg">
            {profile.email}
          </a>
          <p className="font-mono-caps mt-1 text-[11px] text-white/85">Brand collabs · press</p>
        </Reveal>

        <Reveal delay={150} className="md:absolute md:bottom-[12%] md:right-[7%] md:w-[26%]">
          <p className="font-mono-caps text-xs md:text-sm">Connect with me :)</p>
          <div className="mt-4 grid gap-3 md:gap-4">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-white/50 pb-2 md:pb-3">
                <span>
                  <span className="font-mono-caps block text-[11px] text-white/85">{l.label}</span>
                  <span className="font-serif-display block text-2xl md:text-3xl">{l.value}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink px-5 py-6 text-paper md:px-10">
      <div className="font-mono-caps flex flex-wrap items-center justify-between gap-4 text-xs text-white/80">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>
          Issue Nº {issue.number} · {issue.season}
        </span>
        <a href="#cover" className="hover:text-white">
          Back to cover ↑
        </a>
      </div>
    </footer>
  );
}

function Lightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 md:p-10"
      onClick={onClose}
    >
      <img src={photo.src} alt={photo.caption} className="fade-up max-h-full max-w-full object-contain" style={{ animationDuration: "0.4s" }} />
      <button type="button" onClick={onClose} className="absolute right-4 top-4 text-white md:right-8 md:top-8" aria-label="Close" autoFocus>
        <X className="h-8 w-8" />
      </button>
      <p className="font-mono-caps absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/80">{photo.caption}</p>
    </div>
  );
}
