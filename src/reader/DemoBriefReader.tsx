import type { BriefDocument } from "../lib/brief";
import {
  formatBriefDay,
  formatBriefEventStart,
  isBriefTaskComplete,
} from "../lib/brief";
import { cn } from "../lib/utils";

/**
 * Lightweight standalone reader for demo briefs.
 * Intentionally simple so the open-source sample stays easy to fork.
 */
export function DemoBriefReader({ document }: { document: BriefDocument }) {
  const dayLabel = document.date ? formatBriefDay(document.date) : null;

  return (
    <article className="mx-auto max-w-2xl px-6 pb-16 pt-2 md:px-10">
      <header className="mb-10">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-neutral-400">
          Daily briefing
        </p>
        <h1 className="mt-2 font-serif text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-[-0.03em] text-neutral-900">
          {document.title}
        </h1>
        {dayLabel ? (
          <p className="mt-2 font-serif text-[15px] italic text-neutral-500">
            {dayLabel}
          </p>
        ) : null}
        {document.description ? (
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
            {document.description}
          </p>
        ) : null}
      </header>

      <div className="space-y-10">
        {document.sections.map((section) => (
          <section key={section.id}>
            <h2 className="mb-4 font-serif text-[1.35rem] italic text-neutral-900">
              {section.title}
            </h2>
            <ul className="space-y-4">
              {section.items.map((item) => {
                const done =
                  section.kind === "tasks" && isBriefTaskComplete(item);
                const time =
                  section.kind === "events"
                    ? formatBriefEventStart(item, document.timezone)
                    : null;

                return (
                  <li
                    key={item.id}
                    className="grid gap-3 border-b border-neutral-100 pb-4 last:border-0 sm:grid-cols-[88px_1fr]"
                  >
                    <div className="pt-0.5 text-[12px] font-medium text-neutral-400">
                      {time ?? item.app_source ?? "—"}
                    </div>
                    <div>
                      <h3
                        className={cn(
                          "text-[15px] font-semibold text-neutral-900",
                          done && "text-neutral-400 line-through",
                        )}
                      >
                        {item.title}
                      </h3>
                      {item.description ? (
                        <p className="mt-1 text-[14px] leading-relaxed text-neutral-500">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
