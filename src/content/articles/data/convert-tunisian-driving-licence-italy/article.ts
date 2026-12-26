import type { Article } from "../../types";
import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";

// Converting a Tunisian driving licence, written on 2026-12-26 from the Italy-Tunisia agreement signed on
// 16 January 2025, ministry circular 18606/2025, the ministry's conversion page and art. 135 of the road code.
export const convertTunisianDrivingLicenceItaly: Article = {
  id: "convert-tunisian-driving-licence-italy",
  category: "documents",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  lastVerified: null,
  image: { src: "/blog/og-colosseum.jpg", width: 1200, height: 630 },
  translations: { en, fr, ar },
};
