import { ArrowUpRight } from "@/components/icons";
import { Tilt } from "@/components/Tilt";
import { githubProfile, xProfile } from "@/lib/content";

const disciplines = [
  { href: "#toolkit", label: "Toolkit" },
  { href: "#pillars", label: "AI Systems" },
  { href: "#reels", label: "Motion" },
  { href: "#github", label: "Trading" },
];

export function Close() {
  return (
    <section className="close" id="contact">
      <div className="halo" aria-hidden />
      <Tilt className="wrap close-inner">
        <p className="eyebrow">
          <span>05</span> In the open
        </p>
        <h2>
          Built to be
          <br />
          <em>used closely.</em>
        </h2>
        <p className="close-lede">
          Copy a prompt, run a script, open the paper desk, or read the essays. The work stays in public.
        </p>
        <ul className="discipline-row">
          {disciplines.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <div className="close-actions">
          <a className="pill pill-solid" href={xProfile} target="_blank" rel="noopener noreferrer">
            X / @Foreignscales <ArrowUpRight />
          </a>
          <a className="pill" href={githubProfile} target="_blank" rel="noopener noreferrer">
            GitHub / Foreignscales <ArrowUpRight />
          </a>
        </div>
      </Tilt>
      <footer className="footer">
        <div className="wrap footer-bar">
          <span>
            <b className="live-dot" /> Foreignscales
          </span>
          <span>Henry · packages, scripts, prompts, open workflows</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </section>
  );
}
