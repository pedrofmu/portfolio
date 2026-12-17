import Image from "next/image";
import type { Dictionary } from "../i18n";
import Telar from "./Telar";

type Props = Pick<Dictionary, "hero" | "casos" | "sobreMi">;

export default function Hero({ hero, casos, sobreMi }: Props) {
  return (
    <section id="inicio" data-theme="tinta" aria-labelledby="hero-title" className="cover focus-light">
      <div className="frame spread">
        <h1 id="hero-title">{hero.title.start} <span className="block">{hero.title.highlight}</span> {hero.title.end}</h1>
        <div className="intro">
          <p>{hero.lead}</p>
          <div className="actions flex flex-wrap items-center">
            <a id="hero-contact" className="action-button" href="#contacto">{hero.primary}</a>
            <a href="#casos">{hero.seeProjects}</a>
          </div>
        </div>
        <Image src="/marca/pedro.webp" alt={sobreMi.portraitAlt} width={900} height={900} loading="eager" fetchPriority="high" className="portrait" />
      </div>
      <Telar pause={casos.pause} play={casos.play} />
    </section>
  );
}
