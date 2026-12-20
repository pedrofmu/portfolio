const paths = {
  crm: "M3 1.5H14V14.5H3ZM1 5H5M1 11H5M10.5 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM5 12a3.5 3.5 0 0 1 7 0",
  erp: "M1.5 1.5H6V6H1.5ZM10 1.5H14.5V6H10ZM1.5 10H6V14.5H1.5ZM10 10H14.5V14.5H10Z",
  cuadros: "M1 14H15M3 12V7M8 12V2M13 12V5",
  tienda: "M1 2H3L5 10H13L15 5H4M7 13a1 1 0 1 1-2 0 1 1 0 1 1 2 0ZM14 13a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  automatizaciones: "M2 7V4H14M11 1L14 4L11 7M14 9V12H2M5 9L2 12L5 15",
  agentes: "M6 1H10V5H6ZM8 5V8M3 11V8H13V11M1 11H5V15H1ZM11 11H15V15H11Z",
  chatbots: "M1.5 2H14.5V11H7L3 14V11H1.5ZM4 6.5H5.5M7.25 6.5H8.75M10.5 6.5H12",
  mcp: "M6 5H4a3 3 0 0 0 0 6H6M10 5H12a3 3 0 0 1 0 6H10M5 8H11",
  soluciones: "M5 4L1 8L5 12M11 4L15 8L11 12M9 2L7 14",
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
