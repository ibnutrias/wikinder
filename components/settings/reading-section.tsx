"use client";

import { useSyncExternalStore } from "react";
import { ListRow } from "@/components/ui/list-row";
import { Segmented } from "@/components/ui/segmented";
import { SwitchRow } from "@/components/ui/switch-row";
import { useCopy } from "@/lib/i18n";
import { updateSettings, useSettings } from "@/lib/store";
import { DEFAULT_SETTINGS } from "@/lib/types";

const RATES = ["0.8", "1", "1.25", "1.5"];

/** The sidebar only exists from `lg` up; smaller screens read the setting. */
const SIDEBAR_QUERY = "(min-width: 1024px)";

function subscribeSidebar(listener: () => void): () => void {
  const query = window.matchMedia(SIDEBAR_QUERY);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function getSidebar(): boolean {
  return window.matchMedia(SIDEBAR_QUERY).matches;
}

function getSidebarOnServer(): boolean {
  return true;
}

export function ReadingSection() {
  const COPY = useCopy();
  const settings = useSettings();
  const hasSidebar = useSyncExternalStore(subscribeSidebar, getSidebar, getSidebarOnServer);

  return (
    <div>
      <SwitchRow
        label={COPY.pengaturan.bukaSemua}
        description={COPY.pengaturan.bukaSemuaBantuan}
        checked={settings.openAllSections}
        onChange={(checked) => updateSettings({ openAllSections: checked })}
      />
      <SwitchRow
        label={COPY.pengaturan.daftarIsiDesktop}
        description={
          hasSidebar
            ? COPY.pengaturan.daftarIsiDesktopBantuan
            : COPY.pengaturan.daftarIsiDesktopSempit
        }
        checked={settings.showTocDesktop}
        disabled={!hasSidebar}
        onChange={(checked) => updateSettings({ showTocDesktop: checked })}
      />
      <SwitchRow
        label={COPY.pengaturan.lanjutkan}
        description={COPY.pengaturan.lanjutkanBantuan}
        checked={settings.resumePrompt}
        onChange={(checked) => updateSettings({ resumePrompt: checked })}
      />
      <ListRow label={COPY.pengaturan.kecepatanBaca} align="start">
        <Segmented
          label={COPY.pengaturan.kecepatanBaca}
          value={String(settings.speechRate)}
          onChange={(value) => updateSettings({ speechRate: Number(value) })}
          options={RATES.map((rate) => ({ value: rate, label: `${rate}×` }))}
        />
      </ListRow>
      <button
        type="button"
        onClick={() =>
          updateSettings({
            openAllSections: DEFAULT_SETTINGS.openAllSections,
            showTocDesktop: DEFAULT_SETTINGS.showTocDesktop,
            resumePrompt: DEFAULT_SETTINGS.resumePrompt,
            speechRate: DEFAULT_SETTINGS.speechRate,
          })
        }
        className="mt-3 min-h-11 rounded-[var(--radius-selector)] t-14 font-medium text-primary hover:underline hover:underline-offset-4"
      >
        {COPY.reader.kembalikan}
      </button>
    </div>
  );
}
