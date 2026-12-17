const paths = {
  check: "M2 8L6 12L14 4",
  cross: "M3 3L13 13M13 3L3 13",
  plus: "M8 2V14M2 8H14",
  copy: "M2 6H10V14H2ZM6 4V2H14V10H12",
  download: "M8 1V11M4 7L8 11L12 7M1 14H15",
  down: "M8 1V14M3 9L8 14L13 9",
  external: "M3 13L13 3M4 3H13V12",
};

type IconProps = {
  name: keyof typeof paths;
  size?: number;
  className?: string;
};

export function Icon({ name, size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function CheckBox({ small = false }: { small?: boolean }) {
  return (
    <span className={`grid shrink-0 place-items-center border border-current text-brand ${small ? "size-6" : "size-8"}`}>
      <Icon name="check" size={small ? 12 : 16} />
    </span>
  );
}
