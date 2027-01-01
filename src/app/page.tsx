import { PageScripts } from "@/components/page-scripts";
import Image from "next/image";
import Link from "next/link";
import { ScrollAutoplayVideo } from "./scroll-autoplay-video";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("home");
}

const partners = [
  "Cedeed Innovations",
  "Ball Hard Foundation",
  "TechNigeria",
  "Anambra Tech Hub",
  "Enugu Founders",
  "SE Investors Network",
  "Nnewi Innovation",
  "Build Africa",
] as const;

export default function HomePage() {
  return (
    <>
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
          <div className="partners-section partners-section-full">
            {"\r\n    "}
            <div className="partner-heading">
              <p className="partner-eyebrow">{"Built together"}</p>
              <h2>{"Meet our partners"}</h2>
              <p>{"A growing network of builders, organisations and communities advancing innovation."}</p>
            </div>
            {"\r\n    "}
            <div className="partners-grid">
              {partners.map((partner) => (
                <div className="partner-logo" key={partner}>
                  <span className="partner-symbol" aria-hidden="true">GIIT</span>
                  <span className="partner-name">{partner}</span>
                </div>
              ))}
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
