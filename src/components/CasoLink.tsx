import type { AnchorHTMLAttributes } from "react";
import type { CasoId } from "./Casos";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { caso: CasoId; home?: string };

export default function CasoLink({ caso, home = "", ...props }: Props) {
  return <a href={`${home}#caso-${caso}`} {...props} />;
}
