import type { Dictionary } from "../i18n";

type Props = {
  t: Dictionary["servicios"]["destacado"];
  href: string;
};

export default function ServicioDestacado({ t, href }: Props) {
  return (
    <div className="mt-10 grid items-center gap-4 bg-mist p-5 sm:p-8 lg:grid-cols-[1fr_auto_auto] lg:gap-8">
      <div>
        <h3 className="font-display text-balance text-[30px] sm:text-[32px] leading-[1.05]">{t.title}</h3>
        <p className="mt-2 max-w-[48ch] leading-snug text-pretty">{t.lead}</p>
      </div>
      <ul role="list" className="leading-snug">
        {t.prices.map((price) => <li key={price}>{price}</li>)}
      </ul>
      <a
        href={href}
        className="inline-flex min-h-12 items-center justify-center action-button px-5 py-2 font-bold sm:justify-self-start"
      >
        {t.more}
      </a>
    </div>
  );
}
