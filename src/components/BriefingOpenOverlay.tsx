import { useEffect, type CSSProperties } from "react";
import { X } from "lucide-react";
import type {
  BookOpenTransition,
  ShelfMode,
} from "../shelf/BriefingShelfEngine";
import type { BriefDocument } from "../lib/brief";
import { cn } from "../lib/utils";
import { DemoBriefReader } from "../reader/DemoBriefReader";

const PAGE_CONTENT_INSET = 0.05;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeOutCubic(value: number) {
  const t = clamp01(value);
  return 1 - (1 - t) ** 3;
}

function insetRect(
  rect: NonNullable<BookOpenTransition["readerRect"]>,
  fraction: number,
) {
  const padX = rect.width * fraction;
  const padY = rect.height * fraction;
  return {
    x: rect.x + padX,
    y: rect.y + padY,
    width: Math.max(120, rect.width - padX * 2),
    height: Math.max(160, rect.height - padY * 2),
  };
}

/**
 * Fullscreen reader that expands out of the open book's page rect.
 * Keeps the 3D transition math; swaps product UI for a local brief reader.
 */
export function BriefingOpenOverlay({
  mode,
  transition,
  document,
  onBack,
}: {
  mode: ShelfMode;
  transition: BookOpenTransition | null;
  document: BriefDocument;
  onBack: () => void;
}) {
  const isActive =
    mode === "focusing" || mode === "open" || mode === "returning";

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onBack();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, onBack]);

  if (!isActive) return null;

  const expand = transition?.expand ?? (mode === "open" ? 1 : 0);
  const rawRect = transition?.readerRect;
  const viewport = transition?.viewport ?? { width: 0, height: 0 };
  const startRect = rawRect ? insetRect(rawRect, PAGE_CONTENT_INSET) : null;

  const whiteOpacity = easeOutCubic(expand);
  const contentOpacity =
    mode === "open"
      ? 1
      : mode === "returning"
        ? clamp01(expand)
        : clamp01((expand - 0.55) / 0.35);
  const showWhitePanel = expand > 0.04 || mode === "open" || mode === "returning";

  let panelStyle: CSSProperties | undefined;
  if (startRect && viewport.width > 0) {
    panelStyle = {
      position: "absolute",
      left: startRect.x + (0 - startRect.x) * easeOutCubic(expand),
      top: startRect.y + (0 - startRect.y) * easeOutCubic(expand),
      width:
        startRect.width +
        (viewport.width - startRect.width) * easeOutCubic(expand),
      height:
        startRect.height +
        (viewport.height - startRect.height) * easeOutCubic(expand),
      opacity: whiteOpacity,
      overflow: "hidden",
      borderRadius: `${Math.max(0, 18 * (1 - easeOutCubic(expand)))}px`,
      background: "white",
      boxShadow:
        expand < 0.98
          ? `0 ${24 * (1 - expand)}px ${64 * (1 - expand)}px rgba(0,0,0,${0.18 * (1 - expand)})`
          : "none",
    };
  } else {
    panelStyle = {
      position: "absolute",
      inset: 0,
      opacity: whiteOpacity,
      background: "white",
      overflow: "hidden",
    };
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      {showWhitePanel ? (
        <div style={panelStyle} className="pointer-events-auto flex flex-col">
          <div
            className="flex items-center justify-end px-4 pt-4"
            style={{ opacity: contentOpacity }}
          >
            <button
              type="button"
              onClick={onBack}
              aria-label="Close briefing"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            >
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>
          <div
            className={cn("min-h-0 flex-1 overflow-y-auto")}
            style={{ opacity: contentOpacity }}
          >
            <DemoBriefReader document={document} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
