import { readFileSync } from "node:fs";
import path from "node:path";
import type { ComponentProps } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import Image from "next/image";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { imageSize } from "image-size";
import rehypeShiki from "@shikijs/rehype";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import type { BundledLanguage, ThemeRegistrationRaw } from "shiki";
import { unified } from "unified";

/**
 * Tema de Shiki en tinta: carbón para el código, verde de la marca para las
 * palabras clave y su tono oscuro para los textos; grises de tinta para lo
 * secundario. Sin otros colores (ver DESIGN.md, «Blog») y sin cursivas.
 */
const INK_THEME: ThemeRegistrationRaw = {
  name: "ink",
  type: "light",
  colors: { "editor.background": "#FFFDF8", "editor.foreground": "#24312C" },
  settings: [
    { settings: { foreground: "#24312C", background: "#FFFDF8" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#6B746E" } },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control", "keyword.operator.new"],
      settings: { foreground: "#0F7263", fontStyle: "bold" },
    },
    { scope: ["string", "string.quoted", "markup.inline.raw"], settings: { foreground: "#0A5548" } },
    {
      scope: ["constant.numeric", "constant.language", "constant.character", "support.constant", "variable.other.constant"],
      settings: { foreground: "#3D4B45" },
    },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#16150F", fontStyle: "bold" } },
    { scope: ["entity.name.type", "support.type", "entity.name.class", "entity.name.tag"], settings: { foreground: "#0A5548" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#5F6F69" } },
    { scope: ["markup.heading", "markup.bold"], settings: { foreground: "#16150F", fontStyle: "bold" } },
  ],
};

const LANGS: BundledLanguage[] = ["tsx", "ts", "go", "bash", "toml", "dockerfile", "markdown", "json", "yaml"];

/** Ancho y alto reales de una imagen de `public/`: `next/image` los necesita para no mover el diseño. */
function dimensions(src: string) {
  const { width, height } = imageSize(readFileSync(path.join(process.cwd(), "public", src)));
  if (!width || !height) throw new Error(`Blog: no se pueden leer las medidas de ${src}`);
  return { width, height };
}

function BlogImage({ src, alt }: ComponentProps<"img">) {
  if (typeof src !== "string" || !src.startsWith("/")) throw new Error(`Blog: la imagen ${String(src)} debe estar en public/`);
  if (!alt) throw new Error(`Blog: la imagen ${src} necesita un texto alternativo`);
  return (
    <Image
      src={src}
      alt={alt}
      {...dimensions(src)}
      sizes="(width < 760px) calc(100vw - 40px), 700px"
      className="block h-auto w-full rounded-lg border border-line"
    />
  );
}

/** Enlaces del texto: subrayado nativo (ver DESIGN.md, «Text links»); los externos, sin pasar autoridad de más. */
function BlogLink({ href = "", children, ...props }: ComponentProps<"a">) {
  const external = /^https?:\/\//.test(href) && !href.startsWith("https://pedrofm.dev");
  return (
    <a href={href} {...props} {...(external && { rel: "noopener" })}>
      {children}
    </a>
  );
}

/** Un `#` dentro del texto no puede ser otro `<h1>`: el título de la entrada es el único. */
const Heading2 = (props: ComponentProps<"h2">) => <h2 {...props} />;

/**
 * Cuerpo de una entrada: Markdown (con GFM) a HTML en el build, con el código
 * resaltado por Shiki. Componente de servidor: no envía JS al navegador.
 */
export default async function Markdown({ source }: { source: string }) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeShiki, { theme: INK_THEME, langs: LANGS, defaultLanguage: "text", fallbackLanguage: "text" } as const);
  const tree = await processor.run(processor.parse(source));
  return toJsxRuntime(tree, {
    Fragment,
    jsx,
    jsxs,
    components: { img: BlogImage, a: BlogLink, h1: Heading2 },
  });
}
