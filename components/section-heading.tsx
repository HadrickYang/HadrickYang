import { Reveal } from "./reveal";

// 板块统一的小标题样式
export function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <Reveal>
      <div className="mb-12 flex items-baseline gap-3">
        <span className="text-sm font-medium tabular-nums text-faint">
          {index}
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
