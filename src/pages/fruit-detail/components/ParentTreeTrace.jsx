import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, FileBadge2, MapPin, Shovel, TreePine } from "lucide-react";
import { formatDate } from "@/utils/formatDate";
import { formatLocationLine, getTreeAge } from "@/pages/fruit-detail/fruitService";

function getTreeStatusBadge(status, t) {
  const raw = typeof status === "string" ? status.trim() : "";
  const normalized = raw.toLowerCase().replace(/[ _-]+/g, "");
  const isHealthy = !normalized || normalized === "healthy";
  const isAttention = normalized.includes("attention");
  return {
    label: isHealthy ? t("healthy") : isAttention ? t("needsAttention") : raw,
    className: isHealthy
      ? "border-success-border bg-success-bg text-success-text"
      : "border-yellow-400 bg-yellow-100 text-yellow-900",
  };
}

export function ParentTreeTrace({ tree = {}, variant = "strip", t, locale }) {
  if (!tree?.id) return null;

  const targetHref = `/trees/${encodeURIComponent(tree.id)}`;
  const age = getTreeAge(tree.date_planted);
  const fullLocation = formatLocationLine(tree.location, { includeMukim: true });
  const statusBadge = getTreeStatusBadge(tree.status, t);
  const hasMyGap = Boolean(tree.certification?.is_mygap_certified);

  if (variant === "strip") {
    const summaryParts = [
      tree.farm_name || t("farm"),
      age === null ? null : `${age} ${t("years")}`,
      tree.location?.altitude_m != null ? `${tree.location.altitude_m} m` : null,
    ].filter(Boolean);

    return (
      <Link
        to={targetHref}
        className="group flex flex-col gap-2.5 rounded-2xl border border-border-default bg-white px-4 py-3.5 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-success-border bg-success-bg text-brand">
            <TreePine size={19} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm font-semibold text-text-primary">
              <span>{t("parentTree")}</span>
              {tree.tree_label ? (
                <span className="whitespace-nowrap rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-xs font-medium text-text-muted">
                  {tree.tree_label}
                </span>
              ) : null}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              {summaryParts.join(" · ")}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center justify-end gap-1 border-t border-border-default pt-2 text-xs font-semibold text-brand group-hover:underline sm:border-t-0 sm:pt-0">
          <span>{t("traceParentTree")}</span>
          <ChevronRight size={16} aria-hidden="true" />
        </span>
      </Link>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border-default bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default bg-surface-subtle/60 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2">
          <TreePine size={17} className="text-brand" aria-hidden="true" />
          <h2 className="label-1-medium font-semibold text-text-primary">
            {t("parentTreeProvenance")}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {tree.tree_label && (
            <span className="font-mono text-xs font-medium text-text-muted">
              {tree.tree_label}
            </span>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusBadge.className}`}
          >
            {statusBadge.label}
          </span>
        </div>
      </div>

      <div className="divide-y divide-border-default">
        <div className="flex items-start gap-3 px-4 py-3.5 sm:px-6">
          <MapPin size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
          <div className="min-w-0">
            <p className="body-3-medium text-text-primary">
              {tree.farm_name || t("farm")}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              {[fullLocation, tree.location?.country].filter(Boolean).join(", ")}
              {tree.location?.altitude_m != null
                ? ` · ${tree.location.altitude_m} m`
                : ""}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 px-4 py-3.5 sm:px-6">
          <Shovel size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
          <div className="min-w-0">
            <p className="body-3-medium tabular-nums text-text-primary">
              {formatDate(tree.date_planted, locale, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              {age !== null ? ` (${age} ${t("years")})` : ""}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">{t("datePlanted")}</p>
          </div>
        </div>

        {hasMyGap && (
          <div className="flex items-start gap-3 px-4 py-3.5 sm:px-6">
            <FileBadge2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <div className="min-w-0">
              <p className="body-3-medium font-mono text-text-primary">
                {tree.certification.cert_no || "myGAP"}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">
                {t("mygapVerified")}
                {tree.certification.date_certified
                  ? ` · ${formatDate(tree.certification.date_certified, locale)}`
                  : ""}
              </p>
            </div>
          </div>
        )}

        <div className="px-4 py-3.5 sm:px-6">
          <Link
            to={targetHref}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <span>{t("viewTreeHistory")}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
