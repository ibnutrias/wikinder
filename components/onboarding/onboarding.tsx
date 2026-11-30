"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, MousePointer2, Smartphone } from "lucide-react";
import { TourDemo } from "@/components/onboarding/tour-demo";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { SwitchRow } from "@/components/ui/switch-row";
import { Wordmark } from "@/components/wordmark";
import { useCopy } from "@/lib/i18n";
import { useMotionEnabled } from "@/lib/motion";
import { updateSettings, useHydrated, useSettings } from "@/lib/store";
import { ALLOWED_LANGS, LANG_FLAG, LANG_LABEL, isLang } from "@/lib/wikipedia";
import type { UiLang } from "@/lib/types";

const STEP_COUNT = 3;

const UI_OPTIONS = [
  { value: "id", label: "Bahasa Indonesia", flag: LANG_FLAG.id },
  { value: "en", label: "English", flag: LANG_FLAG.en },
] as const;

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const TOUR_BEAT = 3400;

function subscribePointer(onChange: () => void): () => void {
  const query = window.matchMedia(FINE_POINTER);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Mouse + keyboard guide on computers, touch guide on phones and tablets. */
function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia(FINE_POINTER).matches,
    () => true,
  );
}

/**
 * First-run flow. One decision per screen, a visible skip, and progress that is
 * never hidden: the same principles the rest of the app follows.
 */
