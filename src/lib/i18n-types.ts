import type { enCommon } from "./en/en-common";
import type { enFooter } from "./en/en-footer";
import type { enPagesA } from "./en/en-pages-a";
import type { enPagesB } from "./en/en-pages-b";

export type Lang = "en" | "es";
export type Dictionary = typeof enCommon & typeof enFooter & typeof enPagesA & typeof enPagesB;
