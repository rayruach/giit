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
  { href: "/build", label: "Start building", description: "Join Go Invent It and start your journey" },
  { href: "/funding", label: "Funding", description: "Apply for capital, meet investors" },
  { href: "/classes", label: "Classes", description: "Courses for founders and makers" },
  { href: "/spaces", label: "Workspaces", description: "Hot desks, offices, event spaces" },
  { href: "/match", label: "Co-founder Match", description: "Find someone to build with" },
];

const moreLinks: MenuLink[] = [
  { href: "/tools", label: "Tools", description: "AI chat, video conferencing" },
  { href: "/community", label: "Community", description: "Members, discussions and spotlights" },
  { href: "/events", label: "Events", description: "Meetups, workshops and demo days" },
  { href: "/campus", label: "Campus", description: "Admissions, campus life and visit information" },
  { href: "/updates", label: "Updates", description: "News, releases, founder stories" },
];

const searchLinks: MenuLink[] = [
  ...buildLinks,
  { href: "/sell", label: "Sell", description: "List your product" },
  { href: "/buy", label: "Buy", description: "Browse the marketplace" },
  { href: "/hire", label: "Hire Talent" },
  ...moreLinks,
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
    case "/spaces":
      shape = <><path d="M4 21V6l8-3 8 3v15M2 21h20" /><path d="M9 21v-5h6v5M8 9h1M15 9h1M8 12h1M15 12h1" /></>;
      break;
    case "/match":
      shape = <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></>;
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
    {
      title: "Platform",
      links: [
        { href: "/sell", label: "Sell" },
        { href: "/buy", label: "Marketplace" },
        { href: "/hire", label: "Hire Talent" },
        { href: "/tools", label: "Tools" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/community", label: "Community" },
        { href: "/events", label: "Events" },
        { href: "/campus", label: "Campus" },
        { href: "/updates", label: "Updates" },
        { href: "/about", label: "About us" },
        { href: "/contact", label: "Contact us" },
      ],
    },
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

function SupportChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState([
    { text: "Hi there! How can we help you today?", fromUser: false },
  ]);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (pathname === "/chat" || pathname === "/video") return;
    const update = () => setShowTop(window.scrollY > 240);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (pathname === "/chat" || pathname === "/video") return null;

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    setMessages((current) => [...current, { text, fromUser: true }]);
    setValue("");
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          text: "Thanks for reaching out! This is a preview — real support is coming soon. For urgent help, email admin@giit.ng.",
          fromUser: false,
        },
      ]);
    }, 800);
  }

  return (
    <div className="fab-group chat-widget">
      <button className={`fab-top${showTop ? " visible" : ""}`} aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
      <div className={`chat-panel${open ? " open" : ""}`}>
        <div className="chat-panel-head">
          <div className="chat-panel-av"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></div>
          <div className="chat-panel-info"><strong>GIIT Support</strong><span>We usually reply within a day</span></div>
        </div>
        <div className="chat-messages">
          {messages.map((message, index) => <div className={`chat-bubble${message.fromUser ? " user" : ""}`} key={`${index}-${message.text}`}>{message.text}</div>)}
        </div>
        <form className="chat-panel-input" onSubmit={sendMessage}>
          <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Type a message…" aria-label="Message" />
          <button type="submit" aria-label="Send message"><svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg></button>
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
  const [loginOpen, setLoginOpen] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loginStatus, setLoginStatus] = useState("");
  const searchDialog = useRef<HTMLDialogElement>(null);
  const loginDialog = useRef<HTMLDialogElement>(null);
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
    if (loginOpen) loginDialog.current?.showModal();
    else loginDialog.current?.close();
  }, [loginOpen]);

  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      if (nav.current && !nav.current.contains(event.target as Node)) setOpenDropdown(null);
    }
    document.addEventListener("click", closeOutside);
    return () => document.removeEventListener("click", closeOutside);
  }, []);

  const filteredSearchLinks = searchLinks.filter((link) =>
    `${link.label} ${link.description ?? ""}`.toLowerCase().includes(searchValue.trim().toLowerCase()),
  );
  const closeNav = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  function submitLogin(event: FormEvent) {
    event.preventDefault();
    setLoginStatus("Login is not connected yet — this is a preview.");
  }

  return (
    <>
      <header>
        <div className="header-bar">
          <Link className="logo" href="/"><Image src="/logo.png" alt="Go Invent It (GIIT) Lab" width={112} height={40} /></Link>
          <nav ref={nav} className={mobileOpen ? "open" : ""} aria-label="Main navigation">
            <Dropdown label="Build" links={buildLinks} open={openDropdown === "Build"} onToggle={() => setOpenDropdown((value) => value === "Build" ? null : "Build")} onNavigate={closeNav} />
            <SiteLink href="/sell" onNavigate={closeNav}>Sell</SiteLink>
            <SiteLink href="/startups" onNavigate={closeNav}>Startups</SiteLink>
            <SiteLink href="/buy" onNavigate={closeNav}>Buy</SiteLink>
            <SiteLink href="/hire" onNavigate={closeNav}>Hire Talent</SiteLink>
            <Dropdown label="More" links={moreLinks} open={openDropdown === "More"} onToggle={() => setOpenDropdown((value) => value === "More" ? null : "More")} onNavigate={closeNav} />
            <SiteLink href="/about" onNavigate={closeNav}>About</SiteLink>
            <SiteLink href="/contact" onNavigate={closeNav}>Contact</SiteLink>
            <Link className="btn mobile-cta" href="/build" onClick={closeNav}>Get started</Link>
          </nav>
          <div className="act">
            <button className="icon" aria-label="Search" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
            <button className="icon" aria-label="Log in" onClick={() => setLoginOpen(true)}><Icon name="user" /></button>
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
      <dialog ref={loginDialog} id="login" className="login-dialog" onClose={() => setLoginOpen(false)}>
        <div className="login-header">
          <Link className="login-brand" href="/" onClick={() => setLoginOpen(false)}><Image src="/logo.png" width={112} height={40} alt="Go Invent It (GIIT) Lab" /></Link>
          <button className="login-close" aria-label="Close" onClick={() => setLoginOpen(false)}><Icon name="close" /></button>
        </div>
        <h2 className="login-title">Welcome back</h2>
        <p className="login-sub">Sign in to your Go Invent It (GIIT) Lab account.</p>
        <form className="login-form" onSubmit={submitLogin}>
          <label className="login-label">Email address<input type="email" required autoComplete="email" placeholder="you@example.com" /></label>
          <label className="login-label">Password
            <div className="login-pw-wrap"><input type={passwordVisible ? "text" : "password"} required autoComplete="current-password" placeholder="Enter your password" />
              <button type="button" className="login-pw-toggle" aria-label={passwordVisible ? "Hide password" : "Show password"} onClick={() => setPasswordVisible((value) => !value)}><Icon name="eye" /></button>
            </div>
          </label>
          <div className="login-forgot"><Link href="/contact">Forgot password?</Link></div>
          <button className="btn" type="submit" style={{ width: "100%", justifyContent: "center" }}>Sign in</button>
          <p role="status" id="login-status">{loginStatus}</p>
        </form>
        <div className="login-divider"><span>or</span></div>
        <div className="login-register"><Link className="btn ghost" href="/build" onClick={() => setLoginOpen(false)}>Create your GIIT account</Link></div>
      </dialog>
      {children}
      <SiteFooter />
      <SupportChat />
    </>
  );
}
