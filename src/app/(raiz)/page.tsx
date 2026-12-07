import { DEFAULT_LOCALE, localePath } from "../../i18n/config";

/** Sin JS ni meta refresh: un enlace al idioma principal. */
export default function RootRedirect() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-cream px-5">
      <a href={localePath(DEFAULT_LOCALE)} className="font-display text-[22px] font-extrabold text-charcoal no-underline">
        pedrofm<span className="text-brand">.</span>
      </a>
    </main>
  );
}
