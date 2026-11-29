import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { normalizeAgentColor } from "../lib/agent-color";
import type { BriefDocument } from "../lib/brief";
import { cn } from "../lib/utils";
import {
  BriefingShelfEngine,
  type BookOpenTransition,
  type ShelfMode,
} from "../shelf/BriefingShelfEngine";
import { preloadCoverAgentPortraits } from "../shelf/brief-cover-agents";
import {
  extractBriefCoverSignals,
  type CoverAgent,
} from "../shelf/brief-cover-meta";
import {
  editionForSeed,
  motifForSeed,
  paletteForBrief,
} from "../shelf/brief-cover-art";
import type { ShelfBriefBook } from "../shelf/types";

/** Minimal brief stub the shelf needs — no backend artifact model. */
export type ShelfDemoBrief = {
  date: string;
  artifact: { id: string };
  document: BriefDocument;
};

function briefingDayTitle(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return "Daily Briefing";
  const weekday = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
  }).format(parsed);
  return `${weekday} Briefing`;
}

function normalizeCoverAgents(agents: CoverAgent[]): CoverAgent[] {
  return agents.map((agent) => ({
    ...agent,
    agentColor: normalizeAgentColor(agent.agentColor ?? []),
  }));
}

function coverPlaneWidth(index: number) {
  return 1.62 + ((index % 5) - 2) * 0.02;
}

function toShelfBook(
  brief: ShelfDemoBrief,
  index: number,
  agents: CoverAgent[],
  portraits: Map<
    string,
    { portrait: HTMLImageElement | null; brandLogo: HTMLImageElement | null }
  >,
  spotlight = false,
): ShelfBriefBook {
  const signals = extractBriefCoverSignals(brief.document, agents);
  const tools = signals.tools;
  const agentColors = signals.agentColors;
  const palette = paletteForBrief(brief.date, index, agentColors, tools);
  const title = brief.document.title?.trim() || briefingDayTitle(brief.date);
  const briefingAgents = signals.agents.map((agent) => {
    const assets = portraits.get(agent.id);
    return {
      ...agent,
      portrait: assets?.portrait ?? undefined,
      brandLogo: assets?.brandLogo ?? undefined,
    };
  });

  return {
    id: brief.artifact.id,
    date: brief.date,
    title,
    shortTitle: title.replace(/ Briefing$/i, ""),
    tagline: signals.tagline,
    tools,
    agents: briefingAgents,
    motif: signals.motif ?? motifForSeed(brief.artifact.id, tools),
    edition: editionForSeed(brief.artifact.id),
    coverPlaneWidth: coverPlaneWidth(index),
    coverImage: null,
    thickness: 0.16 + (index % 4) * 0.024,
    height: 1.78 + (index % 3) * 0.02,
    cover: palette.cover,
    accent: palette.accent,
    ink: palette.ink,
    titleColor: palette.titleColor,
    spotlight,
  };
}

export type BriefingBookshelfHandle = {
  browseBy: (direction: number) => void;
  browseTo: (index: number) => void;
  focusBook: (index?: number) => void;
  returnToShelf: () => void;
  resetFocusView: () => void;
};

