import { Link } from "react-router-dom";
import { ChevronRight, TreePine } from "lucide-react";
import { getTreeAge } from "@/pages/fruit-detail/fruitService";

export function ParentTreeTrace({ tree = {}, t }) {
  if (!tree?.id) return null;

  const targetHref = `/trees/${encodeURIComponent(tree.id)}`;
  const age = getTreeAge(tree.date_planted);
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
