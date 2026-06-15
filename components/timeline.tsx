import { timeline } from "@/data/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Timeline() {
  return (
    <section id="timeline" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <SectionHeading index="03" title="经历 / 时间线" />

        <div className="relative">
          {/* 竖向连接线 */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <Reveal key={item.period + item.role} delay={i * 80}>
                <div className="relative pl-10">
                  {/* 节点圆点 */}
                  <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-canvas bg-accent ring-1 ring-line" />
                  <p className="text-sm tabular-nums text-faint">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-ink">
                    {item.role}
                    <span className="font-normal text-subtle"> · {item.org}</span>
                  </h3>
                  <p className="mt-2 leading-relaxed text-subtle">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
