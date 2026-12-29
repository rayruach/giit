import type { Metadata } from "next";

export const SITE_URL = "https://goinventit.com";

const pageSeo = {
  home: {
    path: "/",
    title: "GIIT Lab | Startup Hub, Workspace & Marketplace in South East Nigeria",
    description:
      "GIIT Lab helps South East Nigeria founders turn ideas into companies with workspace, co-founder matching, funding support and a startup marketplace.",
    keywords: ["startup hub Nigeria", "startup incubator South East Nigeria", "founder workspace Enugu", "co-founder matching Nigeria", "Nigerian startup marketplace"],
  },
  about: {
    path: "/about",
    title: "About GIIT Lab | Founder Raymond Ruach",
    description:
      "Meet Raymond Arinze, also known as Raymond Ruach, founder of Go Invent It (GIIT) Lab. Discover how GIIT supports startups and technology talent across South East Nigeria.",
    keywords: ["Raymond Ruach", "Raymond Arinze", "Raymond Arinze Jnr", "GIIT Lab founder", "about GIIT Lab", "technology hub Nigeria", "startup ecosystem South East Nigeria", "founder support Enugu"],
  },
  build: {
    path: "/build",
    title: "Build a Startup in Nigeria | GIIT Lab Founder Support",
    description:
      "Turn an idea into a startup with practical founder support, workspace, classes, co-founder matching, funding connections and marketplace access at GIIT Lab.",
    keywords: ["build a startup Nigeria", "startup support for founders", "startup classes South East Nigeria", "founder workspace Enugu"],
  },
  buy: {
    path: "/buy",
    title: "Buy Nigerian Software & Digital Products | GIIT Lab",
    description:
      "Discover and buy software, apps, templates and digital products built by Nigerian founders in the Go Invent It (GIIT) Lab marketplace.",
    keywords: ["buy Nigerian software", "Nigerian apps marketplace", "digital products Nigeria", "startup marketplace"],
  },
  campus: {
    path: "/campus",
    title: "GIIT Campus Guide | Admissions, Campus Life & Directions",
    description:
      "Explore the GIIT campus guide for admission information, campus life, activity schedules, prospectus materials and location updates.",
    keywords: ["GIIT campus", "GIIT admissions", "GIIT prospectus", "GIIT campus life", "GIIT campus location"],
  },
  chat: {
    path: "/chat",
    title: "AI Assistant for Startup Founders | GIIT Lab",
    description:
      "Explore the GIIT Lab AI assistant preview for startup research, product planning and founder workflows. AI features are a preview and are not professional advice.",
    keywords: ["AI assistant for startups", "startup planning AI", "founder tools Nigeria", "GIIT Lab AI assistant"],
  },
  classes: {
    path: "/classes",
    title: "Startup & Technology Classes in Nigeria | GIIT Lab",
    description:
      "Explore practical technology, entrepreneurship and startup classes for founders, builders and teams in South East Nigeria.",
    keywords: ["technology classes Nigeria", "startup courses Nigeria", "entrepreneurship training Enugu", "founder workshops"],
  },
  community: {
    path: "/community",
    title: "Startup & Tech Community in South East Nigeria | GIIT Lab",
    description:
      "Join a community of founders, developers, designers and startup supporters sharing knowledge, opportunities and events through GIIT Lab.",
    keywords: ["startup community Nigeria", "tech community South East Nigeria", "founder network Enugu", "Nigerian tech founders"],
  },
  contact: {
    path: "/contact",
    title: "Contact GIIT Lab | Enugu, Nigeria",
    description:
      "Contact Go Invent It (GIIT) Lab in Nigeria about startup support, partnerships, workspaces, hiring talent or marketplace services.",
    keywords: ["contact GIIT Lab", "Go Invent It Enugu contact", "startup hub Nigeria contact", "GIIT Lab partnerships"],
  },
  events: {
    path: "/events",
    title: "Startup Events & Demo Days in South East Nigeria | GIIT",
    description:
      "Find startup demo days, founder meetups, technology workshops and networking events hosted by or connected to GIIT Lab in South East Nigeria.",
    keywords: ["startup events Nigeria", "startup demo day Enugu", "tech workshops South East Nigeria", "founder meetups Nigeria"],
  },
  funding: {
    path: "/funding",
    title: "Startup Funding & Investor Demo Days | GIIT Lab",
    description:
      "Learn about GIIT Lab funding opportunities, investor connections, startup demo days and pitch events for early-stage companies in Nigeria.",
    keywords: ["startup funding Nigeria", "investors for startups Nigeria", "startup pitch events", "demo day South East Nigeria"],
  },
  hire: {
    path: "/hire",
    title: "Hire Tech & Business Talent from the GIIT Lab Ecosystem",
    description:
      "Find developers, designers, AI specialists, HR, finance and wellness professionals from GIIT Lab. Applying for GIIT work is free; profiles cost ₦1,000 per week.",
    keywords: ["hire tech talent Nigeria", "hire software developers Nigeria", "financial advisers Nigeria", "financial advisors Nigeria", "HR professionals Nigeria", "journalists Nigeria", "wellness professionals Nigeria", "startup talent marketplace", "GIIT Lab talent"],
  },
  match: {
    path: "/match",
    title: "Find a Co-founder in Nigeria | GIIT Lab Match",
    description:
      "Find a technical or business co-founder through GIIT Lab's founder matching service for people building startups in South East Nigeria.",
    keywords: ["find a co-founder Nigeria", "technical co-founder Nigeria", "startup co-founder matching", "founder matching South East Nigeria"],
  },
  sell: {
    path: "/sell",
    title: "Sell Software & Digital Products in Nigeria | GIIT",
    description:
      "List your software, apps, templates or digital products on the GIIT Lab marketplace and reach founders and buyers in Nigeria.",
    keywords: ["sell software Nigeria", "sell apps online Nigeria", "digital product marketplace Nigeria", "list startup product"],
  },
  spaces: {
    path: "/spaces",
    title: "Coworking & Startup Workspaces in South East Nigeria",
    description:
      "Find coworking desks, founder workspaces and meeting or event space through GIIT Lab's network across South East Nigeria.",
    keywords: ["coworking South East Nigeria", "startup workspace Enugu", "hot desk Enugu", "meeting space for founders"],
  },
  startups: {
    path: "/startups",
    title: "Startups in South East Nigeria | GIIT Lab Portfolio",
    description:
      "Discover startups building in the Go Invent It (GIIT) Lab ecosystem across technology, education, commerce, community and AI.",
    keywords: ["startups South East Nigeria", "Nigerian startup companies", "GIIT Lab startups", "technology startups Enugu"],
  },
  tools: {
    path: "/tools",
    title: "Startup Tools for Founders | AI & Video | GIIT Lab",
    description:
      "Explore digital tools for startup founders, including AI chat and video rooms for collaboration, work and early-stage product building.",
    keywords: ["startup tools Nigeria", "AI tools for founders", "video rooms for teams", "founder collaboration tools"],
  },
  updates: {
    path: "/updates",
    title: "Startup News, Founder Stories & GIIT Updates",
    description:
      "Read GIIT Lab announcements, founder stories, startup ecosystem news, product updates and event highlights from Nigeria.",
    keywords: ["startup news Nigeria", "founder stories", "GIIT Lab updates", "South East Nigeria tech news"],
  },
  video: {
    path: "/video",
    title: "Video Rooms for Founders & Remote Teams | GIIT Lab",
    description:
      "Preview browser-based video rooms for founders, collaborators and remote teams in the GIIT Lab ecosystem.",
    keywords: ["video rooms for startups", "remote team video calls", "founder collaboration", "GIIT Lab video"],
  },
} as const;

export type PageSeoKey = keyof typeof pageSeo;
export const sitemapPages = Object.values(pageSeo);

export function getPageMetadata(key: PageSeoKey): Metadata {
  const page = pageSeo[key];
  const url = new URL(page.path, SITE_URL).toString();

  return {
    title: page.title,
    description: page.description,
    keywords: [...page.keywords],
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Go Invent It (GIIT) Lab",
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: page.title,
      description: page.description,
    },
    robots: { index: true, follow: true },
  };
}
