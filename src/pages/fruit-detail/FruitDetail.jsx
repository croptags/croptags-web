import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useI18n } from "@/i18n/useI18n";
import { LanguagePicker } from "@/pages/tree-detail/components/LanguagePicker";
import { PassportHeader } from "@/pages/fruit-detail/components/PassportHeader";
import { NameCard } from "@/pages/fruit-detail/components/NameCard";
import { SensoryCard } from "@/pages/fruit-detail/components/SensoryCard";
import { ParentTreeTrace } from "@/pages/fruit-detail/components/ParentTreeTrace";
import {
  NetworkErrorState,
  PassportLoadingState,
  UnverifiedTagState,
} from "@/pages/fruit-detail/components/PassportStates";
import {
  fetchFruitPassport,
  FruitNotFoundError,
} from "@/pages/fruit-detail/fruitService";

const VALID_CARDS = new Set(["typo", "editorial"]);
const VALID_TASTES = new Set(["bars", "stars"]);
const VALID_TRACES = new Set(["strip", "card"]);
const VALID_STATES = new Set(["rich", "sparse", "notFound", "networkError"]);

function pickOption(override, validSet, fallback) {
  return override && validSet.has(override) ? override : fallback;
}

export function FruitDetail({
  fruitIdOverride,
  cardVariant,
  tasteVariant,
  traceVariant,
  simulateState,
}) {
  const { id } = useParams();
  const { t, locale, language, setLanguage } = useI18n();

  const fruitCode = fruitIdOverride ?? id ?? "";
  const activeCard = pickOption(cardVariant, VALID_CARDS, "typo");
  const activeTaste = pickOption(tasteVariant, VALID_TASTES, "bars");
  const activeTrace = pickOption(traceVariant, VALID_TRACES, "strip");
  const activeSimState = pickOption(simulateState, VALID_STATES, "");

  const [languageOpen, setLanguageOpen] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [loadState, setLoadState] = useState({
    key: "",
    status: "loading",
    fruit: null,
  });

  const requestKey = `${fruitCode}::${activeSimState}::${attempt}`;

  const loadPassport = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchFruitPassport(fruitCode, {
      signal: controller.signal,
      simulateState: activeSimState || undefined,
    })
      .then((fruit) => {
        setLoadState({
          key: requestKey,
          status: "success",
          fruit,
        });
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        if (error instanceof FruitNotFoundError) {
          setLoadState({
            key: requestKey,
            status: "not_found",
            fruit: null,
          });
          return;
        }
        setLoadState({
          key: requestKey,
          status: "network_error",
          fruit: null,
        });
      });

    return () => controller.abort();
  }, [fruitCode, activeSimState, requestKey]);

  const currentState =
    loadState.key === requestKey ? loadState : { status: "loading", fruit: null };

  useEffect(() => {
    const previousTitle = document.title;
    if (currentState.status === "success" && currentState.fruit?.tree?.variety) {
      const { name, code } = currentState.fruit.tree.variety;
      document.title = code
        ? `${name} (${code}) — CropTags`
        : `${name} — CropTags`;
    } else {
      document.title = `${t("durianPassport")} — CropTags`;
    }
    return () => {
      document.title = previousTitle;
    };
  }, [currentState.status, currentState.fruit, t]);

  const selectLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    setLanguageOpen(false);
  };

  const sharePayload = useMemo(() => {
    if (currentState.status !== "success" || !currentState.fruit?.id) {
      return null;
    }
    const { id: stickerId, tree } = currentState.fruit;
    const varietyName = tree?.variety?.name || "Durian";
    const varietyCode = tree?.variety?.code ? ` (${tree.variety.code})` : "";
    const title = `${varietyName}${varietyCode} — ${t("durianPassport")}`;
    const originText = [tree?.farm_name, tree?.location?.state]
      .filter(Boolean)
      .join(" · ");
    const url = `${window.location.origin}/fruits/${encodeURIComponent(stickerId)}`;
    return {
      title,
      text: originText ? `${title} · ${originText}` : title,
      url,
    };
  }, [currentState.status, currentState.fruit, t]);

  return (
    <div className="min-h-dvh bg-background text-text-primary">
      <PassportHeader
        t={t}
        language={language}
        onOpenLanguage={() => setLanguageOpen(true)}
        sharePayload={sharePayload}
      />

      <main className="mx-auto max-w-3xl px-4 py-4 pb-10 sm:px-6 sm:py-6">
        {currentState.status === "loading" && <PassportLoadingState t={t} />}

        {currentState.status === "not_found" && (
          <UnverifiedTagState code={fruitCode} t={t} />
        )}

        {currentState.status === "network_error" && (
          <NetworkErrorState t={t} onRetry={loadPassport} />
        )}

        {currentState.status === "success" && currentState.fruit && (
          <div className="space-y-3 sm:space-y-4">
            <NameCard
              fruit={currentState.fruit}
              variant={activeCard}
              t={t}
              locale={locale}
            />

            {activeTrace === "strip" && (
              <ParentTreeTrace
                tree={currentState.fruit.tree}
                variant="strip"
                t={t}
                locale={locale}
              />
            )}

            <SensoryCard
              variety={currentState.fruit.tree?.variety}
              variant={activeTaste}
              t={t}
            />

            {activeTrace === "card" && (
              <ParentTreeTrace
                tree={currentState.fruit.tree}
                variant="card"
                t={t}
                locale={locale}
              />
            )}
          </div>
        )}
      </main>

      <LanguagePicker
        open={languageOpen}
        language={language}
        onSelect={selectLanguage}
        onClose={() => setLanguageOpen(false)}
        t={t}
      />
    </div>
  );
}
