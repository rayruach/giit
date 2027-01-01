import { PageScripts } from "@/components/page-scripts";
import Image from "next/image";
import Link from "next/link";
import { ScrollAutoplayVideo } from "./scroll-autoplay-video";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("home");
}

const partnerIconShapes = {
  sparkle: <path d="m12 3 2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1L12 3Z" />,
  heart: <path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7a4.4 4.4 0 0 1 8.8 0 4.4 4.4 0 0 1 8.8 0Z" />,
  circuit: <><rect x="5" y="5" width="14" height="14" rx="3" /><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m14 0h3M2 15h3m14 0h3M9 10h6v4H9z" /></>,
  network: <><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="m7 7 3 3m7-3-3 3m-7 7 3-3m7 3-3-3" /></>,
  bulb: <><path d="M9 18h6m-5 3h4m-5-6.5a7 7 0 1 1 6 0c-.8.6-1 1.4-1 2.5h-4c0-1.1-.2-1.9-1-2.5Z" /><path d="M12 3v2m8 7h-2M6 12H4m13.7-5.7-1.4 1.4M7.7 7.7 6.3 6.3" /></>,
  growth: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7m-5 0h5v5" /></>,
  flower: <><circle cx="12" cy="12" r="2.5" /><path d="M12 3.5c2.4 0 3.3 3 1.4 4.5M20.5 8c1.2 2.1-.8 4.5-3.1 3.5m3.1 4.5c-1.2 2.1-4.3 1.7-4.5-.8m-4 5.3c-2.4 0-3.3-3-1.4-4.5M3.5 16c-1.2-2.1.8-4.5 3.1-3.5M3.5 8c1.2-2.1 4.3-1.7 4.5.8" /></>,
  city: <><path d="M3 21h18M5 21V9l5-3v15m0-11 5-3v14m0-10 4-2v12" /><path d="M7.5 11h.01m0 3h.01m4-2h.01m0 3h.01m4-2h.01m0 3h.01" /></>,
};

const partners = [
  { name: "Cedeed Innovations", icon: "sparkle" },
  { name: "Ball Hard Foundation", icon: "heart" },
  { name: "TechNigeria", icon: "circuit" },
  { name: "Anambra Tech Hub", icon: "network" },
  { name: "Enugu Founders", icon: "bulb" },
  { name: "SE Investors Network", icon: "growth" },
  { name: "Nnewi Innovation", icon: "flower" },
  { name: "Build Africa", icon: "city" },
] as const;

