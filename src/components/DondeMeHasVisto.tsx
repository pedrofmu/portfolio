import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { TALK_POST_SLUG } from "../lib/charla";
import { postPath } from "../lib/blogRoutes";
import { SITE } from "../lib/site";
import { ExternalArrow, Section, containerClass } from "./ui";

type Textos = Dictionary["apariciones"];

/** Lo que no cambia con el idioma; los textos están en el diccionario (`apariciones.items`). */
type Aparicion = {
  id: keyof Textos["items"];
  /** Una URL es un enlace externo (pestaña nueva); una función, una página de la web en el idioma actual. */
  href: string | ((lang: Locale) => string);
};

const apariciones: Aparicion[] = [
  {
    id: "iaSinHumo",
    href: (lang) => postPath({ lang, slug: TALK_POST_SLUG }),
  },
  {
    id: "medium",
    href: SITE.medium,
  },
  {
    id: "biocultura",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7392583558046855168/",
  },
  {
    id: "cvSkills",
    href: "https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_cvskills2025-activity-7314586832254513152-YHW3",
  },
];

type DondeMeHasVistoProps = {
  lang: Locale;
  t: Textos;
  /** «(se abre en una pestaña nueva)» para los enlaces externos. */
  newTab: string;
};

export default function DondeMeHasVisto({ lang, t, newTab }: DondeMeHasVistoProps) {
  return (
    <Section id="donde-me-has-visto" tone="paper" labelledBy="apariciones-title">
      <div className={containerClass}>
        <h2 id="apariciones-title" className="mb-10">{t.title}</h2>
        {apariciones.map(({ id, href }) => {
          const item = t.items[id];
          const external = typeof href === "string";
          return (
            <a key={id} href={external ? href : href(lang)}
              {...(external && { target: "_blank", rel: "noopener" })}
              className="group grid items-center gap-3 border-t border-line py-6 md:grid-cols-[1fr_2fr_1fr]">
              <span className="text-muted">{item.category}</span>
              <h3 className="font-display text-3xl text-ink">{item.title}</h3>
              <span className="inline-flex items-center gap-2 underline underline-offset-4 md:justify-self-end">
                {item.linkLabel}
                {external && <><ExternalArrow /><span className="sr-only">{newTab}</span></>}
              </span>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
