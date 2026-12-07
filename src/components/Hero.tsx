import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import HeroBackground from "./HeroBackground";
import HeroDemo, { type HeroDemoTextos } from "./HeroDemo";
import LanguageSwitcher from "./LanguageSwitcher";
import { SECTION_IDS } from "./sections";
import { blogPath } from "../lib/blogRoutes";
import MobileNavigation from "./MobileNavigation";
import { InkButtonLabel } from "./ui";

/** Retraso de `animate-fade-up`. La entrada va con CSS: arranca en cuanto se
 * pinta el HTML, sin esperar a que cargue el JS. */
const fadeUp = (delay: number) => ({ animationDelay: `${delay}s` });

type HeroProps = {
  lang: Locale;
  t: Dictionary["hero"];
  nav: Dictionary["nav"];
  /** Nombres, descripciones y botón de los vídeos: los mismos que en Casos. */
  casos: Dictionary["casos"];
};

/** Solo lo que necesita la lámina de demos, para no mandar todo Casos al cliente otra vez. */
const demoTextos = (t: Dictionary["hero"], casos: Dictionary["casos"]): HeroDemoTextos => ({
  label: t.demoLabel,
  seeProjects: t.seeProjects,
  pick: t.demoPick,
  pause: casos.pause,
  play: casos.play,
  items: Object.fromEntries(
    Object.entries(casos.items).map(([id, item]) => [
      id,
      { name: item.name, videoLabel: item.videoLabel },
    ]),
  ) as HeroDemoTextos["items"],
});

/**
 * Hero de la home. Es un componente de servidor: el fondo (`HeroBackground`)
 * es una imagen y CSS, y solo el menú, el selector de idioma y la lámina de
 * demos (`HeroDemo`) se hidratan.
 */
export default function Hero({ lang, t, nav, casos }: HeroProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream"
    >
      <HeroBackground />

      <header
        className="relative z-[2] mx-auto flex w-full max-w-[1320px] items-center justify-between px-[clamp(20px,5vw,68px)] py-[clamp(18px,2.2vw,26px)]"
      >
        <a
          href="#inicio"
          aria-label={nav.home}
          className="font-display text-[22px] font-extrabold text-charcoal no-underline"
        >
          pedrofm<span className="text-brand">.</span>
        </a>
        <div className="flex items-center gap-2 lg:gap-[18px]">
          <nav
            aria-label={nav.label}
            className="hidden items-center gap-[26px] lg:flex"
          >
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-[13.5px] font-semibold tracking-[0.02em] text-[#5E6B64] no-underline transition-colors duration-200 hover:text-brand"
              >
                {nav.sections[id]}
              </a>
            ))}
            <a
              href={blogPath(lang)}
              className="text-[13.5px] font-semibold tracking-[0.02em] text-[#5E6B64] no-underline transition-colors duration-200 hover:text-brand"
            >
              {nav.blog}
            </a>
          </nav>
          <LanguageSwitcher lang={lang} label={nav.language} />
          <MobileNavigation t={nav} blogHref={blogPath(lang)} />
        </div>
      </header>

      {/* En una columna (tablet y móvil, también en horizontal), `pb` deja
          libre la franja de abajo para la peña del cuadro: con la lámina de
          demos, un texto largo o una pantalla baja, el hero crece en lugar de
          taparla. */}
      <div
        className="relative z-[1] mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-[minmax(0,1fr)_clamp(360px,29vw,430px)] content-start items-center gap-[clamp(40px,5vw,80px)] px-[clamp(20px,5vw,68px)] pt-[clamp(28px,7vh,84px)] pb-[clamp(72px,10vh,128px)] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:pt-12 max-[900px]:pb-[270px] max-[620px]:gap-7 max-[620px]:pt-10 max-[620px]:pb-[250px] [@media(max-width:900px)_and_(max-height:500px)]:pb-[270px]"
      >
        <div className="min-w-0 max-w-[860px]">
          {/* Sin `fadeUp`: el h1 es el LCP y se pinta en cuanto llega, sin
              esperar a ninguna entrada. Lo anima el subrayado. */}
          <h1
            id="hero-title"
            className="m-0 max-w-[820px] font-display text-[clamp(3.25rem,5.8vw,6rem)] leading-[0.99] font-bold tracking-[-0.052em] text-[#171915] text-balance max-[620px]:text-[clamp(2.55rem,12vw,3.75rem)]"
          >
            {t.title.start}{" "}
            <span className="relative inline-block text-brand">
              {t.title.highlight}
              <svg
                viewBox="0 0 420 15"
                preserveAspectRatio="none"
                className="absolute -bottom-[5px] left-0 h-[11px] w-full overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M4 9.5C91 4.2 241 3.5 416 7.4"
                  pathLength={1}
                  className="animate-brush"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  filter="url(#ink-edge)"
                />
              </svg>
            </span>{" "}
            {t.title.end}
          </h1>

          <p
            style={fadeUp(0.08)}
            className="animate-fade-up mt-7 max-w-[700px] text-[clamp(1.05rem,1.5vw,1.27rem)] leading-[1.58] text-[#3E4641] text-balance max-[620px]:mt-6"
          >
            {t.lead}
          </p>

          <div
            style={fadeUp(0.14)}
            className="animate-fade-up mt-7 flex flex-wrap gap-3.5 max-[620px]:mt-6 max-[620px]:gap-2.5"
          >
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-[13px] bg-brand px-7 py-[15px] text-[16px] font-bold text-cream no-underline shadow-[0_12px_30px_rgba(15,114,99,0.2)] ink-button hover:text-cream max-[620px]:flex-[1_1_140px] max-[620px]:px-3.5 max-[620px]:whitespace-nowrap max-[620px]:py-[14px] max-[620px]:text-[15px]"
            >
              <InkButtonLabel touchArrow>{t.primary}</InkButtonLabel>
            </a>
          </div>
        </div>

        <HeroDemo lang={lang} t={demoTextos(t, casos)} />
      </div>
    </section>
  );
}
