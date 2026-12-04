import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import HeroBackground from "./HeroBackground";
import HeroResults from "./HeroResults";
import LanguageSwitcher from "./LanguageSwitcher";
import { SECTION_IDS } from "./sections";
import MobileNavigation from "./MobileNavigation";

/** Retraso de `animate-fade-up`. La entrada va con CSS: arranca en cuanto se
 * pinta el HTML, sin esperar a que cargue el JS. */
const fadeUp = (delay: number) => ({ animationDelay: `${delay}s` });

type HeroProps = {
  lang: Locale;
  t: Dictionary["hero"];
  nav: Dictionary["nav"];
};

/**
 * Hero de la home. Es un componente de servidor: el fondo (`HeroBackground`)
 * es una imagen y CSS, y solo el menú, el selector de idioma y la tira de
 * casos de tablet (`HeroResults`) se hidratan.
 */
export default function Hero({ lang, t, nav }: HeroProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream"
    >
      <HeroBackground />

      <header
        style={fadeUp(0)}
        className="animate-fade-up relative z-[2] mx-auto flex w-full max-w-[1320px] items-center justify-between px-[clamp(20px,5vw,68px)] py-[clamp(18px,2.2vw,26px)]"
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
          </nav>
          <LanguageSwitcher lang={lang} label={nav.language} />
          <MobileNavigation t={nav} />
        </div>
      </header>

      {/* En móvil (también en horizontal), `pb` deja libre la franja de abajo
          para la peña del cuadro: con un texto largo o una pantalla baja, el
          hero crece en lugar de taparla con los botones. */}
      <div
        className="relative z-[1] mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-[minmax(0,1.42fr)_minmax(310px,0.58fr)] content-start items-start gap-[clamp(48px,7vw,104px)] px-[clamp(20px,5vw,68px)] pt-[clamp(28px,7vh,84px)] pb-[clamp(72px,10vh,128px)] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:pt-12 max-[900px]:content-stretch max-[900px]:items-center max-[620px]:content-start max-[620px]:items-start max-[620px]:gap-7 max-[620px]:pt-10 max-[620px]:pb-[290px] [@media(max-width:900px)_and_(max-height:500px)]:pb-[270px]"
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
              className="inline-flex items-center justify-center rounded-[13px] bg-brand px-7 py-[15px] text-[16px] font-bold text-cream no-underline shadow-[0_12px_30px_rgba(15,114,99,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:text-cream max-[620px]:flex-[1_1_140px] max-[620px]:px-3.5 max-[620px]:whitespace-nowrap max-[620px]:py-[14px] max-[620px]:text-[15px]"
            >
              {t.primary}
            </a>
            <a
              href="#casos"
              className="inline-flex items-center justify-center rounded-[13px] border border-[#CBC4B4] bg-cream/70 px-7 py-[15px] text-[16px] font-bold text-charcoal no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-cream hover:text-brand max-[620px]:flex-[1_1_140px] max-[620px]:px-3.5 max-[620px]:whitespace-nowrap max-[620px]:py-[14px] max-[620px]:text-[15px]"
            >
              {t.secondary}
            </a>
          </div>
        </div>

        <HeroResults t={t} />
      </div>

      <div className="pointer-events-none absolute right-0 bottom-5 left-0 z-[1] flex justify-center text-[#758078] max-[620px]:hidden [@media(max-width:900px)_and_(max-height:500px)]:hidden">
        <svg
          className="animate-bobble"
          width="19"
          height="19"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 7.5 10 13.5 16 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
