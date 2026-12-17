import type { Dictionary } from "../i18n";
import { SITE } from "./site";

export function getCredentials(t: Dictionary["sobreMi"]) {
  return [
    { shortLabel: t.degree, label: t.degree, href: SITE.linkedin },
    {
      shortLabel: "AWS Architecting",
      label: "AWS Academy Graduate - Cloud Architecting - Training Badge",
      href: "https://www.credly.com/badges/ba51411b-4c4f-40f0-8bc3-7cb4acf1fdf6/public_url",
    },
    {
      shortLabel: "AWS Developing",
      label: "AWS Academy Graduate - Cloud Developing - Training Badge",
      href: "https://www.credly.com/badges/3d9462a3-589c-4f06-859a-f9d7960a311e/public_url",
    },
    {
      shortLabel: "SQL Server",
      label: "SQL Server para Análisis de Datos",
      href: "https://alison.com/es/verificar/ec0a0b0d9f",
    },
  ];
}
