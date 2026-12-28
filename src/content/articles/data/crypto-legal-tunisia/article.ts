import type { Article } from "../../types";
import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";

// First crypto post: the legal position for residents of Tunisia (law 76-18) and for Tunisians living in the EU (MiCA).
// Facts read from the official texts on 2026-12-28. Set lastVerified once the owner has checked them.
export const cryptoLegalTunisia: Article = {
  id: "crypto-legal-tunisia",
  category: "crypto-basics",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  lastVerified: null,
  translations: { en, fr, ar },
};
