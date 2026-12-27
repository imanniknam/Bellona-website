import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { RootLinks } from "../RootLinks";
import { Contact } from "../sections/Contact";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Offers } from "../sections/Offers";
import { Problems } from "../sections/Problems";
import { System } from "../sections/System";
import { Team } from "../sections/Team";
import { Testimonials } from "../sections/Testimonials";
import { Work } from "../sections/Work";

/**
 * Home: one story, in order. What we sell (hero) → the pain → the core offer
 * → ways to start → work → who builds it → objections → contact. Kept short on purpose: the process and
 * the written promises live on /offers.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <RootLinks locale={locale} />
      <Hero d={d} />
      <div className="pt-24 lg:pt-32">
        <Problems d={d} />
      </div>
      <System d={d} />
      <Offers d={d} />
      <Work d={d} />
      <Team d={d} />
      <Testimonials d={d} />
      {/* Objection handling: price, timeline, existing site, ownership, international. */}
      <Faq d={d} items={d.faq.items.slice(0, 4)} />
      <Contact d={d} />
    </>
  );
}
