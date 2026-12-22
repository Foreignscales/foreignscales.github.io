import { ArrowUpRight } from "@/components/icons";
import { Tilt } from "@/components/Tilt";
import { articles } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Articles() {
  const [feature, ...rest] = articles;

  return (
    <section id="articles" className="articles">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span>04</span> Essays
          </p>
          <div>
            <h2>Written to be read closely.</h2>
            <p>Long-form pieces on X. AI, markets, and the builders in between. Every essay opens on the original post.</p>
          </div>
        </div>

        <Tilt className="feature">
          <a href={feature.href} target="_blank" rel="noopener noreferrer">
            <div className="story-media">
              {feature.image ? <img src={feature.image} alt={feature.imageAlt ?? ""} /> : null}
            </div>
            <div className="story-body">
              <p className="eyebrow">
                <span>{feature.index}</span> {feature.kicker}
              </p>
              <h3>{feature.title}</h3>
              <p>{feature.dek}</p>
              <span className="text-link">
                Read on X <ArrowUpRight />
              </span>
            </div>
          </a>
        </Tilt>

        <div className="story-grid">
          {rest.map((article) => (
            <Tilt key={article.id} className="story">
              <a href={article.href} target="_blank" rel="noopener noreferrer">
                <div className={cn("story-media", article.plate === "type" && "is-type", article.contain && "is-contain")}>
                  {article.plate === "type" ? (
                    <div className="type-plate">
                      <span>{article.kicker}</span>
                      <strong>{article.typeLine}</strong>
                    </div>
                  ) : article.image ? (
                    <img src={article.image} alt={article.imageAlt ?? ""} />
                  ) : null}
                </div>
                <div className="story-body">
                  <p className="eyebrow">
                    <span>{article.index}</span> {article.kicker}
                  </p>
                  <h3>{article.title}</h3>
                  <p>{article.dek}</p>
                  <span className="text-link">
                    Read on X <ArrowUpRight />
                  </span>
                </div>
              </a>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
