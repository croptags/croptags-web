import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { FruitDetail } from "@/pages/fruit-detail/FruitDetail";

const FIXTURE_OPTIONS = [
  { id: "rich", label: "D197 + myGAP", code: "FRU-2026-00891" },
  { id: "sparse", label: "D1 Heritage (Sparse)", code: "FRU-2026-00412" },
  { id: "notFound", label: "Invalid Sticker", code: "FRU-2026-INVALID" },
  { id: "networkError", label: "Network Error", code: "FRU-2026-00891" },
];

const CARD_OPTIONS = [
  { id: "typo", label: "Typographic" },
  { id: "editorial", label: "Editorial" },
];

const TASTE_OPTIONS = [
  { id: "bars", label: "Spectrum Bars" },
  { id: "stars", label: "Star Ratings" },
];

const TRACE_OPTIONS = [
  { id: "strip", label: "Lineage Strip" },
  { id: "card", label: "Preview Card" },
];

const LANG_OPTIONS = [
  { id: "en", label: "EN" },
  { id: "ms", label: "MS" },
  { id: "zh", label: "ZH" },
];

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
        {label}
      </span>
      <div className="inline-flex flex-wrap rounded-lg border border-border-default bg-surface-subtle p-0.5">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`cursor-pointer rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                active
                  ? "bg-brand text-white"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FruitDetailPreview() {
  const { language, setLanguage } = useI18n();
  const [collapsed, setCollapsed] = useState(false);
  const [fixtureId, setFixtureId] = useState("rich");
  const [cardVariant, setCardVariant] = useState("typo");
  const [tasteVariant, setTasteVariant] = useState("bars");
  const [traceVariant, setTraceVariant] = useState("strip");

  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    const previousRobots = robotsMeta?.getAttribute("content") ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex, nofollow");

    return () => {
      if (createdMeta) {
        robotsMeta.remove();
      } else if (previousRobots !== null) {
        robotsMeta.setAttribute("content", previousRobots);
      } else {
        robotsMeta.removeAttribute("content");
      }
    };
  }, []);

  const currentFixture =
    FIXTURE_OPTIONS.find((item) => item.id === fixtureId) || FIXTURE_OPTIONS[0];

  return (
    <div className="min-h-dvh bg-background">
      <aside
        aria-label="Prototype switcher"
        className="border-b border-border-default bg-white"
      >
        <div className="mx-auto max-w-3xl px-4 py-2.5 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
              <SlidersHorizontal size={14} className="text-brand" aria-hidden="true" />
              <span>Fruit Passport Prototype Lab</span>
              <span className="hidden font-mono text-[11px] font-normal text-text-muted sm:inline">
                ({currentFixture.code})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border-default px-2 py-1 text-xs font-medium text-text-muted hover:text-text-primary"
            >
              <span>{collapsed ? "Show controls" : "Hide controls"}</span>
              {collapsed ? (
                <ChevronDown size={14} aria-hidden="true" />
              ) : (
                <ChevronUp size={14} aria-hidden="true" />
              )}
            </button>
          </div>

          {!collapsed && (
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border-default pt-2.5">
              <OptionGroup
                label="Fixture"
                options={FIXTURE_OPTIONS}
                value={fixtureId}
                onChange={setFixtureId}
              />
              <OptionGroup
                label="Card"
                options={CARD_OPTIONS}
                value={cardVariant}
                onChange={setCardVariant}
              />
              <OptionGroup
                label="Sensory"
                options={TASTE_OPTIONS}
                value={tasteVariant}
                onChange={setTasteVariant}
              />
              <OptionGroup
                label="Parent Tree"
                options={TRACE_OPTIONS}
                value={traceVariant}
                onChange={setTraceVariant}
              />
              <OptionGroup
                label="Lang"
                options={LANG_OPTIONS}
                value={language}
                onChange={setLanguage}
              />
            </div>
          )}
        </div>
      </aside>

      <FruitDetail
        fruitIdOverride={currentFixture.code}
        simulateState={fixtureId}
        cardVariant={cardVariant}
        tasteVariant={tasteVariant}
        traceVariant={traceVariant}
      />
    </div>
  );
}
