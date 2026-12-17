import { VIDEO_LOCALE, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import ProjectDemo from "./ProjectDemo";
import { postPath } from "../lib/blogRoutes";
import { ExternalArrow, Section } from "./ui";

export type CasoId = keyof typeof projects;

const projects = {
  primilla: { href: "https://jield.dev", cover: "primilla" },
  biocultura: {
    href: "https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_saas-intranet-gestiaejndeeventos-ugcPost-7480987992707284992-JmTG/",
    cover: "intranet_biocultura",
  },
  apcoatings: { href: "https://apcoatings.net", cover: "apcoatings" },
  "signature-recognition": { href: "https://jield.dev", cover: "signature-recognition" },
};

export default function Casos({ lang, t, newTab }: {
  lang: Locale; t: Dictionary["casos"]; newTab: string;
}) {
  const locale = VIDEO_LOCALE[lang];

  return (
    <Section id="casos" tone="paper" labelledBy="casos-title">
      <div className="frame">
        <h2 id="casos-title" className="mb-8">{t.title}</h2>
        <div className="border-b border-line">
          {(Object.keys(projects) as CasoId[]).map((id) => {
            const item = t.items[id];
            const { href, cover } = projects[id];
            return (
              <article id={`caso-${id}`} key={id} className="project" aria-labelledby={`caso-${id}-title`}>
                <header className="project-heading">
                  <h3 id={`caso-${id}-title`}>{item.name}</h3>
                  <a className="inline-flex min-h-11 items-center gap-2 font-bold underline underline-offset-4"
                    href={href} target="_blank" rel="noopener">
                    {item.linkLabel} <ExternalArrow /><span className="sr-only"> {newTab}</span>
                  </a>
                  <p>{item.result}</p>
                </header>
                <ProjectDemo
                  src={`/assets/casos/video_demos/${id}-demo-${locale}.mp4`}
                  poster={`/assets/casos/${cover}.webp`}
                  description={"videoLabel" in item ? item.videoLabel : undefined}
                  play={t.play}
                  pause={t.pause}
                  titleId={`caso-${id}-title`}
                />
                <a className="project-link text-link inline-flex min-h-11 items-center font-bold underline underline-offset-4"
                  href={postPath({ lang, slug: id })}>
                  {t.readFull}<span className="sr-only"> · {item.name}</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
