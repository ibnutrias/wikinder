"use client";

import { ListRow } from "@/components/ui/list-row";
import { Segmented } from "@/components/ui/segmented";
import { useCopy } from "@/lib/i18n";
import { updateSettings, useSettings } from "@/lib/store";
import { ALLOWED_LANGS, LANG_FLAG, LANG_LABEL, isLang } from "@/lib/wikipedia";
import type { UiLang } from "@/lib/types";

const UI_OPTIONS = [
  { value: "id", label: "Bahasa Indonesia", flag: LANG_FLAG.id },
  { value: "en", label: "English", flag: LANG_FLAG.en },
] as const;

export function LanguageSection() {
  const COPY = useCopy();
  const settings = useSettings();

  return (
    <div>
      <ListRow
        label={COPY.pengaturan.situs}
        description={COPY.pengaturan.situsBantuan}
        align="start"
      >
        <Segmented
          label={COPY.pengaturan.situs}
          value={settings.uiLang}
          onChange={(value) => updateSettings({ uiLang: value as UiLang })}
          options={UI_OPTIONS}
        />
      </ListRow>

      <ListRow
        label={COPY.pengaturan.bahasa}
        description={COPY.pengaturan.bahasaBantuan}
        align="start"
      >
        <Segmented
          label={COPY.pengaturan.bahasa}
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
      </ListRow>
    </div>
  );
}
