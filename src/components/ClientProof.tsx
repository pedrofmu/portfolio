import Image from "next/image";
import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import CasoLink from "./CasoLink";
import { GoogleRating } from "./Opiniones";

type Props = {
  lang: Locale;
  t: Pick<Dictionary, "hero" | "opiniones">;
  home?: string;
};

export default function ClientProof({ lang, t, home = "" }: Props) {
  return (
    <div className="bg-mist">
      <div className="frame proof">
        <a href={`${home}#opiniones`} className="inline-flex items-center">
          <GoogleRating lang={lang} t={t.opiniones} />
        </a>
        <div className="flex items-center gap-6 max-[540px]:flex-col max-[540px]:gap-1">
          <span>{t.hero.clients}</span>
          <div className="client-logos">
            <CasoLink home={home} caso="biocultura">
              <Image src="/assets/clientes/biocultura.png" alt="BioCultura" width={112} height={38} />
            </CasoLink>
            <CasoLink home={home} caso="apcoatings">
              <Image src="/assets/clientes/apcoatings.png" alt="AP Coatings" width={38} height={38} className="rounded-full" />
            </CasoLink>
            <CasoLink home={home} caso="signature-recognition">
              <Image src="https://jield.dev/jield-logo.svg" alt="Jield.NL" width={88} height={38} referrerPolicy="no-referrer" />
            </CasoLink>
          </div>
        </div>
      </div>
    </div>
  );
}
