import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("about");
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\r\n{\r\n  \"@context\": \"https://schema.org\",\r\n  \"@graph\": [\r\n    {\r\n      \"@type\": \"Person\",\r\n      \"@id\": \"https://goinventit.com/#raymond-arinze\",\r\n      \"name\": \"Raymond Arinze\",\r\n      \"alternateName\": \"Raymond Ruach\",\r\n      \"jobTitle\": \"Founder, Go Invent It (GIIT) Lab\",\r\n      \"description\": \"Raymond Arinze is a software developer, philanthropist, former chairman of Cedeed Innovations Ltd (2024–2026), and founder of Go Invent It (GIIT) Lab and the Ball Hard Foundation.\",\r\n      \"url\": \"https://goinventit.com/about\",\r\n      \"knowsAbout\": [\"Software Development\", \"Technology Incubation\", \"Startup Ecosystems\", \"Tech\", \"Anambra State Technology\"]\r\n    },\r\n    {\r\n      \"@type\": \"Organization\",\r\n      \"@id\": \"https://goinventit.com/#organization\",\r\n      \"name\": \"Go Invent It (GIIT) Lab\",\r\n      \"alternateName\": \"GIIT\",\r\n      \"description\": \"South East Nigeria's most ambitious technology facility — a platform and physical hub for founders, builders and talent.\",\r\n      \"url\": \"https://goinventit.com\",\r\n      \"foundingDate\": \"2026\",\r\n      \"founder\": { \"@id\": \"https://goinventit.com/#raymond-arinze\" },\r\n      \"areaServed\": [\"Enugu\", \"Anambra\", \"Asaba\", \"Port Harcourt\", \"Abuja\", \"Nigeria\"]\r\n    }\r\n  ]\r\n}\r\n" }} />
      <style dangerouslySetInnerHTML={{ __html: "\r\n/* About hero */\r\n.about-page-hero{position:relative;min-height:460px;margin:28px 0 48px;display:flex;align-items:flex-end;overflow:hidden;border-radius:28px;background-image:linear-gradient(90deg,rgba(5,27,58,.94) 0%,rgba(5,27,58,.82) 46%,rgba(5,27,58,.18) 100%),url('/hero-founders.jpg');background-position:center;background-size:cover;color:#fff;box-shadow:var(--shadow)}\r\n.about-page-hero-content{position:relative;width:min(720px,88%);padding:56px}\r\n.about-page-hero-eyebrow{margin-bottom:12px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#cfe1f7}\r\n.about-page-hero h1{max-width:680px;font-size:clamp(34px,5vw,58px);line-height:1.04;color:#fff}\r\n.about-page-hero p{max-width:58ch;margin-top:18px;font-size:17px;line-height:1.7;color:#f1f5fa}\r\n.about-page-hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}\r\n.about-page-hero-actions .btn{background:#f05a28;color:#fff;border-color:#f05a28}\r\n.about-page-hero-actions .btn.ghost{background:#ffffff12;color:#fff;border-color:#ffffff80}\r\n\r\n/* Mission / Vision split */\r\n.mv-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:16px}\r\n.mv-card{border-radius:24px;padding:36px;display:flex;flex-direction:column;gap:14px}\r\n.mv-card.mission{background:#094886;color:#fff}\r\n.mv-card.vision{background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow)}\r\n.mv-card svg{width:36px;height:36px;flex-shrink:0}\r\n.mv-card.mission svg{stroke:#fff}\r\n.mv-card.vision svg{stroke:#094886}\r\n.mv-label{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;opacity:.7}\r\n.mv-card.mission .mv-label{color:#fff}\r\n.mv-card.vision .mv-label{color:#094886}\r\n.mv-card h3{font-size:22px;font-weight:800;line-height:1.2}\r\n.mv-card p{font-size:15px;line-height:1.75;opacity:.85}\r\n.mv-card.mission p{color:#fff}\r\n.mv-card.vision p{color:var(--mute)}\r\n\r\n/* Pillars */\r\n.pillars{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:16px}\r\n.pillar{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:28px;display:flex;gap:16px;align-items:flex-start;box-shadow:var(--shadow)}\r\n.pillar-icon{width:44px;height:44px;border-radius:12px;background:#eef2ff;display:grid;place-items:center;flex-shrink:0}\r\n.pillar-icon svg{width:22px;height:22px;stroke:#094886}\r\n.pillar h3{font-size:16px;font-weight:800;margin-bottom:6px}\r\n.pillar p{font-size:14px;color:var(--mute);line-height:1.65}\r\n\r\n/* Founder block */\r\n.founder-wrap{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:40px;box-shadow:var(--shadow);display:grid;grid-template-columns:auto 1fr;gap:32px;align-items:start}\r\n      .founder-av{width:72px;height:72px;border-radius:50%;background:#094886;display:grid;place-items:center;font-size:24px;font-weight:800;color:#fff;flex-shrink:0}\r\n.founder-title-row{margin-bottom:12px}\r\n.founder-title-row h3{font-size:20px;font-weight:800}\r\n.founder-title-row span{font-size:14px;color:#094886;font-weight:600}\r\n.founder-bio{color:var(--mute);font-size:15px;line-height:1.75;margin-bottom:20px}\r\n.creds{display:grid;gap:8px}\r\n.cred{display:flex;gap:10px;font-size:13px;color:var(--mute);align-items:flex-start}\r\n.cred svg{width:15px;height:15px;stroke:#094886;flex-shrink:0;margin-top:2px}\r\n.quote-wrap{margin-top:40px;padding:32px;background:linear-gradient(135deg,#1a0f4f,#094886);border-radius:24px}\r\n.quote-text{font-size:clamp(17px,2.2vw,22px);font-weight:700;color:#fff;line-height:1.5;position:relative;padding-left:20px;border-left:3px solid #f05a28}\r\n.quote-attr{margin-top:14px;font-size:13px;color:#ffffff88}\r\n\r\n/* Stats */\r\n.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-top:16px}\r\n.stat-box{background:var(--card);padding:24px 16px;text-align:center}\r\n.stat-box strong{display:block;font-size:30px;font-weight:800;color:#094886;line-height:1}\r\n.stat-box span{font-size:12px;color:var(--mute);margin-top:5px;display:block}\r\n\r\n/* CTA join strip */\r\n.about-cta{margin-top:60px;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:40px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;box-shadow:var(--shadow)}\r\n.about-cta h3{font-size:22px;font-weight:800;margin-bottom:8px}\r\n.about-cta p{color:var(--mute);font-size:15px;max-width:48ch}\r\n\r\n      @media(max-width:820px){\r\n.about-page-hero{min-height:400px;margin-top:18px;border-radius:20px;background-position:62% center}\r\n.about-page-hero-content{width:100%;padding:34px 26px}\r\n  .mv-grid,.pillars,.founder-wrap,.stats-row{grid-template-columns:1fr}\r\n  .stats-row{grid-template-columns:1fr 1fr}\r\n  .founder-wrap{grid-template-columns:1fr}\r\n  .about-cta{flex-direction:column;align-items:flex-start}\r\n}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="about-page-hero">
          {"\r\n    "}
          <div className="about-page-hero-content">
            {"\r\n      "}
            <div className="about-page-hero-eyebrow">{"Built for South East Nigeria's founders"}</div>
            {"\r\n      "}
            <h1>{"The talent is here. The infrastructure wasn't."}</h1>
            {"\r\n      "}
            <p>{"South East Nigeria produces exceptional engineers, designers and builders. GIIT brings that talent together with workspace, people, funding connections and a market to grow from."}</p>
            {"\r\n      "}
            <div className="about-page-hero-actions">
              {"\r\n        "}
              <Link className="btn" href="/build">{"Build with GIIT"}</Link>
              {"\r\n        "}
              <Link className="btn ghost" href="/spaces">{"Explore our hubs"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div className="stats-row">
          {"\r\n    "}
          <div className="stat-box">
            <strong>{"5"}</strong>
            <span>{"Hub cities"}</span>
          </div>
          {"\r\n    "}
          <div className="stat-box">
            <strong>{"2026"}</strong>
            <span>{"Year founded"}</span>
          </div>
          {"\r\n    "}
          <div className="stat-box">
            <strong>{"4"}</strong>
            <span>{"Core services"}</span>
          </div>
          {"\r\n    "}
          <div className="stat-box">
            <strong>{"1"}</strong>
            <span>{"Mission"}</span>
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"The challenge we set out to solve"}</h2>
          {"\r\n    "}
          <p style={{ color: "var(--mute)", fontSize: "16px", lineHeight: "1.8", maxWidth: "68ch" }}>{"is one of the most commercially active and intellectually vibrant regions in Africa. Its people are known for enterprise, craftsmanship and ambition. And yet, for years, the region's technology talent has had no real home — no place to get a desk, find a co-founder, access funding or sell what they build without leaving the South East entirely."}</p>
          {"\r\n    "}
          <p style={{ color: "var(--mute)", fontSize: "16px", lineHeight: "1.8", maxWidth: "68ch", marginTop: "16px" }}>{"The result has been a quiet, continuous drain — skilled people moving to Lagos, Abuja or abroad, not because they wanted to leave, but because there was no enabling environment to stay. GIIT was built to change that permanently."}</p>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"Mission & Vision"}</h2>
          {"\r\n    "}
          <div className="mv-grid">
            {"\r\n      "}
            <div className="mv-card mission">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z"></path>
              </svg>
              {"\r\n        "}
              <span className="mv-label">{"Mission"}</span>
              {"\r\n        "}
              <h3>{"Build the enabling environment South East Nigeria's founders deserve"}</h3>
              {"\r\n        "}
              <p>{"To create a permanent, physical and digital platform where the most talented builders in have everything they need to start, grow and compete globally — without leaving home."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="mv-card vision">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 8v4l3 3"></path>
              </svg>
              {"\r\n        "}
              <span className="mv-label">{"Vision"}</span>
              {"\r\n        "}
              <h3>{"as a recognised name in global technology"}</h3>
              {"\r\n        "}
              <p>{"A future where technology companies founded in Enugu, Awka, Nnewi, Asaba and Port Harcourt compete on the world stage — and where GIIT is the institution that made it possible."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"What GIIT provides"}</h2>
          {"\r\n    "}
          <div className="pillars">
            {"\r\n      "}
            <div className="pillar">
              {"\r\n        "}
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <h3>{"A place to work"}</h3>
                {"\r\n          "}
                <p>{"Physical hubs in five cities — hot desks, dedicated offices and event spaces — so founders have somewhere real to show up every day."}</p>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="pillar">
              {"\r\n        "}
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <h3>{"People to build with"}</h3>
                {"\r\n          "}
                <p>{"Co-founder matching, a talent queue and a community of builders — so no founder has to figure it out alone or search for skills outside the region."}</p>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="pillar">
              {"\r\n        "}
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z"></path>
                </svg>
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <h3>{"Capital to grow"}</h3>
                {"\r\n          "}
                <p>{"Quarterly demo days, investor introductions and funding support — so promising ideas can get the resources they need to become real companies."}</p>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="pillar">
              {"\r\n        "}
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 12V3h9l9 9-9 9z"></path>
                  <circle cx="8" cy="8" r="1.5"></circle>
                </svg>
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <h3>{"A market to sell into"}</h3>
                {"\r\n          "}
                <p>{"An in-platform marketplace where founders list and sell what they build — software, tools, templates, hardware — to buyers already on the platform."}</p>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"The founder"}</h2>
          {"\r\n    "}
          <div className="founder-wrap">
            {"\r\n      "}
            <div className="founder-av">{"GI"}</div>
            {"\r\n      "}
            <div>
              {"\r\n        "}
              <div className="founder-title-row">
                {"\r\n          "}
                <h3>{"Raymond Arinze Jnr. (Raymond Ruach)"}</h3>
                {"\r\n          "}
                <span>{"Founder & Software Developer, Go Invent It (GIIT) Lab"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <p className="founder-bio">{"GIIT was founded by a software developer from who spent years building products and watching exceptional talent in the region go without the infrastructure needed to turn ideas into companies. The founding of GIIT is an act of conviction — that can produce leading global technology companies, but only if the right environment exists first."}</p>
              {"\r\n        "}
              <div className="creds">
                {"\r\n          "}
                <div className="cred">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Founder, Go Invent It (GIIT) Lab — 2026"}
                </div>
                {"\r\n          "}
                <div className="cred">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Former Chairman, Cedeed Innovations Ltd (2024–2026)"}
                </div>
                {"\r\n          "}
                <div className="cred">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Founder, Ball Hard Foundation — empowering people to lead their biggest life"}
                </div>
                {"\r\n          "}
                <div className="cred">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Software developer, South East Nigeria"}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="quote-wrap">
            {"\r\n      "}
            <p className="quote-text">{"\"can produce leading global competitors and cutting-edge technology. All we need is the right environment. That is what GIIT is — not a building, not a website, but a belief made real.\""}</p>
            {"\r\n      "}
            <p className="quote-attr">{"— Raymond Arinze Jnr., Founder, Go Invent It (GIIT) Lab"}</p>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div className="about-cta">
          {"\r\n    "}
          <div>
            {"\r\n      "}
            <h3>{"There is a place for you here"}</h3>
            {"\r\n      "}
            <p>{"Whether you are a founder, an engineer, an investor or someone who believes in South East Nigeria's potential — GIIT is built for you."}</p>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <div className="row">
            {"\r\n      "}
            <Link className="btn" href="/build">{"Join GIIT"}</Link>
            {"\r\n      "}
            <Link className="btn ghost" href="/contact">{"Get in touch"}</Link>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="about.html" scripts={[]} />
    </>
  );
}
