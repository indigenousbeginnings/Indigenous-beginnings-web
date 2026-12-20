/**
 * Unconfirmed or held content stays off the live site until these flags
 * are turned on. Defaults are false / empty on purpose.
 */
export const SHOW_BOARD_PROFILES = false;
export const SHOW_OPTIONAL_FOUNDER_QUOTE = false;
export const SHOW_UNVERIFIED_PARTICIPANT_STORIES = false;
export const SHOW_SUPPORTERS = false;
export const SHOW_TAX_DEDUCTIBILITY_CLAIM = false;
export const SHOW_PHOTOGRAPHY_NOTICE = false;
export const SHOW_PRIVACY_POLICY = false;

/** Set when a donation platform URL is confirmed. */
export const DONATION_PLATFORM_URL = "";

export const SOCIAL_URLS = {
  facebook: "",
  instagram: "",
} as const;

export const SOCIAL_HANDLE = "@indigenousbeginnings";

export function socialHref(network: keyof typeof SOCIAL_URLS): string | null {
  const url = SOCIAL_URLS[network].trim();
  return url ? url : null;
}

export function donationPlatformUrl(): string | null {
  const url = DONATION_PLATFORM_URL.trim();
  return url ? url : null;
}
