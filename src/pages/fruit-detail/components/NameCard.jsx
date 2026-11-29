import { CheckCircle2, FileBadge2, MapPin } from "lucide-react";
import { formatDate } from "@/utils/formatDate";
import {
  formatHarvestTime,
  formatLocationLine,
  getTreeAge,
} from "@/pages/fruit-detail/fruitService";

function SpecGrid({ fruit, t, locale }) {
  const tree = fruit.tree || {};
  const age = getTreeAge(tree.date_planted);
  const harvestedDate = formatDate(fruit.harvest_date, locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const harvestedTime = formatHarvestTime(fruit.harvest_time, locale);

  const specs = [
    {
      label: t("harvestedOn"),
      value: harvestedDate,
      sub: harvestedTime,
    },
    {
      label: t("parentTree"),
      value: tree.tree_label || "—",
      mono: true,
      sub: fruit.season_code || null,
    },
    {
      label: t("treeAge"),
      value: age === null ? "—" : `${age} ${t("years")}`,
      sub: null,
    },
    {
      label: t("altitude"),
      value:
        tree.location?.altitude_m != null ? `${tree.location.altitude_m} m` : "—",
      sub: null,
    },
  ];

  return (
    <dl className="grid grid-cols-2 divide-x divide-y divide-border-default border-t border-border-default">
      {specs.map((spec) => (
        <div
          key={spec.label}
          className="px-4 py-3 sm:px-5 [&:nth-child(-n+2)]:border-t-0 [&:nth-child(odd)]:border-l-0"
        >
          <dt className="text-[11px] font-semibold tracking-wider text-text-muted uppercase">
            {spec.label}
          </dt>
          <dd
            className={`mt-1 text-sm font-semibold tabular-nums text-text-primary sm:text-base ${
              spec.mono ? "font-mono" : ""
            }`}
          >
            {spec.value}
          </dd>
          {spec.sub && (
            <dd className="mt-0.5 text-xs tabular-nums text-text-muted">
              {spec.sub}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export function NameCard({ fruit, t, locale }) {
  const tree = fruit.tree || {};
  const variety = tree.variety || {};
  const locationLine = formatLocationLine(tree.location, { includeMukim: false });
  const originText = [tree.farm_name, locationLine].filter(Boolean).join(" · ");
  const hasMyGap = Boolean(tree.certification?.is_mygap_certified);

  return (
    <article className="overflow-hidden rounded-2xl border border-border-default bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default bg-surface-subtle/60 px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-success-border bg-success-bg px-2.5 py-0.5 text-xs font-medium text-success-text">
          <CheckCircle2 size={13} aria-hidden="true" />
          <span>{t("verifiedOrigin")}</span>
        </span>
        <span className="font-mono text-xs font-medium tracking-wide text-text-muted tabular-nums">
          {fruit.id}
        </span>
      </div>

      <div className="px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-wrap items-center gap-2">
          {variety.code && (
            <span className="rounded-md border border-border-default bg-surface-subtle px-2 py-0.5 font-mono text-xs font-semibold text-text-primary">
              {variety.code}
            </span>
          )}
          {hasMyGap && (
            <span className="inline-flex items-center gap-1 rounded-full border border-success-border bg-success-bg px-2.5 py-0.5 text-xs font-medium text-success-text">
              <FileBadge2 size={13} aria-hidden="true" />
              <span>{t("mygapVerified")}</span>
            </span>
          )}
        </div>

        <h1 className="heading-h5-bold mt-2.5 text-text-primary sm:text-[28px] sm:leading-9">
          {variety.name || "Durian"}
        </h1>

        {originText && (
          <p className="mt-1.5 flex items-start gap-1.5 body-3-regular text-text-muted">
            <MapPin
              size={15}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-brand"
            />
            <span>{originText}</span>
          </p>
        )}
      </div>

      <SpecGrid fruit={fruit} t={t} locale={locale} />
    </article>
  );
}
