import type { EditorialGuide } from "../editorial-types";
import { EDITORIAL_BATCH_1 } from "./batch-1";
import { EDITORIAL_BATCH_2 } from "./batch-2";
import { EDITORIAL_BATCH_3 } from "./batch-3";
import { EDITORIAL_BATCH_4 } from "./batch-4";

export const EDITORIAL_GUIDES: Record<string, EditorialGuide> = {
  ...EDITORIAL_BATCH_1,
  ...EDITORIAL_BATCH_2,
  ...EDITORIAL_BATCH_3,
  ...EDITORIAL_BATCH_4,
};
