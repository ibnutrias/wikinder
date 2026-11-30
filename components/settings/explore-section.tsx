"use client";

import { useSyncExternalStore } from "react";
import { ListRow } from "@/components/ui/list-row";
import { Segmented } from "@/components/ui/segmented";
import { SwitchRow } from "@/components/ui/switch-row";
import { useCopy } from "@/lib/i18n";
import { updateSettings, useSettings } from "@/lib/store";
import { showToast } from "@/lib/toast";
import { SESSION_LENGTHS, type SessionLength } from "@/lib/types";

function subscribeToNothing(): () => void {
  return () => {};
}

export function ExploreSection() {
  const COPY = useCopy();
  const settings = useSettings();
  const hapticsSupported = useSyncExternalStore(
    subscribeToNothing,
    () => typeof navigator !== "undefined" && typeof navigator.vibrate === "function",
    () => false,
  );

  return (
    <div>
      <SwitchRow
        label={COPY.pengaturan.hanyaBergambar}
        description={COPY.pengaturan.hanyaBergambarBantuan}
        checked={settings.imageOnly}
        onChange={(checked) => updateSettings({ imageOnly: checked })}
      />

      <ListRow label={COPY.pengaturan.jumlahKartu} align="start">
        <Segmented
          label={COPY.pengaturan.jumlahKartu}
          value={String(settings.sessionLength)}
          onChange={(value) => {
            const length = Number(value);
            if ((SESSION_LENGTHS as readonly number[]).includes(length)) {
              updateSettings({ sessionLength: length as SessionLength });
            }
          }}
          options={SESSION_LENGTHS.map((length) => ({
            value: String(length),
            label: String(length),
          }))}
        />
      </ListRow>

      <SwitchRow
        label={COPY.pengaturan.getaran}
        description={
          hapticsSupported ? COPY.pengaturan.getaranBantuan : COPY.pengaturan.getaranTiada
        }
        checked={hapticsSupported && settings.haptics}
        disabled={!hapticsSupported}
        onChange={(checked) => updateSettings({ haptics: checked })}
      />

      <ListRow label={COPY.pengaturan.petunjukGestur} description={COPY.pengaturan.petunjukGesturBantuan}>
        <button
          type="button"
          onClick={() => {
            updateSettings({ gestureHint: true });
            showToast({ message: COPY.pengaturan.petunjukDinyalakan });
          }}
          className="min-h-11 rounded-[var(--radius-field)] border border-hairline px-3 t-14 font-medium hover:bg-base-200"
        >
          {COPY.pengaturan.petunjukGestur}
        </button>
      </ListRow>
    </div>
  );
}
