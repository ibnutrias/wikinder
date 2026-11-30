/**
 * Default (Indonesian) copy for server components such as metadata and the
 * static shell. Client components use `useCopy()` from `@/lib/i18n` so the
 * chosen interface language applies everywhere.
 */
import { COPY as idCopy } from "./i18n/id";
import type { Copy } from "./i18n/id";

export type { Copy };
export const COPY: Copy = idCopy;