export type BriefingBookshelfProps = {
  briefs: ShelfDemoBrief[];
  agents?: CoverAgent[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onModeChange?: (mode: ShelfMode, selectedIndex: number | null) => void;
  onTransition?: (transition: BookOpenTransition) => void;
  onReady?: () => void;
  autoOpenIndex?: number;
  autoOpenImmediate?: boolean;
  ceremonyOnReturn?: boolean;
  spotlightIndex?: number | null;
  className?: string;
};

/**
 * React wrapper around the Three.js bookshelf engine.
 * Pass briefs with inline documents — no network required.
 */
export const BriefingBookshelf = forwardRef<
  BriefingBookshelfHandle,
  BriefingBookshelfProps
>(function BriefingBookshelf(
  {
    briefs,
    agents = [],
    activeIndex,
    onActiveIndexChange,
    onModeChange,
    onTransition,
    onReady,
    autoOpenIndex,
    autoOpenImmediate = false,
    ceremonyOnReturn = false,
    spotlightIndex = null,
    className,
  },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<BriefingShelfEngine | null>(null);
  const openedOnLoadRef = useRef(false);
  const onTransitionRef = useRef(onTransition);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<ShelfMode>("browse");

  useEffect(() => {
    onTransitionRef.current = onTransition;
  }, [onTransition]);

  const structureKey = useMemo(
    () => briefs.map((brief) => brief.artifact.id).join(","),
    [briefs],
  );

  const safeIndex = Math.min(
    Math.max(activeIndex, 0),
    Math.max(briefs.length - 1, 0),
  );

  const coverAgents = useMemo(() => normalizeCoverAgents(agents), [agents]);

  const [portraits, setPortraits] = useState(
    () =>
      new Map<
        string,
        { portrait: HTMLImageElement | null; brandLogo: HTMLImageElement | null }
      >(),
  );

  useEffect(() => {
    let cancelled = false;
    void preloadCoverAgentPortraits(coverAgents).then((next) => {
      if (!cancelled) setPortraits(next);
    });
    return () => {
      cancelled = true;
    };
  }, [coverAgents]);

  const shelfBooks = useMemo(
    () =>
      briefs.map((brief, index) =>
        toShelfBook(
          brief,
          index,
          coverAgents,
          portraits,
          spotlightIndex === index,
        ),
      ),
    [briefs, coverAgents, portraits, spotlightIndex],
  );

  const shelfBooksRef = useRef(shelfBooks);
  useEffect(() => {
    shelfBooksRef.current = shelfBooks;
  }, [shelfBooks]);

  const isReading =
    mode === "open" || mode === "focusing" || mode === "returning";

  useImperativeHandle(ref, () => ({
    browseBy: (direction) => engineRef.current?.browseBy(direction),
    browseTo: (index) => engineRef.current?.browseTo(index),
    focusBook: (index) => engineRef.current?.focusBook(index),
    returnToShelf: () => engineRef.current?.returnToShelf(),
    resetFocusView: () => engineRef.current?.resetFocusView(),
  }));

  const bootIndex =
    autoOpenIndex ??
    (typeof spotlightIndex === "number" ? spotlightIndex : safeIndex);

  useEffect(() => {
    let cancelled = false;
    let engine: BriefingShelfEngine | null = null;

    async function start() {
      if (!canvasRef.current || shelfBooks.length === 0) return;
      if (cancelled || !canvasRef.current) return;

      const shouldOpen = autoOpenImmediate && !openedOnLoadRef.current;
      if (shouldOpen) openedOnLoadRef.current = true;

      engine = new BriefingShelfEngine(
        canvasRef.current,
        shelfBooksRef.current,
        {
          onActiveIndex: onActiveIndexChange,
          onMode: (nextMode, selectedIndex) => {
            setMode(nextMode);
            onModeChange?.(nextMode, selectedIndex);
          },
          onTransition: (transition) => onTransitionRef.current?.(transition),
          onReady: () => {
            setReady(true);
            onReady?.();
          },
        },
        {
          initialIndex: bootIndex,
          spotlightIndex,
          openImmediate: shouldOpen,
          ceremonyOnReturn: shouldOpen && ceremonyOnReturn,
        },
      );
      engineRef.current = engine;
    }

    void start();
    return () => {
      cancelled = true;
      engine?.dispose();
      engineRef.current = null;
      setReady(false);
    };
    // structureKey intentionally drives remount when the catalog identity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    autoOpenImmediate,
    bootIndex,
    ceremonyOnReturn,
    onActiveIndexChange,
    onModeChange,
    onReady,
    spotlightIndex,
    structureKey,
  ]);

  useEffect(() => {
    engineRef.current?.updateBooks(shelfBooks);
    engineRef.current?.setSpotlightIndex(
      typeof spotlightIndex === "number" ? spotlightIndex : null,
    );
  }, [shelfBooks, spotlightIndex]);

  if (briefs.length === 0) return null;

  return (
    <div
      className={cn(
        "relative isolate h-full min-h-0 w-full overflow-hidden bg-[#eef2f7]",
        ready && "is-ready",
        isReading && "is-focused",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label="3D bookshelf of daily briefings"
        className={cn(
          "absolute inset-0 block h-full w-full touch-none outline-none transition-opacity duration-200",
          ready ? "opacity-100" : "opacity-0",
          isReading && "pointer-events-none",
          !isReading && ready ? "cursor-grab" : "",
        )}
      />

      {!ready ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-[13px] text-neutral-400">
          Loading shelf…
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Previous briefing"
        disabled={safeIndex <= 0 || isReading}
        onClick={() => engineRef.current?.browseBy(-1)}
        className={cn(
          "absolute top-1/2 left-3 z-[17] flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center text-neutral-400 transition-opacity hover:text-neutral-700 disabled:opacity-0 md:left-5",
          isReading && "pointer-events-none opacity-0",
        )}
      >
        <ChevronLeft className="size-5" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        aria-label="Next briefing"
        disabled={safeIndex >= briefs.length - 1 || isReading}
        onClick={() => engineRef.current?.browseBy(1)}
        className={cn(
          "absolute top-1/2 right-3 z-[17] flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center text-neutral-400 transition-opacity hover:text-neutral-700 disabled:opacity-0 md:right-5",
          isReading && "pointer-events-none opacity-0",
        )}
      >
        <ChevronRight className="size-5" strokeWidth={1.6} />
      </button>
    </div>
  );
});
