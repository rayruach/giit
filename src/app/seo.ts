import type { Metadata } from "next";

export const SITE_URL = "https://goinventit.com";

const pageSeo = {
  home: {
    path: "/",
    title: "iResidency | Technology Incubation Center & Residency Programs",
    description:
      "iResidency is a technology incubation center offering online and offline technology residency programs. Hubs and workspaces provide physical support for mentorship, collaboration and incubation.",
    keywords: ["technology incubation center Nigeria", "technology residency program", "online tech residency", "offline tech residency", "Nigeria technology hub", "startup workspace Nigeria"],
  },
  about: {
    path: "/about",
    title: "About iResidency | Founder Raymond Ruach",
    description:
      "Meet Raymond Arinze, also known as Raymond Ruach, founder of iResidency. Discover how iResidency supports startups and technology talent across South East Nigeria.",
    keywords: ["Raymond Ruach", "Raymond Arinze", "Raymond Arinze Jnr", "iResidency founder", "about iResidency", "technology hub Nigeria", "startup ecosystem South East Nigeria", "founder support Enugu"],
  },
  build: {
    path: "/build",
    title: "Build a Startup in Nigeria | iResidency Founder Support",
    description:
      "Turn an idea into a startup with practical founder support, workspace, classes, co-founder matching, funding connections and marketplace access at iResidency.",
    keywords: ["build a startup Nigeria", "startup support for founders", "startup classes South East Nigeria", "founder workspace Enugu"],
  },
  buy: {
    path: "/buy",
    title: "Buy Nigerian Software & Digital Products | iResidency",
    description:
      "Discover and buy software, apps, templates and digital products built by Nigerian founders in the iResidency marketplace.",
    keywords: ["buy Nigerian software", "Nigerian apps marketplace", "digital products Nigeria", "startup marketplace"],
  },
  campus: {
    path: "/campus",
    title: "iResidency Campus Guide | Admissions, Campus Life & Directions",
    description:
      "Explore the iResidency campus guide for admission information, campus life, activity schedules, prospectus materials and location updates.",
    keywords: ["iResidency campus", "iResidency admissions", "iResidency prospectus", "iResidency campus life", "iResidency campus location"],
  },
  chat: {
    path: "/chat",
    title: "iResidency AI Assistant | Site Answers & Founder Guidance",
    description:
      "Ask about iResidency programs and services or get practical general guidance for building a startup.",
    keywords: ["AI assistant for startups", "startup planning AI", "founder tools Nigeria", "iResidency AI assistant"],
  },
  classes: {
    path: "/classes",
    title: "Startup & Technology Classes in Nigeria | iResidency",
    description:
      "Explore practical technology, entrepreneurship and startup classes for founders, builders and teams in South East Nigeria.",
    keywords: ["technology classes Nigeria", "startup courses Nigeria", "entrepreneurship training Enugu", "founder workshops"],
  },
  community: {
    path: "/community",
    title: "Startup & Tech Community in South East Nigeria | iResidency",
    description:
      "Join a community of founders, developers, designers and startup supporters sharing knowledge, opportunities and events through iResidency.",
    keywords: ["startup community Nigeria", "tech community South East Nigeria", "founder network Enugu", "Nigerian tech founders"],
  },
  contact: {
    path: "/contact",
    title: "Contact iResidency | Enugu, Nigeria",
    description:
      "Contact iResidency in Nigeria about startup support, partnerships, workspaces, hiring talent or marketplace services.",
    keywords: ["contact iResidency", "iResidency Enugu contact", "startup hub Nigeria contact", "iResidency partnerships"],
  },
  events: {
    path: "/events",
    title: "Startup Events & Demo Days in South East Nigeria | iResidency",
    description:
      "Find startup demo days, founder meetups, technology workshops and networking events hosted by or connected to iResidency in South East Nigeria.",
    keywords: ["startup events Nigeria", "startup demo day Enugu", "tech workshops South East Nigeria", "founder meetups Nigeria"],
  },
  funding: {
    path: "/funding",
    title: "Startup Funding & Investor Demo Days | iResidency",
    description:
      "Learn about iResidency funding opportunities, investor connections, startup demo days and pitch events for early-stage companies in Nigeria.",
    keywords: ["startup funding Nigeria", "investors for startups Nigeria", "startup pitch events", "demo day South East Nigeria"],
  },
  hire: {
    path: "/hire",
    title: "Hire Tech & Business Talent from the iResidency Ecosystem",
    description:
      "Find developers, designers, AI specialists, HR, finance and wellness professionals from iResidency. Applying for iResidency work is free; profiles cost ₦1,000 per week.",
    keywords: ["hire tech talent Nigeria", "hire software developers Nigeria", "financial advisers Nigeria", "financial advisors Nigeria", "HR professionals Nigeria", "journalists Nigeria", "wellness professionals Nigeria", "startup talent marketplace", "iResidency talent"],
  },
  match: {
    path: "/match",
    title: "Find a Co-founder in Nigeria | iResidency Match",
    description:
      "Find a technical or business co-founder through iResidency's founder matching service for people building startups in South East Nigeria.",
    keywords: ["find a co-founder Nigeria", "technical co-founder Nigeria", "startup co-founder matching", "founder matching South East Nigeria"],
  },
  sell: {
    path: "/sell",
    title: "Sell Software & Digital Products in Nigeria | iResidency",
    description:
      "List your software, apps, templates or digital products on the iResidency marketplace and reach founders and buyers in Nigeria.",
    keywords: ["sell software Nigeria", "sell apps online Nigeria", "digital product marketplace Nigeria", "list startup product"],
  },
  spaces: {
    path: "/spaces",
    title: "Coworking & Startup Workspaces in South East Nigeria",
    description:
      "Find coworking desks, founder workspaces and meeting or event space through iResidency's network across South East Nigeria.",
    keywords: ["coworking South East Nigeria", "startup workspace Enugu", "hot desk Enugu", "meeting space for founders"],
  },
  startups: {
    path: "/startups",
    title: "Startups in South East Nigeria | iResidency Portfolio",
    description:
      "Discover startups building in the iResidency ecosystem across technology, education, commerce, community and AI.",
    keywords: ["startups South East Nigeria", "Nigerian startup companies", "iResidency startups", "technology startups Enugu"],
  },
  tools: {
    path: "/tools",
    title: "Startup Tools for Founders | AI & Video | iResidency",
    description:
      "Explore digital tools for startup founders, including AI chat and video rooms for collaboration, work and early-stage product building.",
    keywords: ["startup tools Nigeria", "AI tools for founders", "video rooms for teams", "founder collaboration tools"],
  },
  updates: {
    path: "/updates",
    title: "Startup News, Founder Stories & iResidency Updates",
    description:
      "Read iResidency announcements, founder stories, startup ecosystem news, product updates and event highlights from Nigeria.",
    keywords: ["startup news Nigeria", "founder stories", "iResidency updates", "South East Nigeria tech news"],
  },
  video: {
    path: "/video",
    title: "iResidency Class Video Rooms | Secure Member Access",
    description:
      "Join your assigned iResidency class video room with a verified account and class code.",
    keywords: ["video rooms for startups", "remote team video calls", "founder collaboration", "iResidency video"],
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
      siteName: "iResidency",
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