export function Onboarding(): React.ReactElement | null {
  const COPY = useCopy();
  const hydrated = useHydrated();
  const settings = useSettings();
  const motionOn = useMotionEnabled();
  const finePointer = useFinePointer();
  const [step, setStep] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = hydrated && !settings.onboarded;

  // A native modal dialog: the platform provides the focus trap, the inert
  // background, Escape handling and the modal announcement at no cost.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    titleRef.current?.focus();
  }, [open, step]);

  if (!open) return null;

  const finish = (): void => updateSettings({ onboarded: true });
  const last = step === STEP_COUNT - 1;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="onboarding-title"
      onCancel={(event) => {
        // Escape leaves the tour the same way the visible Skip does.
        event.preventDefault();
        finish();
      }}
      className="m-0 h-full max-h-none w-full max-w-none overflow-y-auto border-0 bg-base-100 p-0 backdrop:bg-transparent"
    >
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-8 sm:pt-[calc(1.5rem+env(safe-area-inset-top))]">
        <header className="flex items-center justify-between gap-4">
          <Wordmark size="sm" asLink={false} />
          <button
            type="button"
            onClick={finish}
            className="min-h-11 rounded-[var(--radius-selector)] px-2 t-14 font-medium text-muted transition-colors duration-200 hover:text-base-content"
          >
            {COPY.onboarding.skip}
          </button>
        </header>

        <div className="mt-6 flex items-center gap-2" aria-hidden="true">
          {Array.from({ length: STEP_COUNT }, (_, index) => (
            <span
              key={index}
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                index <= step ? "bg-primary" : "bg-base-300"
              }`}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {COPY.onboarding.langkah(step + 1, STEP_COUNT)}
        </p>

        <div className="flex flex-1 items-center py-8">
          <div key={step} className="step-enter w-full">
            {step === 0 ? (
              <section>
                <p className="t-12 font-semibold uppercase tracking-wide text-primary">
                  {COPY.onboarding.label}
                </p>
                <h1
                  id="onboarding-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="mt-3 t-36 outline-none"
                >
                  {COPY.onboarding.masuk.judul}
                </h1>
                <p className="mt-3 max-w-[48ch] t-16 text-muted">
                  {COPY.onboarding.masuk.pesan}
                </p>

                <div className="mt-7 space-y-5 rounded-[var(--radius-box)] border border-hairline bg-base-200 p-4 sm:p-5">
                  <div>
                    <p className="t-14 font-semibold">{COPY.onboarding.masuk.situs}</p>
                    <div className="mt-2">
                      <Segmented
                        fullWidth
                        label={COPY.onboarding.masuk.situs}
                        value={settings.uiLang}
                        onChange={(value) =>
                          updateSettings({ uiLang: value as UiLang })
                        }
                        options={UI_OPTIONS}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="t-14 font-semibold">{COPY.onboarding.masuk.artikel}</p>
                    <p className="mt-1 t-12 text-muted">{COPY.pengaturan.bahasaBantuan}</p>
                    <div className="mt-2">
                      <Segmented
                        fullWidth
                        label={COPY.onboarding.masuk.artikel}
                        value={settings.lang}
                        onChange={(value) => {
                          if (isLang(value)) updateSettings({ lang: value });
                        }}
                        options={ALLOWED_LANGS.map((code) => ({
                          value: code,
                          label: LANG_LABEL[code] ?? code,
                          flag: LANG_FLAG[code],
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-[var(--radius-box)] border border-hairline bg-base-200 px-4">
                  <SwitchRow
                    label={COPY.pengaturan.animasi}
                    description={COPY.pengaturan.animasiBantuan}
                    checked={motionOn}
                    onChange={(checked) =>
                      updateSettings({ motion: checked ? "full" : "reduce" })
                    }
                  />
                </div>
              </section>
            ) : null}

            {step === 1 ? (
              <section>
                <h1
                  id="onboarding-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="t-36 outline-none"
                >
                  {COPY.onboarding.tur.judul}
                </h1>
                <p className="mt-3 max-w-[52ch] t-16 text-muted">
                  {COPY.onboarding.tur.pesan}
                </p>

                <TourSection finePointer={finePointer} motionOn={motionOn} />
              </section>
            ) : null}

            {step === 2 ? (
              <section>
                <h1
                  id="onboarding-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="t-36 outline-none"
                >
                  {COPY.onboarding.siap.judul}
                </h1>
                <p className="mt-3 max-w-[48ch] t-16 text-muted">
                  {COPY.onboarding.siap.pesan}
                </p>
                <div className="mt-7 rounded-[var(--radius-box)] border border-hairline bg-base-200 p-4 sm:p-5">
                  <p className="t-14 font-semibold">{COPY.onboarding.masuk.artikel}</p>
                  <p className="mt-1 flex items-center gap-1.5 t-14 text-muted">
                    <span aria-hidden="true">{LANG_FLAG[settings.lang]}</span>
                    {LANG_LABEL[settings.lang]}
                    <span aria-hidden="true" className="px-1 text-hairline">
                      ·
                    </span>
                    {COPY.pengaturan.situs}:
                    <span aria-hidden="true">
                      {LANG_FLAG[settings.uiLang === "id" ? "id" : "en"]}
                    </span>
                    {settings.uiLang === "id" ? "Bahasa Indonesia" : "English"}
                  </p>
                </div>
              </section>
            ) : null}
          </div>
        </div>

        <footer className="sticky bottom-0 -mx-5 flex flex-col gap-2 border-t border-hairline bg-base-100 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:-mx-8 sm:flex-row-reverse sm:items-center sm:px-8">
          <Button variant="primary" size="lg" block onClick={last ? finish : () => setStep(step + 1)}>
            {last ? COPY.onboarding.mulai : COPY.onboarding.lanjut}
            {last ? null : <ArrowRight aria-hidden="true" size={20} strokeWidth={1.5} />}
          </Button>

          <div className="flex items-center justify-between gap-2 sm:justify-start">
            {step > 0 ? (
              <Button size="lg" variant="ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft aria-hidden="true" size={20} strokeWidth={1.5} />
                {COPY.onboarding.kembali}
              </Button>
            ) : (
              <span className="hidden sm:block" />
            )}
          </div>
        </footer>
      </div>
    </dialog>
  );
}

/**
 * The tour plays one move at a time: a demo beats for a moment, its caption
 * follows, then the next action starts. Steps can be replayed by tapping.
 */
function TourSection({
  finePointer,
  motionOn,
}: {
  finePointer: boolean;
  motionOn: boolean;
}) {
  const COPY = useCopy();
  const tour = COPY.onboarding.tur;
  const guide = finePointer ? tour.komputer : tour.sentuh;
  const steps = finePointer
    ? [tour.komputer.klik, tour.komputer.panah, tour.komputer.urungkan]
    : [tour.sentuh.geserKanan, tour.sentuh.geserKiri, tour.sentuh.ketuk];
  const labels = finePointer
    ? [tour.komputer.pil.klik, tour.komputer.pil.panah, tour.komputer.pil.urungkan]
    : [tour.sentuh.pil.kanan, tour.sentuh.pil.kiri, tour.sentuh.pil.ketuk];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!motionOn) return;
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % steps.length);
    }, TOUR_BEAT);
    return () => window.clearTimeout(timer);
  }, [index, motionOn, steps.length]);

  const current = steps[index] ?? steps[0];

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="t-16 font-semibold">{guide.judul}</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-2.5 py-1 t-12 font-medium text-muted">
          {finePointer ? (
            <MousePointer2 aria-hidden="true" size={13} strokeWidth={1.8} />
          ) : (
            <Smartphone aria-hidden="true" size={13} strokeWidth={1.8} />
          )}
          {guide.label}
        </span>
      </div>

      <div className="mt-3">
        <TourDemo
          device={finePointer ? "desktop" : "touch"}
          step={index}
          animated={motionOn}
        />
      </div>

      <div
        key={index}
        className="step-enter mt-3 min-h-20 rounded-[var(--radius-box)] border border-hairline bg-base-200 p-4"
      >
        <p className="t-16 font-semibold">{current.judul}</p>
        <p className="mt-1 t-14 text-muted">{current.pesan}</p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="sr-only">{tour.petunjukLangkah}</span>
        {labels.map((label, pillIndex) => {
          const selected = pillIndex === index;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setIndex(pillIndex)}
              className={`min-h-9 rounded-full border px-3 t-12 font-medium transition-[background-color,color,border-color] duration-200 ${
                selected
                  ? "border-primary bg-primary text-primary-content"
                  : "border-hairline bg-base-100 text-muted hover:text-base-content"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p className="mt-3 t-12 leading-relaxed text-muted">
        <span className="font-semibold text-base-content">{guide.tombol.judul}.</span>{" "}
        {guide.tombol.pesan}
      </p>
    </div>
  );
}
