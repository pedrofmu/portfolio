import { getCredentials } from "../../lib/credentials";
import { SITE } from "../../lib/site";
import { DEFAULT_LOCALE, LOCALES, LOCALE_NAMES, localePath } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { getTalkDictionary } from "../../i18n/charla";
import { talkPath } from "../../lib/charla";
import { blogPath, getBlogPosts, postPath, servicePath } from "../../lib/blog";
import { appIaPath } from "../../lib/appIa";

// `output: export` lo escribe como fichero estático (`out/llms.txt`) en el build.
export const dynamic = "force-static";

/**
 * `/llms.txt`: resumen en Markdown para asistentes de IA (ChatGPT, Claude,
 * Perplexity…), que así no tienen que deducir la propuesta del HTML. Sale
 * entero de los diccionarios: cambia un texto allí y cambia aquí, sin copia a
 * mano. En castellano, que es el idioma por defecto; los otros, enlazados.
 * Google no lo usa para posicionar: el SEO normal sigue en metadatos y JSON-LD.
 */
export function GET() {
  const t = getDictionary(DEFAULT_LOCALE);
  const talk = getTalkDictionary(DEFAULT_LOCALE);
  const appIa = `${SITE.url}${appIaPath(DEFAULT_LOCALE)}`;
  const headline = [t.hero.title.start, t.hero.title.highlight, t.hero.title.end]
    .filter(Boolean)
    .join(" ");

  const lines = [
    `# ${SITE.legalName} · ${SITE.url.replace("https://", "")}`,
    "",
    `> ${t.meta.description}`,
    "",
    `**${headline}.** ${t.hero.lead}`,
    "",
    `## ${t.servicios.title}`,
    "",
    t.servicios.intro,
    "",
    ...t.servicios.groups.flatMap(({ title, items, from }) => [
      `### ${title}`,
      ...(from ? [`${from.price}, ${from.time.toLowerCase()}.`, ""] : []),
      ...items.map(({ title, slug, lead, offer }) =>
        [
          `- [${title}](${SITE.url}${servicePath(DEFAULT_LOCALE, slug)}): ${lead}`,
          offer && `${offer.price}, ${offer.time.toLowerCase()}.`,
          offer?.note,
        ].filter(Boolean).join(" "),
      ),
      "",
    ]),
    t.servicios.pricesNote,
    "",
    `### [${t.appIa.hero.title}](${appIa})`,
    "",
    t.appIa.hero.lead,
    "",
    ...t.appIa.precios.plans.map((plan) => `- **${plan.name}:** ${plan.price}. ${plan.items.join(", ")}.`),
    "",
    ...t.appIa.faq.items.flatMap((item) => [`**${item.q}** ${item.a}`, ""]),
    "",
    `## ${t.proceso.title}`,
    "",
    t.proceso.lead,
    "",
    ...t.proceso.items.map((item) => `- **${item.title}:** ${item.body}`),
    "",
    `## ${t.casos.title}`,
    "",
    ...Object.entries(t.casos.items).map(
      ([slug, caso]) => `- [${caso.name}](${SITE.url}${postPath({ lang: DEFAULT_LOCALE, slug })}): ${caso.result}`,
    ),
    "",
    `## ${t.nav.sections["sobre-mi"]}`,
    "",
    t.sobreMi.intro,
    "",
    t.sobreMi.story,
    "",
    ...getCredentials(t.sobreMi).map(({ label, href }) => `- [${label}](${href})`),
    "",
    `## ${t.contacto.title}`,
    "",
    t.contacto.lead,
    "",
    `- Email: ${SITE.email}`,
    `- Teléfono y WhatsApp: ${SITE.phone}`,
    `- ${t.footer.place}. ${t.footer.tagline}`,
    `- [LinkedIn](${SITE.linkedin}) · [Medium](${SITE.medium})`,
    "",
    "## Páginas",
    "",
    ...LOCALES.map(
      (locale) => `- [${LOCALE_NAMES[locale]}](${SITE.url}${localePath(locale)}): ${getDictionary(locale).meta.title}`,
    ),
    `- [${t.appIa.metaTitle}](${appIa}): ${t.appIa.description}`,
    `- [${talk.home.title}](${SITE.url}${talkPath(DEFAULT_LOCALE)}): ${talk.home.description}`,
    `- [${t.blog.title}](${SITE.url}${blogPath(DEFAULT_LOCALE)}): ${t.blog.description}`,
    "",
    `## ${t.nav.blog}`,
    "",
    ...getBlogPosts().map((post) => `- [${post.title}](${SITE.url}${postPath(post)}) (${post.lang}, ${post.date}): ${post.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
