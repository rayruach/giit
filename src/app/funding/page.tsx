import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("funding");
}

export default function FundingPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.funding-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;counter-reset:step}\r\n.funding-step{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:32px;position:relative;box-shadow:var(--shadow)}\r\n.funding-step::before{counter-increment:step;content:counter(step);position:absolute;top:24px;right:24px;font-size:48px;font-weight:800;color:var(--line);line-height:1}\r\n.funding-step svg{width:40px;height:40px;stroke:#094886;margin-bottom:16px}\r\n.funding-step h3{font-size:20px;font-weight:800;margin-bottom:8px}\r\n.funding-step p{color:var(--mute);font-size:15px;line-height:1.6}\r\n.investor-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}\r\n.investor-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:28px;box-shadow:var(--shadow);transition:transform .3s,box-shadow .3s}\r\n.investor-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}\r\n.investor-card svg{width:36px;height:36px;stroke:#094886;margin-bottom:14px}\r\n.investor-card h3{font-size:17px;font-weight:800;margin-bottom:8px}\r\n.investor-card p{color:var(--mute);font-size:14px;line-height:1.6}\r\n.apply-layout{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}\r\n.apply-side h2{margin-bottom:16px}\r\n.apply-side p{color:var(--mute);font-size:15px;line-height:1.7;margin-bottom:24px}\r\n.stat-row{display:grid;gap:16px;margin-top:32px}\r\n.stat{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px 24px}\r\n.stat strong{display:block;font-size:28px;font-weight:800;color:#094886}\r\n.stat span{font-size:14px;color:var(--mute)}\r\n@media(max-width:820px){.funding-steps,.apply-layout{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Get the capital to go from idea to company"}</h1>
          {"\r\n    "}
          <p>{"Go Invent connects early-stage founders with investors, runs quarterly demo days, and helps you build a pitch that actually works."}</p>
          {"\r\n    "}
          <div className="row" style={{ marginTop: "28px" }}>
            {"\r\n      "}
            <a className="btn" href="#apply">{"Apply now"}</a>
            {"\r\n      "}
            <a className="btn ghost" href="#how">{"How it works"}</a>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <section className="section" id="how">
          {"\r\n    "}
          <h2>{"How funding works"}</h2>
          {"\r\n    "}
          <div className="funding-steps">
            {"\r\n      "}
            <div className="funding-step">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M14 4l6 6-3 1-4-4zM13 9l-9 9 2 2 9-9"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Build your pitch"}</h3>
              {"\r\n        "}
              <p>{"We work with you to sharpen your idea into a clear, honest pitch. No jargon, no fluff — just what your business does, who it helps, and why now."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="funding-step">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                <path d="M16 2v4M8 2v4M3 10h18"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Apply for demo day"}</h3>
              {"\r\n        "}
              <p>{"Apply to present in front of our investor panel. Demo days run every quarter. Five startups are selected each round. Applications are free and open to all Go Invent It members."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="funding-step">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="8" r="4"></circle>
                <path d="M2 21c0-4 3-6 7-6s7 2 7 6"></path>
                <path d="M19 8v6M22 11h-6"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Get connected"}</h3>
              {"\r\n        "}
              <p>{"We make warm introductions to investors who match your stage and sector. You take it from there — we stay available to help you navigate the conversation."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n  "}
        <section className="section">
          {"\r\n    "}
          <h2>{"What investors look for"}</h2>
          {"\r\n    "}
          <div className="investor-cards">
            {"\r\n      "}
            <div className="investor-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 8v4l3 3"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Problem clarity"}</h3>
              {"\r\n        "}
              <p>{"Can you explain the problem in one sentence? Investors fund founders who understand the pain they're solving better than anyone else."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="investor-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="8" r="4"></circle>
                <circle cx="17" cy="8" r="4"></circle>
                <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Team strength"}</h3>
              {"\r\n        "}
              <p>{"Who is building this? Investors back people as much as ideas. A strong, complementary team is often the deciding factor at early stage."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="investor-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              {"\r\n        "}
              <h3>{"Early traction"}</h3>
              {"\r\n        "}
              <p>{"Users, revenue, waitlists, letters of intent — any sign that people want what you're building matters. It doesn't have to be big, it just has to be real."}</p>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="investor-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Market size"}</h3>
              {"\r\n        "}
              <p>{"Is the problem big enough? Investors want to see that if everything goes right, the outcome is worth the risk. Know your market and be honest about it."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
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
              <h2>{"Apply for funding"}</h2>
              {"\r\n        "}
              <p>{"Fill in the form and we'll review your application within five business days. If you're a fit for the next demo day, we'll be in touch to prepare you."}</p>
              {"\r\n        "}
              <div className="stat-row">
                {"\r\n          "}
                <div className="stat">
                  <strong>{"4×"}</strong>
                  <span>{"Demo days per year"}</span>
                </div>
                {"\r\n          "}
                <div className="stat">
                  <strong>{"5"}</strong>
                  <span>{"Startups selected per round"}</span>
                </div>
                {"\r\n          "}
                <div className="stat">
                  <strong>{"Free"}</strong>
                  <span>{"To apply — always"}</span>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <form className="demo">
              {"\r\n        "}
              <label>
                {"Startup name"}
                <input required={true} placeholder="e.g. FinPulse" />
              </label>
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
                {"Stage\r\n          "}
                <select required={true}>
                  {"\r\n            "}
                  <option value="">{"Select stage"}</option>
                  {"\r\n            "}
                  <option>{"Idea"}</option>
                  {"\r\n            "}
                  <option>{"MVP"}</option>
                  {"\r\n            "}
                  <option>{"Early revenue"}</option>
                  {"\r\n            "}
                  <option>{"Growth"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <label>
                {"Sector\r\n          "}
                <select>
                  {"\r\n            "}
                  <option>{"Fintech"}</option>
                  {"\r\n            "}
                  <option>{"Healthtech"}</option>
                  {"\r\n            "}
                  <option>{"Edtech"}</option>
                  {"\r\n            "}
                  <option>{"Logistics"}</option>
                  {"\r\n            "}
                  <option>{"Agriculture"}</option>
                  {"\r\n            "}
                  <option>{"Other"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <label>
                {"Funding amount sought\r\n          "}
                <select>
                  {"\r\n            "}
                  <option>{"Under $10k"}</option>
                  {"\r\n            "}
                  <option>{"$10k – $50k"}</option>
                  {"\r\n            "}
                  <option>{"$50k – $200k"}</option>
                  {"\r\n            "}
                  <option>{"$200k+"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <label>
                {"Your one-line pitch"}
                <textarea rows={2} required={true} placeholder="e.g. We help small businesses in Nigeria send invoices and get paid faster."></textarea>
              </label>
              {"\r\n        "}
              <button className="btn">{"Submit application"}</button>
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
      <PageScripts fileName="funding.html" scripts={[]} />
    </>
  );
}
