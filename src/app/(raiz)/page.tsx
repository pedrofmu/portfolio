import BrandName from "next/image";
import { DEFAULT_LOCALE, localePath } from "../../i18n/config";

/** Sin JS ni meta refresh: un enlace al idioma principal. */
export default function RootRedirect() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-paper px-5">
      <a href={localePath(DEFAULT_LOCALE)} className="font-display text-[22px] font-extrabold text-ink no-underline">
        <BrandName src="/marca/nombre-tinta.svg" width={226} height={16} alt="Pedro Fernández Muñoz" className="w-[clamp(150px,48vw,226px)]" />
      </a>
    </main>
  );
}
