import { ArrowUpRight } from "@/components/icons";
import { githubProfile, xProfile } from "@/lib/content";

const disciplines = [
  { href: "#pillars", label: "AI Systems" },
  { href: "#reels", label: "Motion" },
  { href: "#github", label: "Trading" },
  { href: "#workflows", label: "Workflows" },
];

export function Close() {
  return (
    <section className="close" id="contact">
      <div className="halo" aria-hidden />
      <div className="wrap close-inner">
        <p className="eyebrow on-light">
          <span>06</span> In the open
        </p>
        <h2>
          Built to be
          <br />
          <em>read closely.</em>
        </h2>
        <p className="close-lede">
          Follow the essays, run the reels, copy a workflow, or open the paper desk and check the rules yourself.
        </p>
        <ul className="discipline-row">
          {disciplines.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <div className="close-actions">
          <a className="pill pill-dark" href={xProfile} target="_blank" rel="noopener noreferrer">
            X / @Foreignscales <ArrowUpRight />
          </a>
          <a className="pill pill-dark" href={githubProfile} target="_blank" rel="noopener noreferrer">
            GitHub / Foreignscales <ArrowUpRight />
          </a>
        </div>
      </div>
      <footer className="footer">
        <div className="wrap footer-bar">
          <span>Foreignscales</span>
          <span>Henry · AI systems, cinematic reels, open workflows</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </section>
  );
}