function PartnerTrack({ reverse = false, decorative = false }: { reverse?: boolean; decorative?: boolean }) {
  return (
    <div className={`marquee-track marquee-row${reverse ? " reverse" : ""}`} aria-hidden={decorative || undefined}>
      {[...partners, ...partners].map((partner, index) => (
        <div className="partner-logo" aria-hidden={decorative || index >= partners.length || undefined} key={`${partner.name}-${index}`}>
          <span className="partner-symbol" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {partnerIconShapes[partner.icon]}
            </svg>
          </span>
          <span className="partner-name">{partner.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n/* Stats bar */\r\n.stats-bar{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin:60px 0}\r\n.stat-item{background:var(--card);padding:28px 20px;text-align:center}\r\n.stat-item strong{display:block;font-size:36px;font-weight:800;color:#094886;line-height:1}\r\n.stat-item span{font-size:13px;color:var(--mute);margin-top:6px;display:block;line-height:1.4}\r\n\r\n/* Partner marquee */\r\n.marquee-wrap{overflow:hidden;padding:48px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:80px 0 0}\r\n.marquee-label{text-align:center;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--mute);margin-bottom:28px}\r\n.marquee-track{display:flex;gap:60px;animation:marquee 28s linear infinite;width:max-content}\r\n.marquee-wrap:hover .marquee-track{animation-play-state:paused}\r\n@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}\r\n.partner-logo{display:flex;align-items:center;justify-content:center;opacity:.35;filter:grayscale(1);transition:opacity .3s,filter .3s;flex-shrink:0}\r\n.partner-logo:hover{opacity:.7;filter:grayscale(0)}\r\n.partner-logo svg{height:28px;width:auto;fill:var(--ink)}\r\n.partner-logo span{font-size:16px;font-weight:800;letter-spacing:-.02em;color:var(--ink)}\r\n\r\n/* Blog preview */\r\n.blog-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}\r\n.blog-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:14px;transition:transform .3s,box-shadow .3s;box-shadow:var(--shadow)}\r\n.blog-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}\r\n.blog-card-top{display:flex;align-items:center;gap:14px}\r\n      .blog-avatar{width:44px;height:44px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;background:#094886;font-weight:800;font-size:14px;color:#fff}\r\n.blog-meta{display:flex;flex-direction:column;gap:3px}\r\n.blog-author{font-size:13px;font-weight:700;color:var(--ink)}\r\n.blog-date{font-size:12px;color:var(--mute)}\r\n.blog-tag{font-size:11px;font-weight:700;padding:2px 9px;border-radius:99px;background:#eef2ff;color:#094886;width:fit-content}\r\n.blog-title{font-size:15px;font-weight:800;line-height:1.35;color:var(--ink)}\r\n.blog-excerpt{font-size:13px;color:var(--mute);line-height:1.65;flex:1}\r\n.blog-read{font-size:13px;font-weight:700;color:#094886;text-decoration:none;display:inline-flex;align-items:center;gap:4px;transition:gap .2s}\r\n.blog-read:hover{gap:8px}\r\n\r\n\r\n@media(max-width:820px){\r\n  .stats-bar{grid-template-columns:1fr 1fr}\r\n  .blog-grid{grid-template-columns:1fr}\r\n}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="hero">
          {"\r\n    "}
          <div className="hero-inner w">
            {"\r\n      "}
            <div className="hero-copy">
              {"\r\n        "}
              <h1>
                <span>{"From ideas to companies."}</span>
                <span>{"Build the journey with us."}</span>
              </h1>
              {"\r\n        "}
              <p>{"Go Invent It (GIIT) Lab gives early-stage founders a desk, a co-founder, funding, and a marketplace. All in one place."}</p>
              {"\r\n        "}
              <div className="row">
                {"\r\n          "}
                <Link className="btn" href="/build">{"Start building"}</Link>
                {"\r\n          "}
                <Link className="btn ghost" href="/community">{"Join the community"}</Link>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            <div className="stats-bar">
              <div className="stat-item">
                <strong>{"01"}</strong>
                <span>{"Validate the problem and customer"}</span>
              </div>
              <div className="stat-item">
                <strong>{"02"}</strong>
                <span>{"Build with talent and mentorship"}</span>
              </div>
              <div className="stat-item">
                <strong>{"03"}</strong>
                <span>{"Launch through the GIIT marketplace"}</span>
              </div>
              <div className="stat-item">
                <strong>{"04"}</strong>
                <span>{"Grow with capital and partnerships"}</span>
              </div>
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        <div className="w">
          {"\r\n  "}
          {"\r\n  "}
          <h2 id="paths">{"Choose your starting point"}</h2>
          <p className="section-summary blog-summary">{"Build a company, learn a skill, find people, reach customers or access capital."}</p>
          {"\r\n  "}
          <div className="bento">
            {"\r\n    "}
            <article className="tile big glow">
              {"\r\n      "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 4l6 6-3 1-4-4zM13 9l-9 9 2 2 9-9"></path>
              </svg>
              {"\r\n      "}
              <h3>{"Build"}</h3>
              {"\r\n      "}
              <p>{"Turn an idea into a company, with people around you."}</p>
              {"\r\n      "}
              <div className="chips">
                <span>{"Join a class"}</span>
                <span>{"Grab a desk"}</span>
                <span>{"Find a co-founder"}</span>
                <span>{"Pitch for funding"}</span>
              </div>
              {"\r\n      "}
              <Link className="btn" href="/build">{"Start building"}</Link>
              {"\r\n    "}
            </article>
            {"\r\n    "}
            <article className="tile">
              {"\r\n      "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12V3h9l9 9-9 9z"></path>
                <circle cx="8" cy="8" r="1.5"></circle>
              </svg>
              {"\r\n      "}
              <h3>{"Sell"}</h3>
              {"\r\n      "}
              <p>{"List the software, tools or hardware you built so buyers can find it."}</p>
              {"\r\n      "}
              <Link className="btn" href="/sell">{"List a product"}</Link>
              {"\r\n    "}
            </article>
            {"\r\n    "}
            <article className="tile">
              {"\r\n      "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l-1 13H6zM9 8a3 4 0 0 1 6 0"></path>
              </svg>
              {"\r\n      "}
              <h3>{"Buy"}</h3>
              {"\r\n      "}
              <p>{"Discover and purchase ready-made apps, templates and tech built here."}</p>
              {"\r\n      "}
              <Link className="btn" href="/buy">{"Find a product"}</Link>
              {"\r\n    "}
            </article>
            {"\r\n    "}
            <article className="tile big">
              {"\r\n      "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="9" cy="8" r="4"></circle>
                <path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 10l2 2 4-4"></path>
              </svg>
              {"\r\n      "}
              <h3>{"Hire Talent"}</h3>
              {"\r\n      "}
              <p>{"Create a skill account, join the queue and match with startups."}</p>
              {"\r\n      "}
              <div className="chips">
                <span>{"1. Create account"}</span>
                <span>{"2. Join queue"}</span>
                <span>{"3. Get matched"}</span>
              </div>
              {"\r\n      "}
              <Link className="btn" href="/hire">{"Join the queue"}</Link>
              {"\r\n    "}
            </article>
            {"\r\n  "}
          </div>
          <section className="more startups-section" id="startups">
            {"\r\n    "}
            <div className="startup-heading">
              {"\r\n      "}
              <div>
                {"\r\n        "}
                <h2>{"Companies built in the GIIT ecosystem"}</h2>
                {"\r\n      "}
              </div>
              {"\r\n      "}
              <p>{"Explore startups founded, built or supported through Go Invent It across education, commerce, safety, community, rewards and artificial intelligence."}</p>
              {"\r\n    "}
            </div>
            {"\r\n    "}
            <div className="startup-grid">
              {"\r\n      "}
              <article className="startup-card">
                {"\r\n        "}
                <div className="startup-meta">
                  <span>{"EdTech"}</span>
                  <span className="startup-status">{"Live"}</span>
                </div>
                {"\r\n        "}
                <h3>{"RadSmart"}</h3>
                {"\r\n        "}
                <p>{"School management and assessment tools for records, exams, and administration."}</p>
                {"\r\n        "}
                <a href="https://radsmart.ng/" target="_blank" rel="noopener noreferrer">
                  {"Visit platform "}
                  <span aria-hidden="true">{"→"}</span>
                </a>
                {"\r\n      "}
              </article>
              {"\r\n      "}
              <article className="startup-card">
                {"\r\n        "}
                <div className="startup-meta">
                  <span>{"Legal and Commerce"}</span>
                  <span className="startup-status">{"Live"}</span>
                </div>
                {"\r\n        "}
                <h3>{"Upfront"}</h3>
                {"\r\n        "}
                <p>{"An online agreement platform for formalizing transactions and upfront payments."}</p>
                {"\r\n        "}
                <a href="https://upfrontng.com/" target="_blank" rel="noopener noreferrer">
                  {"Visit platform "}
                  <span aria-hidden="true">{"→"}</span>
                </a>
                {"\r\n      "}
              </article>
              {"\r\n      "}
              <article className="startup-card">
                {"\r\n        "}
                <div className="startup-meta">
                  <span>{"Emergency Response"}</span>
                  <span className="startup-status">{"Live"}</span>
                </div>
                {"\r\n        "}
                <h3>{"SEER"}</h3>
                {"\r\n        "}
                <p>{"Citizen alerts and rapid responder dispatch for critical incidents."}</p>
                {"\r\n        "}
                <a href="https://seer.ng/" target="_blank" rel="noopener noreferrer">
                  {"Visit platform "}
                  <span aria-hidden="true">{"→"}</span>
                </a>
                {"\r\n      "}
              </article>
              {"\r\n    "}
            </div>
            {"\r\n    "}
            <div className="startup-view-all">
              {"\r\n      "}
              <Link className="btn ghost" href="/startups">{"View all startups"}</Link>
              {"\r\n    "}
            </div>
            {"\r\n  "}
          </section>
          <section className="more" aria-label="GIIT video">
            <figure className="giit-video-frame">
              <ScrollAutoplayVideo />
              <div className="giit-video-copy">
                <h2>{"Bring your idea to life"}</h2>
                <p>{"GIIT brings founders the people, workspace and practical support to shape an idea into a company."}</p>
              </div>
            </figure>
          </section>
          {"\r\n\r\n  "}
          {"\r\n  "}
          <section className="more" id="faq">
            {"\r\n    "}
            <div className="faq-heading">
              <div>
                <p className="faq-eyebrow">{"Questions, answered"}</p>
                <h2>{"Everything you need to get started"}</h2>
              </div>
              <p>{"Quick answers about building, workspace, funding and getting involved with GIIT."}</p>
            </div>
            {"\r\n    "}
            <div className="faq-list">
            <details>
              <summary>{"Who is Go Invent It (GIIT) Lab for?"}</summary>
              <p>{"Early-stage founders, engineers, designers, marketers, startups and skilled people across and beyond. If you are building something, there is a place for you here."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"Do I need to be physically in South East Nigeria?"}</summary>
              <p>{"No. The online platform includes AI tools, a marketplace, a talent queue and community access for anyone anywhere. Physical workspaces are available in Enugu, Anambra, Asaba, Port Harcourt and Abuja."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"What can I sell on the marketplace?"}</summary>
              <p>{"Software, web and mobile apps, templates, tools and hardware that you built. Listing is free for all GIIT members."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"How does co-founder matching work?"}</summary>
              <p>{"You apply with a short description of what you are building and what skills you need. The GIIT team reviews applications and makes warm introductions to compatible profiles within five business days."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"How do I access funding?"}</summary>
              <p>{"GIIT runs quarterly demo days where selected founders pitch to a panel of investors. Apply through the Funding page. Applications are free and open to all members."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"Is there a free tier?"}</summary>
              <p>{"Yes. You can join the community, browse the marketplace and use the AI Assistant (10 messages a day) for free. Upgrade to Builder or Studio for full access."}</p>
            </details>
            {"\r\n    "}
            <details>
              <summary>{"Where are the physical hubs?"}</summary>
              <p>
                {"Enugu, Awka, Nnewi (Anambra State), Asaba, Port Harcourt and Abuja. See "}
                <Link href="/spaces" style={{ color: "#094886", textDecoration: "underline" }}>{"Workspaces"}</Link>
                {" for details and pricing."}
              </p>
            </details>
            </div>
            {"\r\n  "}
          </section>
          {"\r\n\r\n  "}
          {"\r\n  "}
          <div className="marquee-wrap marquee-wrap-full">
            {"\r\n    "}
            <div className="partner-heading">
              <p className="partner-eyebrow">{"Built together"}</p>
              <h2>{"Trusted by founders and partners across Nigeria"}</h2>
              <p>{"A growing network of builders, organisations and communities advancing innovation."}</p>
            </div>
            {"\r\n    "}
            <div className="marquee-rows">
              <PartnerTrack />
              <PartnerTrack reverse decorative />
            </div>
            {"\r\n  "}
          </div>
          {"\r\n\r\n  "}
          {"\r\n  "}
          <section className="more">
            {"\r\n    "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
              {"\r\n      "}
              <div className="blog-section-heading">
                <h2 style={{ marginBottom: "0" }}>{"From the GIIT blog"}</h2>
                <p className="section-summary">
                  {"Founder stories, platform news and practical ideas from across the GIIT ecosystem."}
                </p>
              </div>
              {"\r\n      "}
              <Link className="btn ghost" href="/updates">{"Read all posts"}</Link>
              {"\r\n    "}
            </div>
            {"\r\n    "}
            <div className="blog-grid">
              {"\r\n\r\n      "}
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT founder workspace">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                {"\r\n        "}
                <div className="blog-card-top">
                  {"\r\n          "}
                  <div className="blog-avatar">{"NP"}</div>
                  {"\r\n          "}
                  <div className="blog-meta">
                    {"\r\n            "}
                    <span className="blog-author">{"Nadia Patel"}</span>
                    {"\r\n            "}
                    <span className="blog-date">{"14 January 2026"}</span>
                    {"\r\n          "}
                  </div>
                  {"\r\n        "}
                </div>
                {"\r\n        "}
                <span className="blog-tag">{"Founder Story"}</span>
                {"\r\n        "}
                <div className="blog-title">{"How DataVault went from idea to 500 paying customers in 6 months"}</div>
                {"\r\n        "}
                <p className="blog-excerpt">{"Nadia joined GIIT with a spreadsheet and an idea. Six months later she had 500 paying customers and a team of four. Here's what actually worked."}</p>
                {"\r\n        "}
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="206 likes">♥ 206</span>
                  <span aria-label="14 comments">◯ 14</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
                {"\r\n      "}
              </div>
              {"\r\n\r\n      "}
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT platform workspace">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                {"\r\n        "}
                <div className="blog-card-top">
                  {"\r\n          "}
                  <div className="blog-avatar">{"GI"}</div>
                  {"\r\n          "}
                  <div className="blog-meta">
                    {"\r\n            "}
                    <span className="blog-author">{"GIIT Team"}</span>
                    {"\r\n            "}
                    <span className="blog-date">{"January 2026"}</span>
                    {"\r\n          "}
                  </div>
                  {"\r\n        "}
                </div>
                {"\r\n        "}
                <span className="blog-tag">{"Platform News"}</span>
                {"\r\n        "}
                <div className="blog-title">{"GIIT launches with AI Assistant, Video Rooms and a live marketplace"}</div>
                {"\r\n        "}
                <p className="blog-excerpt">{"The platform now ships with built-in AI chat, video conferencing, a talent queue and a marketplace. Version 1.0 is here."}</p>
                {"\r\n        "}
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="184 likes">♥ 184</span>
                  <span aria-label="9 comments">◯ 9</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
                {"\r\n      "}
              </div>
              {"\r\n\r\n      "}
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT community and demo day">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                {"\r\n        "}
                <div className="blog-card-top">
                  {"\r\n          "}
                  <div className="blog-avatar">{"JO"}</div>
                  {"\r\n          "}
                  <div className="blog-meta">
                    {"\r\n            "}
                    <span className="blog-author">{"James Osei"}</span>
                    {"\r\n            "}
                    <span className="blog-date">{"10 January 2026"}</span>
                    {"\r\n          "}
                  </div>
                  {"\r\n        "}
                </div>
                {"\r\n        "}
                <span className="blog-tag">{"Event"}</span>
                {"\r\n        "}
                <div className="blog-title">{"Demo Day returns on 15 February. Applications are now open"}</div>
                {"\r\n        "}
                <p className="blog-excerpt">{"Five startups will pitch live to investors. Applications are free and close Friday 7 February. Spectators are welcome."}</p>
                {"\r\n        "}
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="127 likes">♥ 127</span>
                  <span aria-label="18 comments">◯ 18</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
                {"\r\n      "}
              </div>
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT community members">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                <div className="blog-card-top">
                  <div className="blog-avatar">{"GI"}</div>
                  <div className="blog-meta">
                    <span className="blog-author">{"GIIT Team"}</span>
                    <span className="blog-date">{"3 January 2026"}</span>
                  </div>
                </div>
                <span className="blog-tag">{"Community"}</span>
                <div className="blog-title">{"Go Invent welcomes 12 new members to the ecosystem"}</div>
                <p className="blog-excerpt">
                  {"Engineers, designers, marketers and operators are joining the GIIT community to build, collaborate and grow."}
                </p>
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="98 likes">♥ 98</span>
                  <span aria-label="7 comments">◯ 7</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
              </div>
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT marketplace">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                <div className="blog-card-top">
                  <div className="blog-avatar">{"GI"}</div>
                  <div className="blog-meta">
                    <span className="blog-author">{"GIIT Team"}</span>
                    <span className="blog-date">{"20 December 2025"}</span>
                  </div>
                </div>
                <span className="blog-tag">{"Marketplace"}</span>
                <div className="blog-title">{"The GIIT marketplace is open for founders and buyers"}</div>
                <p className="blog-excerpt">
                  {"Founders can list software, templates, tools and hardware, while buyers browse products built by the ecosystem."}
                </p>
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="76 likes">♥ 76</span>
                  <span aria-label="11 comments">◯ 11</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
              </div>
              <div className="blog-card">
                <div className="blog-image" role="img" aria-label="GIIT founder guide">
                  <Image src="/hero-founders.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                <div className="blog-card-top">
                  <div className="blog-avatar">{"GI"}</div>
                  <div className="blog-meta">
                    <span className="blog-author">{"GIIT Team"}</span>
                    <span className="blog-date">{"January 2026"}</span>
                  </div>
                </div>
                <span className="blog-tag">{"Founder Guide"}</span>
                <div className="blog-title">{"What to validate before building your first product"}</div>
                <p className="blog-excerpt">
                  {"Start with a real customer problem, speak with the people who experience it and test your assumptions before you build."}
                </p>
                <Link className="blog-read" href="/updates">
                  {"Read more "}
                  <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px", stroke: "#094886", fill: "none" }}>
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
                <div className="blog-actions" aria-label="Post engagement">
                  <span aria-label="63 likes">♥ 63</span>
                  <span aria-label="5 comments">◯ 5</span>
                  <button type="button" aria-label="More options">•••</button>
                </div>
              </div>
              {"\r\n\r\n    "}
            </div>
            {"\r\n  "}
          </section>
          {"\r\n\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="index.html" scripts={[]} />
    </>
  );
}
