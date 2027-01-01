"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type MenuLink = {
  description?: string;
  href: string;
  label: string;
};

const buildLinks: MenuLink[] = [
  { href: "/build", label: "Incubation", description: "Move from idea to validated company" },
  { href: "/match", label: "Co-founders", description: "Find people to build with" },
  { href: "/startups", label: "Startup portfolio", description: "Explore companies in the ecosystem" },
];

const learnLinks: MenuLink[] = [
  { href: "/classes", label: "Courses", description: "Practical learning for founders and makers" },
  { href: "/tools", label: "Founder tools", description: "AI assistance and collaboration" },
  { href: "/spaces", label: "Workspaces", description: "Hot desks, offices and event spaces" },
];

const marketplaceLinks: MenuLink[] = [
  { href: "/buy", label: "Browse marketplace", description: "Discover software, digital products and hardware" },
  { href: "/sell", label: "Sell a product", description: "Reach buyers across the GIIT ecosystem" },
];

const talentLinks: MenuLink[] = [
  { href: "/hire", label: "Hire talent", description: "Find verified professionals and teams" },
  { href: "/match", label: "Co-founder matching", description: "Match skills, goals and commitment" },
];

const capitalLinks: MenuLink[] = [
  { href: "/funding", label: "Funding opportunities", description: "Grants, introductions and applications" },
  { href: "/startups", label: "Startup portfolio", description: "Discover ventures for partnership" },
];

const communityLinks: MenuLink[] = [
  { href: "/community", label: "Members", description: "Groups, discussions and spotlights" },
  { href: "/events", label: "Events", description: "Meetups, workshops and demo days" },
  { href: "/campus", label: "Hubs & locations", description: "Find GIIT hubs and visit information" },
  { href: "/updates", label: "Updates", description: "News, releases and founder stories" },
];

const searchLinks: MenuLink[] = [
  ...buildLinks,
  ...learnLinks,
  ...marketplaceLinks,
  ...talentLinks,
  ...capitalLinks,
  ...communityLinks,
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
];

function Icon({ name }: { name: "search" | "user" | "close" | "eye" }) {
  if (name === "search") {
    return <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
  }
  if (name === "user") {
    return <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>;
  }
  if (name === "eye") {
    return <svg viewBox="0 0 24 24"><path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
  }
  return <svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>;
}

function SiteLink({
  href,
  children,
  onNavigate,
}: {
  children: ReactNode;
  href: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={onNavigate}
    >
      {children}
    </Link>
  );
}

