import type { AnchorHTMLAttributes } from "react";
import type { CasoId } from "./Casos";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { caso: CasoId };

export default function CasoLink({ caso, ...props }: Props) {
  return <a href={'#caso-' + caso} {...props} />;
}
