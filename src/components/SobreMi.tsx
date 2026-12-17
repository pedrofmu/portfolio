import Image from "next/image";
import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { getCredentials } from "../lib/credentials";
import { GOOGLE_REVIEWS } from "../lib/reviews";
import Reveal from "./Reveal";
import { ExternalArrow, containerClass } from "./ui";

type SobreMiProps = {
  lang: Locale;
  t: Dictionary["sobreMi"];
  newTab: string;
};

export default function SobreMi({ lang, t, newTab }: SobreMiProps) {
  const rating = GOOGLE_REVIEWS.rating.toLocaleString(lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-title"
      className="bg-mist py-14 text-ink min-[821px]:py-[90px]"
    >
      <Reveal
        className={`${containerClass} grid items-center gap-8 max-[820px]:max-w-[560px] min-[821px]:grid-cols-[0.82fr_1fr] min-[821px]:gap-[5vw] xl:gap-16`}
      >
        <Image
          src="/marca/pedro.webp"
          alt={t.portraitAlt}
          width={900}
          height={900}
          className="w-full justify-self-center rounded-full max-[820px]:w-[min(64vw,300px)]"
        />
        <div className="text-[17px] leading-[1.55] text-pretty">
          <h2 id="sobre-mi-title">
            <Image src="/marca/nombre-tinta.svg" alt="Pedro Fernández Muñoz" width={1188} height={82} className="w-full" />
          </h2>
          <p className="mt-5">{t.intro}</p>
          <ul className="mt-7 flex flex-wrap gap-2 text-[15px]">
            {getCredentials(t).map(({ shortLabel, label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  title={label}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 border border-ink px-3 py-1.5 text-ink hover:bg-ink hover:text-rust-light focus-visible:bg-ink focus-visible:text-rust-light"
                >
                  {shortLabel} <ExternalArrow className="shrink-0" />
                  <span className="sr-only">{shortLabel !== label ? ` (${label})` : ""} {newTab}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 italic">{t.story}</p>
          <p className="mt-5 border-t pt-5 text-base">{t.summary.replace("{rating}", rating)}</p>
        </div>
      </Reveal>
    </section>
  );
}
