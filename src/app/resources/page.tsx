import type { Metadata } from "next";
import { RESOURCE_CATEGORIES, RESOURCES } from "@/lib/content";
import { SHOW_PHOTOGRAPHY_NOTICE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Resources",
  description: RESOURCES.intro,
};

export default function ResourcesPage() {
  const publishedCategories = RESOURCE_CATEGORIES.map((category) => ({
    ...category,
    items: category.items.filter((item) => item.published),
  })).filter((category) => category.items.length > 0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">Resources</h1>
      <p className="mt-5 text-lg text-charcoal">{RESOURCES.intro}</p>

      <section className="mt-10" aria-labelledby="respecting-knowledge-heading">
        <h2 id="respecting-knowledge-heading" className="font-display text-3xl text-charcoal">
          Respecting Indigenous Knowledge
        </h2>
        <div className="mt-4 space-y-4">
          {RESOURCES.respectingKnowledge.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {SHOW_PHOTOGRAPHY_NOTICE ? (
        <section
          id="photography-notice"
          className="mt-10 border-t border-line pt-8"
          aria-labelledby="photography-notice-heading"
        >
          <h2 id="photography-notice-heading" className="font-display text-3xl text-charcoal">
            Photography and original materials notice
          </h2>
        </section>
      ) : null}

      {publishedCategories.length === 0 ? (
        <p className="mt-10 text-lg text-charcoal">
          Resources will be listed here when they are ready to share.
        </p>
      ) : (
        <div className="mt-10 space-y-10">
          {publishedCategories.map((category) => (
            <section key={category.id} aria-labelledby={`${category.id}-heading`}>
              <h2 id={`${category.id}-heading`} className="font-display text-3xl text-charcoal">
                {category.title}
              </h2>
              <p className="mt-2 text-base text-charcoal">{category.definition}</p>
              <ul className="mt-4 space-y-3">
                {category.items.map((item) => (
                  <li key={item.title} className="text-lg text-charcoal">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold text-cedar underline-offset-4 hover:underline"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                    {item.summary ? <p className="mt-1 text-base text-charcoal">{item.summary}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
