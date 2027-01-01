import { sitemapPages } from "@/app/seo";

type SiteDocument = {
  title: string;
  path: string;
  content: string;
  keywords: string[];
};

const curatedDocuments: SiteDocument[] = [
  {
    title: "iResidency overview",
    path: "/",
    content:
      "iResidency is a technology incubation center offering online and offline technology residency programs. Residents can learn from their dashboard online or attend a listed iResidency hub offline. Hubs and workspaces provide physical desks, mentorship, collaboration, networking, accommodation options and incubation support.",
    keywords: ["iResidency", "technology incubation", "technology residency", "online residency", "offline residency", "hub", "workspace"],
  },
  {
    title: "iResidency founder",
    path: "/about",
    content:
      "iResidency was founded by Raymond Arinze Jnr., also known as Raymond Ruach. The About page describes him as a software developer.",
    keywords: ["founder", "founders", "who", "Raymond", "Arinze", "Ruach"],
  },
  {
    title: "iResidency hub locations",
    path: "/spaces",
    content:
      "The site lists hub information for Enugu, Awka, Nnewi, Asaba, Port Harcourt and Abuja. Some addresses are still marked as coming soon, so contact iResidency to confirm current availability and directions.",
    keywords: ["hub", "hubs", "location", "locations", "where", "space", "workspace", "address", "cities"],
  },
  {
    title: "Funding and demo days",
    path: "/funding",
    content:
      "iResidency runs quarterly investor demo days. Five startups are selected each round. Applications are free and open to iResidency members. Founders should explain their problem clearly, show a strong and complementary team, provide evidence of early traction, and explain the market opportunity. iResidency helps founders prepare a pitch and make warm introductions to investors whose stage and sector match.",
    keywords: ["funding", "investor", "investors", "demo", "pitch", "capital", "application", "traction", "team", "market", "problem"],
  },
  {
    title: "Hiring and talent",
    path: "/hire",
    content:
      "The hire page includes illustrative profiles across technology, design, data and AI, marketing, media, sales, operations, finance, HR, legal, and wellness. The public page says applying for iResidency work is free and talent profiles cost ₦1,000 per week. The example profiles are not verified available people.",
    keywords: ["hire", "hiring", "talent", "people", "profiles", "service", "cost", "price", "fee"],
  },
  {
    title: "iResidency marketplace",
    path: "/buy",
    content:
      "The marketplace is for software, apps, templates, tools, and hardware built by founders. Visitors can browse products on /buy; builders can list products on /sell.",
    keywords: ["marketplace", "products", "buy", "sell", "software", "apps", "templates", "tools", "hardware"],
  },
  {
    title: "Co-founder matching",
    path: "/match",
    content:
      "iResidency offers founder matching for people looking for technical or business co-founders. Visit /match for details.",
    keywords: ["co-founder", "cofounder", "matching", "technical", "business", "partner"],
  },
  {
    title: "iResidency class video rooms",
    path: "/video",
    content:
      "To join a iResidency class video room, sign in with a verified iResidency account, ask staff to assign that account to the class, select the assigned class, and enter its 8-digit class code.",
    keywords: ["video", "class", "code", "join", "account", "membership", "meeting"],
  },
  {
    title: "iResidency contact information",
    path: "/contact",
    content:
      "Email admin@iresidency.ng or call +234 810 760 4760. The listed address is 70 Old Onitsha Road, Nnewi, Anambra 453101. Listed office hours are Monday–Friday, 8am–6pm.",
    keywords: ["contact", "email", "phone", "address", "office", "hours", "visit"],
  },
  {
    title: "Featured startups",
    path: "/#startups",
    content:
      "RadSmart provides school management and assessment tools. Upfront is an online agreement platform for formalizing transactions and upfront payments.",
    keywords: ["startups", "RadSmart", "Upfront", "education", "school", "agreements", "commerce"],
  },
];

const pageDocuments: SiteDocument[] = sitemapPages.map((page) => ({
  title: page.title,
  path: page.path,
  content: page.description,
  keywords: [...page.keywords],
}));

