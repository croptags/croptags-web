import { LoaderCircle, RefreshCw, ShieldAlert, WifiOff } from "lucide-react";

export function PassportLoadingState({ t }) {
  return (
    <div
      role="status"
      aria-label={t("loadingPassport")}
      className="flex min-h-[55vh] flex-col items-center justify-center gap-3 px-6 text-center"
    >
      <LoaderCircle className="h-8 w-8 animate-spin text-brand" aria-hidden="true" />
      <p className="text-sm text-text-muted">{t("loadingPassport")}</p>
    </div>
  );
}

export function UnverifiedTagState({ code, t }) {
  return (
    <section
      role="alert"
      className="overflow-hidden rounded-2xl border border-border-default bg-white"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border-default bg-surface-subtle/60 px-4 py-3 sm:px-6">
        <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">
          {t("tagCode")}
        </span>
        <span className="font-mono text-xs font-semibold text-text-primary">
          {code || "—"}
        </span>
      </div>
      <div className="px-5 py-8 text-center sm:px-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-default bg-surface-subtle text-text-muted">
          <ShieldAlert size={22} aria-hidden="true" />
        </span>
        <h1 className="heading-h6-bold mt-4 text-text-primary">
          {t("unverifiedTagTitle")}
        </h1>
        <p className="body-3-regular mx-auto mt-2 max-w-md text-text-muted">
          {t("unverifiedTagDescription")}
        </p>
      </div>
    </section>
  );
}

export function NetworkErrorState({ t, onRetry }) {
  return (
    <section
      role="alert"
      className="overflow-hidden rounded-2xl border border-border-default bg-white px-5 py-8 text-center sm:px-8"
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-default bg-surface-subtle text-text-muted">
        <WifiOff size={22} aria-hidden="true" />
      </span>
      <h1 className="heading-h6-bold mt-4 text-text-primary">
        {t("connectionErrorTitle")}
      </h1>
      <p className="body-3-regular mx-auto mt-2 max-w-md text-text-muted">
        {t("connectionErrorDescription")}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <RefreshCw size={15} aria-hidden="true" />
          <span>{t("retry")}</span>
        </button>
      )}
    </section>
  );
}
