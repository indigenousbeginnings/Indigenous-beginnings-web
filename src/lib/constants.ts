export const SITE_NAME = "Indigenous Beginnings";
export const SITE_TAGLINE = "Bringing culture to the people.";
export const CONTACT_EMAIL = "indigenousbeginnings@hotmail.com";
export const SERVICE_AREAS = ["Tulalip, WA", "Nooksack, WA"] as const;
export const FOUNDED = "2021";

export const WORKSHOP_CATEGORIES = [
  "Weaving",
  "Plant Medicine",
  "Traditional Foods",
  "Community",
] as const;

export type WorkshopCategory = (typeof WORKSHOP_CATEGORIES)[number];
