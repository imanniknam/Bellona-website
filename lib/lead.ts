import { z } from "zod";
import { MODEL_IDS, NEED_IDS, OFFER_IDS } from "./lead-shared";

// Re-exported so server code keeps importing everything lead-related from one place.
export { initialLeadState, MODEL_IDS, NEED_IDS, OFFER_IDS } from "./lead-shared";
export type { LeadField, LeadState } from "./lead-shared";

/** Persian and Arabic digits to Latin, without spaces or punctuation: "۰۹۱۲ ۳۴۵-۶۷۸۹" → "09123456789". */
const toPhone = (v: string) =>
  v
    .replace(/[۰-۹٠-٩]/g, (c) => String(c.charCodeAt(0) & 0xf))
    .replace(/[\s().\-\u200c\u200e\u200f]/g, "");

/** "@user", "user" or a t.me link → "@user". */
const toTelegram = (v: string) => {
  const user = v.trim().replace(/^(https?:\/\/)?(t\.me|telegram\.me)\//i, "").replace(/^@/, "").replace(/\/+$/, "");
  return user ? `@${user}` : "";
};

export const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().trim().max(200),
  /** At least one of phone and telegram is required (checked in the action): emails are often mistyped. */
  phone: z
    .string()
    .max(40)
    .optional()
    .default("")
    .transform(toPhone)
    .pipe(z.string().regex(/^(\+?\d{8,15})?$/)),
  telegram: z
    .string()
    .max(80)
    .optional()
    .default("")
    .transform(toTelegram)
    .pipe(z.string().regex(/^(@[A-Za-z][A-Za-z0-9_]{4,31})?$/)),
  company: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
  needs: z.array(z.enum(NEED_IDS)).min(1).max(NEED_IDS.length),
  model: z.enum(MODEL_IDS).optional(),
  offer: z.enum(OFFER_IDS).optional(),
  industry: z.string().trim().max(40).optional(),
  locale: z.enum(["en", "fa"]),
  page: z.string().trim().max(200).optional().default(""),
});

export type Lead = z.infer<typeof leadSchema>;