function DropdownIcon({ href }: { href: string }) {
  let shape: ReactNode;
  switch (href) {
    case "/build":
      shape = <><path d="m12 3 7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4Z" /><path d="m9 12 2 2 4-4" /></>;
      break;
    case "/funding":
      shape = <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.6-.7-1.5-1-2.7-1-1.4 0-2.3.7-2.3 1.7 0 2.5 5.2 1.1 5.2 4 0 1.2-1.1 2.1-2.8 2.1-1.3 0-2.4-.4-3-1.2M12 6v12" /></>;
      break;
    case "/classes":
      shape = <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" /></>;
      break;
    case "/startups":
      shape = <><path d="M5 20V9l7-5 7 5v11M3 20h18M9 20v-6h6v6M9 9h.01M15 9h.01" /></>;
      break;
    case "/spaces":
      shape = <><path d="M4 21V6l8-3 8 3v15M2 21h20" /><path d="M9 21v-5h6v5M8 9h1M15 9h1M8 12h1M15 12h1" /></>;
      break;
    case "/match":
      shape = <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></>;
      break;
    case "/hire":
      shape = <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 8h5M18.5 5.5v5" /></>;
      break;
    case "/buy":
      shape = <><path d="M3 9h18l-1 12H4L3 9Z" /><path d="M8 9V7a4 4 0 0 1 8 0v2" /></>;
      break;
    case "/sell":
      shape = <><path d="M4 7h16v14H4zM4 7l2-4h12l2 4M9 11h6" /></>;
      break;
    case "/campus":
      shape = <><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M6 11v6c4 3 8 3 12 0v-6M21 9v7" /></>;
      break;
    case "/tools":
      shape = <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-3-3 3.7-2.7Z" /></>;
      break;
    case "/community":
      shape = <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>;
      break;
    case "/events":
      shape = <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2" /></>;
      break;
    case "/updates":
      shape = <><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" /><path d="M7 4V2M17 4V2" /></>;
      break;
    default:
      shape = <><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /></>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true">{shape}</svg>;
}

function Dropdown({
  label,
  links,
  open,
  onToggle,
  onNavigate,
}: {
  label: string;
  links: MenuLink[];
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="nav-drop">
      <button
        className={`nav-drop-btn${open ? " open" : ""}`}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className={`nav-drop-menu${open ? " open" : ""}`}>
        {links.map((link, index) => (
          <div className="nav-drop-item" key={link.href}>
            {index > 0 && <div className="drop-divider" />}
            <SiteLink href={link.href} onNavigate={onNavigate}>
              <DropdownIcon href={link.href} />
              <div>
                <div className="drop-label">{link.label}</div>
                {link.description && <div className="drop-desc">{link.description}</div>}
              </div>
            </SiteLink>
          </div>
        ))}
      </div>
    </div>
  );
}

function SiteFooter() {
  const groups = [
    { title: "Build", links: buildLinks },
    { title: "Learn", links: learnLinks },
    { title: "Marketplace", links: marketplaceLinks },
    { title: "Talent", links: talentLinks },
    { title: "Capital", links: capitalLinks },
    { title: "Community", links: communityLinks },
  ];

  return (
    <footer className="w">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="logo" href="/"><Image src="/logo.png" width={90} height={32} alt="Go Invent It (GIIT) Lab" /></Link>
          <p>Go Invent It (GIIT) Lab gives early-stage founders a desk, a co-founder, funding, and a marketplace. All in one place.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <div className="footer-heading">{group.title}</div>
            {group.links.map((link) => <SiteLink key={link.href} href={link.href}>{link.label}</SiteLink>)}
          </div>
        ))}
      </div>
      <div className="footer-bottom">© 2026 Go Invent It (GIIT) Lab</div>
    </footer>
  );
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isSupportChatResponse(
  value: unknown,
): value is { reply: string; sources?: unknown } {
  return (
    isObjectRecord(value) &&
    typeof value.reply === "string"
  );
}

function SupportChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<{
    text: string;
    fromUser: boolean;
    sources?: { title: string; path: string }[];
  }[]>([
    { text: "Hi! Ask me about GIIT's programs, services, locations, or contact details.", fromUser: false },
  ]);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!open || !container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  useEffect(() => {
    if (pathname === "/chat" || pathname === "/video") return;
    const update = () => setShowTop(window.scrollY > 240);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (pathname === "/chat" || pathname === "/video") return null;

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = value.trim();
    if (!text || isSending) return;
    setMessages((current) => [
      ...current,
      { text, fromUser: true },
      { text: "Searching GIIT information…", fromUser: false },
    ]);
    setValue("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const errorMessage =
          isObjectRecord(result) && typeof result.error === "string"
            ? result.error
            : "I couldn't look that up right now. Please try again.";
        throw new Error(errorMessage);
      }

      if (!isSupportChatResponse(result)) {
        throw new Error("I couldn't look that up right now. Please try again.");
      }

      const sources =
        Array.isArray(result.sources)
          ? result.sources.filter(
              (source): source is { title: string; path: string } =>
                isObjectRecord(source) &&
                "title" in source &&
                typeof source.title === "string" &&
                "path" in source &&
                typeof source.path === "string" &&
                source.path.startsWith("/") &&
                !source.path.startsWith("//"),
            )
          : [];

      setMessages((current) => [
        ...current.slice(0, -1),
        { text: result.reply, fromUser: false, sources },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current.slice(0, -1),
        {
          text: error instanceof Error ? error.message : "I couldn't look that up right now. Please try again.",
          fromUser: false,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="fab-group chat-widget">
      <button className={`fab-top${showTop ? " visible" : ""}`} aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
      <div className={`chat-panel${open ? " open" : ""}`}>
        <div className="chat-panel-head">
          <div className="chat-panel-av"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></div>
          <div className="chat-panel-info"><strong>GIIT Support</strong><span>Ask about information on this site</span></div>
        </div>
        <div className="chat-messages" ref={messagesContainerRef}>
          {messages.map((message, index) => (
            <div className={`chat-bubble${message.fromUser ? " user" : ""}`} key={`${index}-${message.text}`}>
              {message.text}
              {message.sources?.map((source) => (
                <Link href={source.path} key={`${source.path}-${source.title}`}>
                  {source.title}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <form className="chat-panel-input" onSubmit={sendMessage}>
          <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Ask about GIIT…" aria-label="Message" disabled={isSending} />
          <button type="submit" aria-label="Send message" disabled={isSending || !value.trim()}><svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg></button>
        </form>
      </div>
      <button className={`chat-toggle${open ? " open" : ""}`} aria-label={open ? "Close support chat" : "Open support chat"} onClick={() => setOpen((current) => !current)}>
        <svg className="icon-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        <svg className="icon-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
      </button>
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchDialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-open", mobileOpen);
    return () => document.body.classList.remove("mobile-nav-open");
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) searchDialog.current?.showModal();
    else searchDialog.current?.close();
  }, [searchOpen]);

  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      if (nav.current && !nav.current.contains(event.target as Node)) setOpenDropdown(null);
    }
    document.addEventListener("click", closeOutside);
    return () => document.removeEventListener("click", closeOutside);
  }, []);

  const uniqueSearchLinks = Array.from(
    new Map(searchLinks.map((link) => [link.href, link])).values(),
  );
  const filteredSearchLinks = uniqueSearchLinks.filter((link) =>
    `${link.label} ${link.description ?? ""}`.toLowerCase().includes(searchValue.trim().toLowerCase()),
  );
  const closeNav = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      <header>
        <div className="header-bar">
          <Link className="logo" href="/"><Image src="/logo.png" alt="Go Invent It (GIIT) Lab" width={112} height={40} /></Link>
          <nav ref={nav} className={mobileOpen ? "open" : ""} aria-label="Main navigation">
            <Dropdown label="Build" links={buildLinks} open={openDropdown === "Build"} onToggle={() => setOpenDropdown((value) => value === "Build" ? null : "Build")} onNavigate={closeNav} />
            <Dropdown label="Learn" links={learnLinks} open={openDropdown === "Learn"} onToggle={() => setOpenDropdown((value) => value === "Learn" ? null : "Learn")} onNavigate={closeNav} />
            <Dropdown label="Marketplace" links={marketplaceLinks} open={openDropdown === "Marketplace"} onToggle={() => setOpenDropdown((value) => value === "Marketplace" ? null : "Marketplace")} onNavigate={closeNav} />
            <Dropdown label="Talent" links={talentLinks} open={openDropdown === "Talent"} onToggle={() => setOpenDropdown((value) => value === "Talent" ? null : "Talent")} onNavigate={closeNav} />
            <Dropdown label="Capital" links={capitalLinks} open={openDropdown === "Capital"} onToggle={() => setOpenDropdown((value) => value === "Capital" ? null : "Capital")} onNavigate={closeNav} />
            <Dropdown label="Community" links={communityLinks} open={openDropdown === "Community"} onToggle={() => setOpenDropdown((value) => value === "Community" ? null : "Community")} onNavigate={closeNav} />
            <SiteLink href="/about" onNavigate={closeNav}>About</SiteLink>
            <Link className="btn mobile-cta" href="/build" onClick={closeNav}>Get started</Link>
          </nav>
          <div className="act">
            <button className="icon" aria-label="Search" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
            <Link className="icon" href="/account" aria-label="Account"><Icon name="user" /></Link>
            <Link className="btn" href="/build">Get started</Link>
            <button className="icon" id="menu" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>
              <span className="bar1" /><span className="bar2" /><span className="bar3" />
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && <button className="mobile-nav-backdrop" aria-label="Close navigation" onClick={closeNav} />}
      <dialog ref={searchDialog} id="search" className="search-dialog" onClose={() => setSearchOpen(false)}>
        <div className="search-header">
          <label className="search-label" htmlFor="q"><Icon name="search" /><input id="q" type="search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search anything..." autoComplete="off" /></label>
          <button className="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}><Icon name="close" /></button>
        </div>
        <div id="r" className="search-results">
          {filteredSearchLinks.map((link) => <SiteLink key={link.href} href={link.href} onNavigate={() => setSearchOpen(false)}>{link.description ? `${link.label}: ${link.description}` : link.label}</SiteLink>)}
          {!filteredSearchLinks.length && <p style={{ padding: "12px 20px", fontSize: 14, color: "var(--mute)" }}>No matches.</p>}
        </div>
      </dialog>
      {children}
      <SiteFooter />
      <SupportChat />
    </>
  );
}
