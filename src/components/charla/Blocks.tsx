import { CheckBox, Icon } from "../Icons";
import type { ReactNode } from "react";

import type { Locale } from "../../i18n/config";
import { SKILLS } from "../../i18n/charla/skills";
import { SOURCES } from "../../i18n/charla/sources";
import type { Block, Download, TalkDictionary } from "../../i18n/charla/types";
import { talkPath } from "../../lib/charla";
import { readTalkFile } from "../../lib/charlaFiles";
import { ExternalArrow } from "../ui";
import CopyButton from "./CopyButton";
import Rich, { linkClass } from "./Rich";

type Ctx = { lang: Locale; t: TalkDictionary; newTab: string };

const bodyText = "text-[17px] leading-[1.68] text-ink-soft text-pretty";
const slip = "rounded-none border border-line bg-paper shadow-soft";
/** Fila de una lista rayada (definiciones, índice, preguntas). */
const ruled = "border-t border-line py-5 first:border-t-0 first:pt-0";

function Downloads({ items }: { items: Download[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            download
            className="group inline-flex min-h-11 items-center gap-3 text-[16px] font-semibold text-brand no-underline text-link"
          >
            <Icon name="download" className="shrink-0" />
            <span className="underline underline-offset-4">
              {item.label}
            </span>
            <span className="text-[14px] font-normal text-muted">{item.meta}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Texto para copiar: prompt corto o plantilla larga. */
function CopySheet({
  title,
  text,
  ctx,
  children,
}: {
  title?: string;
  text: string;
  ctx: Ctx;
  children?: ReactNode;
}) {
  return (
    <figure className={`${slip} m-0 overflow-hidden print:shadow-none`}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 max-[620px]:px-4">
        <figcaption className="text-[15px] font-semibold text-ink">{title}</figcaption>
        <CopyButton text={text} label={ctx.t.ui.copy} done={ctx.t.ui.copied} name={title} />
      </div>
      <pre className="m-0 px-5 py-4 font-body text-[15.5px] leading-[1.62] whitespace-pre-wrap text-ink max-[620px]:px-4">
        {text}
      </pre>
      {children}
    </figure>
  );
}

function renderBlock(block: Block, key: number, ctx: Ctx) {
  const { lang, t, newTab } = ctx;
  const rich = (text: string) => <Rich text={text} lang={lang} newTab={newTab} />;

  switch (block.type) {
    case "p":
      return (
        <p key={key} className={`m-0 max-w-[68ch] ${bodyText}`}>
          {rich(block.text)}
        </p>
      );

    case "list":
      return (
        <ul key={key} className={`m-0 flex max-w-[68ch] list-none flex-col gap-2.5 p-0 ${bodyText}`}>
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[14px] h-0.5 w-3.5 shrink-0 bg-rust" />
              <span>{rich(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol key={key} className={`m-0 flex max-w-[68ch] list-none flex-col gap-3 p-0 ${bodyText}`}>
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4">
              <span className="w-5 shrink-0 font-display text-[19px] leading-[1.5] font-bold text-ink" aria-hidden="true">
                {i + 1}
              </span>
              <span>{rich(item)}</span>
            </li>
          ))}
        </ol>
      );

    case "defs":
      return (
        <dl key={key} className="m-0 max-w-[720px]">
          {block.items.map((item) => (
            <div key={item.term} className={ruled}>
              <dt className="font-display text-[20px] leading-[1.25] font-semibold tracking-[-0.015em] text-ink">
                {item.term}
              </dt>
              <dd className={`m-0 mt-1.5 ${bodyText}`}>{rich(item.body)}</dd>
            </div>
          ))}
        </dl>
      );

    case "prompt":
      return (
        <div key={key} className="flex max-w-[760px] flex-col gap-3">
          <CopySheet title={block.title} text={block.text} ctx={ctx} />
          {block.note ? <p className="m-0 text-[15px] leading-[1.6] text-muted text-pretty">{rich(block.note)}</p> : null}
        </div>
      );

    case "file":
      return (
        <div key={key} className="flex max-w-[760px] flex-col gap-4">
          <CopySheet title={block.title} text={readTalkFile(lang, block.file)} ctx={ctx} />
          {block.downloads ? <Downloads items={block.downloads} /> : null}
        </div>
      );

    case "table":
      return (
        <div key={key} className="max-w-[880px]">
          {/* Escritorio: tabla. Móvil: cada fila es una ficha con sus etiquetas. */}
          <table className="hidden w-full border-collapse text-left text-[15.5px] leading-[1.55] md:table print:table">
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="border-b-[1.5px] border-line py-3 pr-5 align-bottom font-semibold text-ink">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-line align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={`py-3.5 pr-5 ${i === 0 ? "font-semibold text-ink" : "text-ink-soft"}`}>
                      {rich(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="m-0 flex list-none flex-col p-0 md:hidden print:hidden">
            {block.rows.map((row) => (
              <li key={row.join("|")} className={ruled}>
                <p className="m-0 font-display text-[18px] leading-[1.3] font-semibold text-ink">{rich(row[0])}</p>
                <dl className="m-0 mt-2 flex flex-col gap-2">
                  {row.slice(1).map((cell, i) => (
                    <div key={i}>
                      <dt className="text-[13.5px] font-semibold text-muted">{block.head[i + 1]}</dt>
                      <dd className="m-0 text-[16px] leading-[1.55] text-ink-soft">{rich(cell)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      );

    case "note":
      return (
        <p
          key={key}
          className="m-0 max-w-[720px] rounded-none border border-rust-light bg-mist px-5 py-4 text-[15.5px] leading-[1.62] text-ink text-pretty"
        >
          {rich(block.text)}
        </p>
      );

    case "resources":
      return (
        <ul key={key} aria-label={t.ui.resourcesLabel} className="m-0 max-w-[760px] list-none border-b border-line p-0">
          {block.items.map((item) => (
            <li key={item.resource} className="border-t border-line">
              <a href={talkPath(lang, item.resource)} className="group flex min-h-11 flex-col gap-1 py-4 no-underline">
                <span className="font-display text-[clamp(20px,2.2vw,24px)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink linked-title">
                  {t.ui.resourceNames[item.resource]}
                </span>
                <span className="text-[16px] leading-[1.5] text-ink-soft text-pretty">{item.body}</span>
              </a>
            </li>
          ))}
        </ul>
      );

    case "downloads":
      return <Downloads key={key} items={block.items} />;

    case "posters": {
      const posters = [
        { src: "/assets/charla/cartel-mal.webp", alt: t.ui.posters.badAlt, caption: t.ui.posters.badCaption, tilt: "" },
        { src: "/assets/charla/cartel-bien.webp", alt: t.ui.posters.goodAlt, caption: t.ui.posters.goodCaption, tilt: "" },
      ];
      return (
        <div key={key} className="grid max-w-[820px] grid-cols-2 gap-8 max-[620px]:grid-cols-1 max-[620px]:gap-10">
          {posters.map((poster) => (
            <figure key={poster.src} className="m-0 flex flex-col gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- export estático: sin optimizador */}
              <img
                src={poster.src}
                alt={poster.alt}
                width={720}
                height={1022}
                loading="lazy"
                decoding="async"
                className={`${poster.tilt} h-auto w-full rounded-none border-[6px] border-paper shadow-soft ring-1 ring-line max-[620px]:mx-auto max-[620px]:max-w-[340px]`}
              />
              <figcaption className="text-[15.5px] leading-[1.6] text-ink-soft text-pretty">{rich(poster.caption)}</figcaption>
            </figure>
          ))}
        </div>
      );
    }

    case "skill": {
      const skill = SKILLS[block.id];
      const text = t.skills[block.id];
      return (
        <article key={key} id={`skill-${block.id}`} className="max-w-[760px] scroll-mt-6 border-t border-line pt-6">
          <h3 className="m-0 font-display text-[clamp(21px,2.3vw,25px)] leading-[1.25] font-bold tracking-[-0.02em] text-ink text-balance">
            <span translate="no">{skill.name}</span>
            <span className="font-semibold text-ink-soft">: {text.title}</span>
          </h3>
          <p className={`mt-2 mb-0 max-w-[68ch] ${bodyText}`}>{rich(text.body)}</p>
          <p className="mt-2 mb-3 text-[14.5px] leading-[1.55] text-muted">
            {t.ui.skillBy(skill.author, skill.repo.name, skill.repo.starsK)}
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {"zip" in skill && skill.zip ? (
              <Downloads items={[{ href: skill.zip, label: t.ui.downloadZip, meta: t.ui.zipMeta }]} />
            ) : null}
            <a href={skill.url} target="_blank" rel="noopener" className={`${linkClass} group inline-flex min-h-11 items-center text-[16px]`}>
              {t.ui.viewSource}
              <ExternalArrow className="ml-1" />
              <span className="sr-only"> {newTab}</span>
            </a>
          </div>
        </article>
      );
    }

    case "faq":
      return (
        <div key={key} className="max-w-[760px]">
          {block.items.map((item) => (
            <div key={item.q} className={ruled}>
              <h3 className="m-0 font-display text-[20px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink text-balance">
                {item.q}
              </h3>
              <div className="mt-2 flex flex-col gap-3">
                {item.a.map((paragraph) => (
                  <p key={paragraph} className={`m-0 ${bodyText}`}>
                    {rich(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "ideas":
      return (
        <ol key={key} className="m-0 flex max-w-[760px] list-none flex-col gap-4 p-0">
          {block.items.map((item, i) => (
            <li
              key={item}
              className={`${slip} flex items-start gap-4 px-5 py-4 ${["", "", ""][i % 3]}`}
            >
              <CheckBox />
              <span className="font-display text-[clamp(18px,2vw,21px)] leading-[1.35] font-semibold tracking-[-0.015em] text-ink">
                {rich(item)}
              </span>
            </li>
          ))}
        </ol>
      );

    case "sources":
      return (
        <ol key={key} className="m-0 max-w-[760px] list-none p-0">
          {block.ids.map((id) => {
            const source = SOURCES[id];
            const text = t.sources[id];
            return (
              <li key={id} id={id.toLowerCase()} className={`${ruled} scroll-mt-6`}>
                <h3 className="m-0 text-[17px] leading-[1.45] font-semibold text-ink text-pretty">{text.title}</h3>
                <p className={`mt-1.5 mb-0 ${bodyText}`}>{rich(text.claim)}</p>
                <p className="mt-2 mb-0 text-[14.5px] text-muted">
                  {t.ui.where}: {source.slides.length ? t.ui.slides(source.slides) : t.ui.notOnScreen}
                </p>
                <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-5 p-0">
                  {source.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener" className={`${linkClass} group inline-flex min-h-11 items-center text-[15px]`}>
                        {link.label}
                        <ExternalArrow className="ml-1" />
                        <span className="sr-only"> {newTab}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      );
  }
}

export default function Blocks({ blocks, ...ctx }: { blocks: Block[] } & Ctx) {
  return <div className="flex flex-col gap-7">{blocks.map((block, i) => renderBlock(block, i, ctx))}</div>;
}
