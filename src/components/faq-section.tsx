"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const faqs = [
  {
    category: "General FAQs",
    question: "Who is iResidency for?",
    answer: "Early-stage founders, engineers, designers, marketers, startups and skilled people across and beyond. If you are building something, there is a place for you here.",
  },
  {
    category: "General FAQs",
    question: "Do I need to be physically in South East Nigeria?",
    answer: "No. The online platform includes AI tools, a marketplace, a talent queue and community access for anyone anywhere. Physical workspaces are available in Enugu, Anambra, Asaba, Port Harcourt and Abuja.",
  },
  {
    category: "Documentation",
    question: "What can I sell on the marketplace?",
    answer: "Software, web and mobile apps, templates, tools and hardware that you built. Listing is free for all iResidency members.",
  },
  {
    category: "General FAQs",
    question: "How does co-founder matching work?",
    answer: "You apply with a short description of what you are building and what skills you need. The iResidency team reviews applications and makes warm introductions to compatible profiles within five business days.",
  },
  {
    category: "Pricing & billing",
    question: "How do I access funding?",
    answer: "iResidency runs quarterly demo days where selected founders pitch to a panel of investors. Apply through the Funding page. Applications are free and open to all members.",
  },
  {
    category: "Pricing & billing",
    question: "Is there a free tier?",
    answer: "Yes. You can join the community, browse the marketplace and use the AI Assistant for free. Builder and Studio tiers provide additional access.",
  },
  {
    category: "Documentation",
    question: "Where are the physical hubs?",
    answer: "Enugu, Awka, Nnewi (Anambra State), Asaba, Port Harcourt and Abuja.",
  },
] as const;

const categories = ["General FAQs", "Pricing & billing", "Documentation"] as const;

export function FaqSection() {
  const [category, setCategory] = useState<(typeof categories)[number] | "All FAQs">("All FAQs");
  const [search, setSearch] = useState("");

  const visibleFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return faqs.filter((faq) =>
      (category === "All FAQs" || faq.category === category)
      && (!query || `${faq.question} ${faq.answer}`.toLowerCase().includes(query)),
    );
  }, [category, search]);

  return (
    <section className="more faq-section" id="faq">
      <div className="faq-heading">
        <div>
          <p className="faq-eyebrow">Questions, answered</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <p>Quick answers about building, workspace, funding and getting involved with iResidency.</p>
      </div>
      <div className="faq-controls">
        <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
          {(["All FAQs", ...categories] as const).map((item) => (
            <button
              type="button"
              role="tab"
              aria-selected={category === item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="faq-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            aria-label="Search frequently asked questions"
          />
        </label>
      </div>
      <div className="faq-list">
        {visibleFaqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>
              {faq.answer}
              {faq.question === "Where are the physical hubs?" && (
                <> See <Link href="/spaces">Workspaces</Link> for details and pricing.</>
              )}
            </p>
          </details>
        ))}
        {!visibleFaqs.length && (
          <p className="faq-empty">No matching questions found.</p>
        )}
      </div>
    </section>
  );
}
