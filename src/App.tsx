import { useCallback, useMemo, useRef, useState } from "react";
import {
  BriefingBookshelf,
  type BriefingBookshelfHandle,
  type ShelfDemoBrief,
} from "./components/BriefingBookshelf";
import { BriefingOpenOverlay } from "./components/BriefingOpenOverlay";
import { MOCK_AGENTS, MOCK_BRIEFS } from "./data/mock-briefs";
import type {
  BookOpenTransition,
  ShelfMode,
} from "./shelf/BriefingShelfEngine";
import type { CoverAgent } from "./shelf/brief-cover-meta";

/**
 * Jadara University Library Kiosk — 3D bookshelf of academic books.
 * Scroll/drag to browse, click a book to open the reader.
 */
export default function App() {
  const shelfRef = useRef<BriefingBookshelfHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<ShelfMode>("browse");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [transition, setTransition] = useState<BookOpenTransition | null>(
    null,
  );

  const briefs: ShelfDemoBrief[] = useMemo(
    () =>
      MOCK_BRIEFS.map((brief) => ({
        date: brief.date,
        artifact: { id: brief.id },
        document: brief.document,
      })),
    [],
  );

  const agents: CoverAgent[] = useMemo(
    () =>
      MOCK_AGENTS.map((agent) => ({
        id: agent.id,
        name: agent.name,
        model: agent.model,
        agentColor: agent.agentColor,
        pictureUrl: agent.pictureUrl,
      })),
    [],
  );

  const contentIndex = openIndex ?? activeIndex;
  const activeBrief = briefs[contentIndex] ?? null;
  const isReading =
    mode === "open" || mode === "focusing" || mode === "returning";

  const handleModeChange = useCallback(
    (nextMode: ShelfMode, selected: number | null) => {
      setMode(nextMode);
      if (nextMode === "open" && selected !== null) {
        setOpenIndex(selected);
      }
      if (nextMode === "browse") {
        setOpenIndex(null);
        setTransition(null);
      }
    },
    [],
  );

  const handleBack = useCallback(() => {
    shelfRef.current?.returnToShelf();
  }, []);

  return (
    <div className="relative flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-[#eef2f7]">
      {/* Jadara University Header */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-5 md:p-7">
        <div className="pointer-events-auto flex items-center gap-3">
          <img
            src="/jadara-logo.png"
            alt="Jadara University"
            className="h-12 w-12 object-contain drop-shadow"
          />
          <div>
            <h1 className="font-serif text-[1.2rem] font-bold tracking-[-0.01em] text-[#3d4f7c] md:text-[1.4rem]">
              Jadara University
            </h1>
            <p className="mt-0.5 text-[12px] font-medium text-[#5a7a9b]">
              Library Kiosk — Digital Collection
            </p>
          </div>
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="rounded-full bg-[#3d4f7c]/90 px-3 py-1.5 text-[12px] font-medium text-white shadow backdrop-blur">
            جامعة جدارا
          </span>
        </div>
      </header>

      <BriefingBookshelf
        ref={shelfRef}
        briefs={briefs}
        agents={agents}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        onModeChange={handleModeChange}
        onTransition={setTransition}
        spotlightIndex={0}
        className="absolute inset-0"
      />

      {activeBrief && isReading ? (
        <BriefingOpenOverlay
          mode={mode}
          transition={transition}
          document={activeBrief.document}
          onBack={handleBack}
        />
      ) : null}
    </div>
  );
}