const documentsByPath = new Map<string, SiteDocument>();
for (const document of [...curatedDocuments, ...pageDocuments]) {
  const existing = documentsByPath.get(document.path);
  if (!existing) {
    documentsByPath.set(document.path, { ...document });
  } else {
    existing.content = `${existing.content} ${document.content}`;
    existing.keywords = [...new Set([...existing.keywords, ...document.keywords])];
  }
}

const documents = [...documentsByPath.values()];
const stopWords = new Set([
  "a", "an", "and", "are", "about", "can", "do", "does", "for", "from",
  "how", "i", "in", "is", "it", "me", "of", "on", "or", "the", "to",
  "what", "when", "where", "which", "who", "with", "you", "your",
]);

function tokenize(value: string) {
  const words = value.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return words.flatMap((word) => {
    if (word.length <= 1 || stopWords.has(word)) return [];
    return word.endsWith("s") && word.length > 3
      ? [word, word.slice(0, -1)]
      : [word];
  });
}

function getOverview() {
  return curatedDocuments[0];
}

export function searchSiteKnowledge(query: string) {
  const normalizedQuery = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (/^(hi|hello|hey|howdy|good morning|good afternoon|good evening)( there)?$/.test(normalizedQuery)) {
    return {
      reply:
        "Hi! I can help with iResidency technology residency programs, online or offline participation, campus hubs and workspaces, admission, mentoring, networking, funding support, or contact information.",
      sources: [{ title: getOverview().title, path: getOverview().path }],
    };
  }

  const queryTerms = [...new Set(tokenize(query))];
  if (queryTerms.length === 0) {
    return {
      reply: `Hi! Ask me about iResidency's services, hubs, funding, hiring, or marketplace. ${getOverview().content}`,
      sources: [{ title: getOverview().title, path: getOverview().path }],
    };
  }

  if (
    /\b(founder|founded)\b/.test(normalizedQuery) &&
    /\b(iResidency)\b/i.test(normalizedQuery)
  ) {
    const founder = curatedDocuments.find((document) => document.title === "iResidency founder");
    if (founder) {
      return {
        reply: `${founder.title}: ${founder.content}`,
        sources: [{ title: founder.title, path: founder.path }],
      };
    }
  }

  const documentFrequency = new Map<string, number>();
  const documentTerms = documents.map((document) => {
    const terms = new Set(tokenize(`${document.title} ${document.path} ${document.content} ${document.keywords.join(" ")}`));
    for (const term of terms) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
    return terms;
  });

  const ranked = documents
    .map((document, index) => {
      const terms = documentTerms[index];
      let score = 0;

      for (const term of queryTerms) {
        if (!terms.has(term)) continue;
        const frequency = documentFrequency.get(term) ?? 1;
        const inverseFrequency = Math.log(1 + documents.length / frequency);
        const titleTerms = new Set(tokenize(document.title));
        const pathTerms = new Set(tokenize(document.path));
        const keywordTerms = new Set(tokenize(document.keywords.join(" ")));
        score += inverseFrequency * (
          (titleTerms.has(term) ? 4 : 0) +
          (pathTerms.has(term) ? 2 : 0) +
          (keywordTerms.has(term) ? 2 : 0) +
          1
        );
      }

      const searchableText = `${document.title} ${document.path} ${document.content}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ");
      if (normalizedQuery.length > 3 && searchableText.includes(normalizedQuery)) {
        score += 4;
      }

      return { document, score };
    })
    .filter((result) => result.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);

  if (ranked.length === 0) {
    return {
      reply:
        "Please state clearly what you want help with. I can answer questions about iResidency technology residency programs, online or offline participation, campus hubs and workspaces, admission, mentoring, networking, funding support, community, events, and contact information.",
      sources: [],
    };
  }

  const highestScore = ranked[0].score;
  const matches = ranked.filter((result) => result.score >= highestScore * 0.55);

  return {
    reply: matches
      .map(({ document }) => `${document.title}: ${document.content}`)
      .join("\n\n"),
    sources: matches.map(({ document }) => ({
      title: document.title,
      path: document.path,
    })),
  };
}
