import { HeroMedia } from "@/components/HeroMedia";
import { OrbitalCanvas } from "@/components/OrbitalCanvas";

export function Hero() {
  return (
    <section className="hero" id="top">
      <HeroMedia />
      <OrbitalCanvas />
      <div className="hero-scrim" aria-hidden />
      <div className="hero-viewfinder" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="hero-telemetry" aria-hidden>
        <span>
          <b className="live-dot" /> FS · OBSERVATORY 06
        </span>
        <span>LIVE · 35MM / TITANIUM</span>
      </div>
      <div className="hero-inner wrap">
        <div className="hero-kicker">
          <span className="crest">
            <img
              src="/media/crest-gold-mask.png"
              alt="Shattered gold mask crest of Henry, Foreignscales"
              width={1024}
              height={1024}
            />
          </span>
          <p>
            <span>Henry</span>
            <span className="dot" aria-hidden />
            <span>@Foreignscales</span>
          </p>
        </div>
        <h1>
          Explore the
          <br />
          <em>frontier</em>
          <br />
          in public.
        </h1>
        <p className="lede">Packages, scripts, prompts, and open builder workflows.</p>
        <p className="role">AI builder, visual director, and trading-systems creator.</p>
        <div className="hero-actions">
          <a className="pill pill-solid" href="#toolkit">
            Open the toolkit
          </a>
          <a className="pill" href="#pillars">
            Enter the arches
          </a>
        </div>
      </div>
      <a className="discover" href="#pillars">
        <svg className="discover-spin" viewBox="0 0 120 120" aria-hidden>
          <defs>
            <path id="discover-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text>
            <textPath href="#discover-circle">DISCOVER · SCROLL · </textPath>
          </text>
        </svg>
        <span className="discover-core">↓</span>
        <span className="sr-only">Discover the theme pillars</span>
      </a>
    </section>
  );
}
