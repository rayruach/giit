import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("match");
}

export default function MatchPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.match-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;counter-reset:mstep}\r\n.match-step{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:32px;position:relative;box-shadow:var(--shadow);text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}\r\n.match-step-num{width:44px;height:44px;border-radius:50%;background:#eef2ff;display:grid;place-items:center;font-weight:800;font-size:18px;color:#094886}\r\n.match-step h3{font-size:18px;font-weight:800}\r\n.match-step p{color:var(--mute);font-size:14px;line-height:1.6}\r\n.match-qualities{display:grid;grid-template-columns:1fr 1fr;gap:20px}\r\n.quality{display:flex;gap:14px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;box-shadow:var(--shadow)}\r\n.quality svg{width:28px;height:28px;stroke:#094886;flex-shrink:0;margin-top:2px}\r\n.quality h3{font-size:15px;font-weight:800;margin-bottom:4px}\r\n.quality p{color:var(--mute);font-size:14px;line-height:1.5}\r\n.profile-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px}\r\n.profile-card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px;display:flex;flex-direction:column;gap:14px;transition:transform .3s,box-shadow .3s;box-shadow:var(--shadow)}\r\n.profile-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-hover)}\r\n.profile-top{display:flex;gap:16px;align-items:center}\r\n.avatar-placeholder{width:60px;height:60px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-weight:800;font-size:22px;color:#fff}\r\n.profile-name{font-weight:800;font-size:17px}\r\n.profile-role{color:var(--mute);font-size:14px;margin-top:2px}\r\n.profile-bio{color:var(--mute);font-size:14px;line-height:1.6}\r\n.skill-tags{display:flex;flex-wrap:wrap;gap:7px}\r\n.skill-tag{background:var(--bg);border:1px solid var(--line);border-radius:99px;padding:4px 12px;font-size:12px;font-weight:600}\r\n.cofounder-badge{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:4px 10px;border-radius:99px;background:#eef2ff;color:#094886}\r\n.cofounder-badge svg{width:12px;height:12px;stroke:#094886}\r\n.apply-layout{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}\r\n.apply-side h2{margin-bottom:14px}\r\n.apply-side p{color:var(--mute);font-size:15px;line-height:1.7}\r\n@media(max-width:820px){.match-steps,.match-qualities,.apply-layout{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Find the person who makes your idea unstoppable"}</h1>
          {"\r\n    "}
          <p>{"Tell us what you're building and what skills you need. We'll find you someone whose strengths fill your gaps."}</p>
          {"\r\n    "}
          <div className="row" style={{ marginTop: "28px" }}>
            {"\r\n      "}
            <a className="btn" href="#apply">{"Apply for matching"}</a>
            {"\r\n      "}
            <a className="btn ghost" href="#browse">{"Browse profiles"}</a>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"How matching works"}</h2>
          {"\r\n    "}
          <div className="match-steps">
            {"\r\n      "}
            <div className="match-step">
              {"\r\n        "}
              <div className="match-step-num">{"1"}</div>
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M14 4l6 6-3 1-4-4zM13 9l-9 9 2 2 9-9"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Tell us about your idea"}</h3>
              {"\r\n        "}
              <p>{"Fill in a short form about what you're building, where you are, and what kind of co-founder you're looking for."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="match-step">
              {"\r\n        "}
              <div className="match-step-num">{"2"}</div>
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-4-4"></path>
              </svg>
              {"\r\n        "}
              <h3>{"We find compatible profiles"}</h3>
              {"\r\n        "}
              <p>{"Our team reviews your application and shortlists people whose skills, stage and working style complement yours."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="match-step">
              {"\r\n        "}
              <div className="match-step-num">{"3"}</div>
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="8" r="4"></circle>
                <path d="M2 21c0-4 3-6 7-6s7 2 7 6"></path>
                <path d="M19 8v6M22 11h-6"></path>
              </svg>
              {"\r\n        "}
              <h3>{"We make the introduction"}</h3>
              {"\r\n        "}
              <p>{"We introduce you by email and let you take it from there. You meet, talk, and decide together if it's the right fit."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"What makes a good match"}</h2>
          {"\r\n    "}
          <div className="match-qualities">
            {"\r\n      "}
            <div className="quality">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M14 4l6 6-3 1-4-4zM13 9l-9 9 2 2 9-9"></path>
              </svg>
              {"\r\n        "}
              <div>
                <h3>{"Complementary skills"}</h3>
                <p>{"The best co-founder pairs have different strengths — a builder and a seller, a technician and a visionary. You want someone who is great at the things you're not."}</p>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="quality">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
              {"\r\n        "}
              <div>
                <h3>{"Shared commitment"}</h3>
                <p>{"Both of you need to be in at the same level. Mismatched effort is one of the most common reasons co-founder relationships break down."}</p>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="quality">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {"\r\n        "}
              <div>
                <h3>{"Aligned values"}</h3>
                <p>{"What do you both care about — growing fast, staying bootstrapped, making an impact? Founders who share values make decisions faster and fight less."}</p>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="quality">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 8v4l3 3"></path>
              </svg>
              {"\r\n        "}
              <div>
                <h3>{"Compatible working style"}</h3>
                <p>{"Remote or in-person? Morning or evening? Fast and messy or slow and careful? None of these is right or wrong — they just need to match."}</p>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        <section className="section" id="browse">
          {"\r\n    "}
          <h2>{"Looking for a co-founder"}</h2>
          {"\r\n    "}
          <p style={{ color: "var(--mute)", marginBottom: "28px", maxWidth: "52ch" }}>{"These Go Invent It members are actively looking for someone to build with."}</p>
          {"\r\n    "}
          <div className="profile-grid">
            {"\r\n\r\n      "}
            <div className="profile-card">
              {"\r\n        "}
              <div className="profile-top">
                {"\r\n          "}
                <div className="avatar-placeholder">{"AK"}</div>
                {"\r\n          "}
                <div>
                  <div className="profile-name">{"Amara Kone"}</div>
                  <div className="profile-role">{"Full-Stack Engineer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="cofounder-badge">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
                {"Looking for co-founder"}
              </span>
              {"\r\n        "}
              <p className="profile-bio">{"I'm building a fintech product for small businesses in West Africa and need a business-focused co-founder who can handle sales, partnerships and operations while I build the product."}</p>
              {"\r\n        "}
              <div className="skill-tags">
                <span className="skill-tag">{"React"}</span>
                <span className="skill-tag">{"Node.js"}</span>
                <span className="skill-tag">{"Fintech"}</span>
              </div>
              {"\r\n        "}
              <Link className="btn ghost" href="/contact">{"Connect"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="profile-card">
              {"\r\n        "}
              <div className="profile-top">
                {"\r\n          "}
                <div className="avatar-placeholder">{"TM"}</div>
                {"\r\n          "}
                <div>
                  <div className="profile-name">{"Tolu Mensah"}</div>
                  <div className="profile-role">{"Product Designer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="cofounder-badge">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
                {"Looking for co-founder"}
              </span>
              {"\r\n        "}
              <p className="profile-bio">{"I have a validated idea for a healthcare tool for community clinics. I need a technical co-founder — ideally a backend engineer who can build a robust, low-bandwidth product."}</p>
              {"\r\n        "}
              <div className="skill-tags">
                <span className="skill-tag">{"Figma"}</span>
                <span className="skill-tag">{"User Research"}</span>
                <span className="skill-tag">{"Healthtech"}</span>
              </div>
              {"\r\n        "}
              <Link className="btn ghost" href="/contact">{"Connect"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="profile-card">
              {"\r\n        "}
              <div className="profile-top">
                {"\r\n          "}
                <div className="avatar-placeholder">{"JO"}</div>
                {"\r\n          "}
                <div>
                  <div className="profile-name">{"James Osei"}</div>
                  <div className="profile-role">{"Growth Marketer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="cofounder-badge">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
                {"Looking for co-founder"}
              </span>
              {"\r\n        "}
              <p className="profile-bio">{"I've got the go-to-market playbook and early traction for an edtech platform. I'm looking for a product and engineering co-founder who can build while I grow."}</p>
              {"\r\n        "}
              <div className="skill-tags">
                <span className="skill-tag">{"Growth"}</span>
                <span className="skill-tag">{"SEO"}</span>
                <span className="skill-tag">{"Edtech"}</span>
              </div>
              {"\r\n        "}
              <Link className="btn ghost" href="/contact">{"Connect"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="profile-card">
              {"\r\n        "}
              <div className="profile-top">
                {"\r\n          "}
                <div className="avatar-placeholder">{"NP"}</div>
                {"\r\n          "}
                <div>
                  <div className="profile-name">{"Nadia Patel"}</div>
                  <div className="profile-role">{"Data Scientist"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="cofounder-badge">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
                {"Looking for co-founder"}
              </span>
              {"\r\n        "}
              <p className="profile-bio">{"Building a data analytics tool for African e-commerce businesses. Looking for a co-founder with a business or operations background who can help sign early clients."}</p>
              {"\r\n        "}
              <div className="skill-tags">
                <span className="skill-tag">{"Python"}</span>
                <span className="skill-tag">{"ML"}</span>
                <span className="skill-tag">{"Data"}</span>
              </div>
              {"\r\n        "}
              <Link className="btn ghost" href="/contact">{"Connect"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        <section className="section" id="apply">
          {"\r\n    "}
          <div className="apply-layout">
            {"\r\n      "}
            <div className="apply-side">
              {"\r\n        "}
              <h2>{"Apply for matching"}</h2>
              {"\r\n        "}
              <p>{"Tell us what you're building and what you need. We'll review your application and come back to you within five business days."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <form className="demo">
              {"\r\n        "}
              <label>
                {"Your name"}
                <input required={true} autoComplete="name" />
              </label>
              {"\r\n        "}
              <label>
                {"Email"}
                <input type="email" required={true} autoComplete="email" />
              </label>
              {"\r\n        "}
              <label>
                {"Your main skill or role"}
                <input required={true} placeholder="e.g. Full-stack engineer, marketer, designer" />
              </label>
              {"\r\n        "}
              <label>
                {"What skills do you need in a co-founder?"}
                <textarea rows={2} required={true} placeholder="e.g. Business development, sales, operations"></textarea>
              </label>
              {"\r\n        "}
              <label>
                {"Describe your idea in one sentence"}
                <textarea rows={2} required={true} placeholder="e.g. A platform that helps small farmers in Nigeria sell directly to buyers."></textarea>
              </label>
              {"\r\n        "}
              <label>
                {"Stage\r\n          "}
                <select>
                  {"\r\n            "}
                  <option>{"Idea"}</option>
                  {"\r\n            "}
                  <option>{"MVP"}</option>
                  {"\r\n            "}
                  <option>{"Early revenue"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <button className="btn">{"Apply for matching"}</button>
              {"\r\n        "}
              <p role="status"></p>
              {"\r\n      "}
            </form>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="match.html" scripts={[]} />
    </>
  );
}
