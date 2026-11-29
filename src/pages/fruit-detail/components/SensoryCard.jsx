import { Star } from "lucide-react";

function resolveFleshSwatch(colorName = "") {
  const normalized = colorName.toLowerCase();
  if (normalized.includes("golden") || normalized.includes("turmeric")) {
    return "#eab308";
  }
  if (normalized.includes("orange") || normalized.includes("copper")) {
    return "#f97316";
  }
  if (normalized.includes("yellow")) {
    return "#facc15";
  }
  if (normalized.includes("white") || normalized.includes("ivory")) {
    return "#f5f5f4";
  }
  return "#fde047";
}

function RatingStar({ score, level }) {
  if (score >= level) {
    return (
      <Star
        size={18}
        strokeWidth={1.6}
        className="shrink-0 fill-[#FB923C] text-[#FB923C]"
      />
    );
  }
  if (score >= level - 0.5) {
    return (
      <span className="relative inline-flex h-[18px] w-[18px] shrink-0">
        <Star size={18} strokeWidth={1.6} className="text-[#CAD3D7]" />
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden">
          <Star
            size={18}
            strokeWidth={1.6}
            className="fill-[#FB923C] text-[#FB923C]"
          />
        </span>
      </span>
    );
  }
  return (
    <Star size={18} strokeWidth={1.6} className="shrink-0 text-[#CAD3D7]" />
  );
}

export function SensoryCard({ variety = {}, variant = "bars", t }) {
  const profile = variety.taste_profile || {};
  const dimensions = [
    ["sweet", profile.sweet],
    ["bitter", profile.bitter],
    ["creamy", profile.creaminess],
    ["aroma", profile.aroma],
  ];
  const hasRatings = dimensions.some(([, value]) => (Number(value) || 0) > 0);

  return (
    <section className="overflow-hidden rounded-2xl border border-border-default bg-white">
      <div className="border-b border-border-default bg-surface-subtle/60 px-4 py-3.5 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="label-1-medium font-semibold text-text-primary">
            {t("cultivarProfile")}
          </h2>
          {variety.code && (
            <span className="font-mono text-xs font-medium text-text-muted">
              {t("officialCloneCode")}: {variety.code}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-text-muted">
          {t("cultivarReferenceNote")}
        </p>
      </div>

      <div className="divide-y divide-border-default">
        <div className="px-4 py-4 sm:px-6">
          {hasRatings ? (
            variant === "stars" ? (
              <div className="space-y-2.5">
                {dimensions.map(([key, value]) => {
                  const score = Math.max(0, Math.min(5, Number(value) || 0));
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="body-3-regular text-text-muted">
                        {t(key)}
                      </span>
                      <div
                        className="flex items-center gap-1.5"
                        aria-label={`${t(key)}: ${score} ${t("outOfFive")}`}
                      >
                        {[1, 2, 3, 4, 5].map((level) => (
                          <RatingStar key={level} score={score} level={level} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {dimensions.map(([key, value]) => {
                  const score = Math.max(0, Math.min(5, Number(value) || 0));
                  const pct = (score / 5) * 100;
                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-text-primary">
                          {t(key)}
                        </span>
                        <span className="font-mono tabular-nums text-text-muted">
                          {score.toFixed(1)} / 5
                        </span>
                      </div>
                      <div
                        role="meter"
                        aria-label={t(key)}
                        aria-valuemin={0}
                        aria-valuemax={5}
                        aria-valuenow={score}
                        className="h-2 w-full overflow-hidden rounded-full bg-border-default"
                      >
                        <div
                          className="h-full rounded-full bg-brand transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <p className="body-3-regular text-text-muted">
              {t("noTasteRatings")}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <span className="body-3-regular text-text-muted">
            {t("fleshColor")}
          </span>
          <span className="inline-flex items-center gap-2 body-3-medium text-text-primary">
            {profile.color && (
              <span
                className="h-3 w-3 shrink-0 rounded-full border border-border-default"
                style={{ backgroundColor: resolveFleshSwatch(profile.color) }}
                aria-hidden="true"
              />
            )}
            <span>{profile.color || "—"}</span>
          </span>
        </div>

        {variety.description && (
          <div className="px-4 py-3.5 sm:px-6">
            <p className="body-3-regular text-text-muted">
              {variety.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
