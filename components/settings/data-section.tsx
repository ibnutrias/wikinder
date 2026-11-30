"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ListRow } from "@/components/ui/list-row";
import { Sheet } from "@/components/ui/sheet";
import { useCopy } from "@/lib/i18n";
import {
  clearAllData,
  clearCollection,
  clearSeen,
  readStore,
  replaceCollection,
  useCollection,
  useSeen,
} from "@/lib/store";
import { showToast } from "@/lib/toast";

type Confirm = {
  title: string;
  message: string;
  label: string;
  run: () => void;
};

export function DataSection() {
  const COPY = useCopy();
  const collection = useCollection();
  const seen = useSeen();
  const [confirm, setConfirm] = useState<Confirm | null>(null);

  const deleteCollection = (): void => {
    const backup = readStore().collection;
    clearCollection();
    showToast({
      message: COPY.pengaturan.terhapus,
      undoLabel: COPY.pengaturan.urungkan,
      onUndo: () => replaceCollection(backup),
    });
  };

  return (
    <div>
      <ListRow
        label={COPY.pengaturan.hapusRiwayat}
        description={COPY.pengaturan.hapusRiwayatBantuan(seen.length)}
      >
        <Button
          variant="danger"
          disabled={seen.length === 0}
          onClick={() =>
            setConfirm({
              title: COPY.pengaturan.konfirmasiRiwayat(seen.length),
              message: COPY.pengaturan.konfirmasiPesan,
              label: COPY.pengaturan.konfirmasiRiwayat(seen.length),
              run: () => {
                clearSeen();
                showToast({ message: COPY.pengaturan.terhapus });
              },
            })
          }
        >
          {COPY.pengaturan.hapusRiwayat}
        </Button>
      </ListRow>

      <ListRow
        label={COPY.pengaturan.hapusKoleksi}
        description={COPY.pengaturan.hapusKoleksiBantuan(collection.length)}
      >
        <Button
          variant="danger"
          disabled={collection.length === 0}
          onClick={() =>
            setConfirm({
              title: COPY.pengaturan.konfirmasiHapus(collection.length),
              message: COPY.pengaturan.konfirmasiPesan,
              label: COPY.pengaturan.konfirmasiHapus(collection.length),
              run: deleteCollection,
            })
          }
        >
          {COPY.pengaturan.hapusKoleksi}
        </Button>
      </ListRow>

      <ListRow label={COPY.pengaturan.resetSemua} description={COPY.pengaturan.resetSemuaBantuan}>
        <Button
          variant="danger"
          onClick={() =>
            setConfirm({
              title: COPY.pengaturan.konfirmasiReset,
              message: COPY.pengaturan.konfirmasiPesan,
              label: COPY.pengaturan.konfirmasiReset,
              run: () => {
                clearAllData();
                showToast({ message: COPY.pengaturan.terhapus });
              },
            })
          }
        >
          {COPY.pengaturan.resetSemua}
        </Button>
      </ListRow>

      <Sheet
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        title={confirm?.title ?? ""}
        description={confirm?.message}
        footer={
          <div className="flex flex-col gap-2 sm:flex-row-reverse">
            <Button
              variant="danger"
              size="lg"
              block
              onClick={() => {
                confirm?.run();
                setConfirm(null);
              }}
            >
              {confirm?.label}
            </Button>
            <Button size="lg" block onClick={() => setConfirm(null)}>
              {COPY.umum.batal}
            </Button>
          </div>
        }
      >
        <p className="t-14 text-muted">{COPY.pengaturan.konfirmasiPesan}</p>
      </Sheet>
    </div>
  );
}
