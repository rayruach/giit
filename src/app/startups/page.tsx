import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("startups");
}

export default function StartupsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.startup-filters{display:flex;gap:8px;flex-wrap:wrap;margin:28px 0 32px}\r\n.startup-filter{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:8px 15px;font:700 13px Sora,system-ui,sans-serif;cursor:pointer}\r\n.startup-filter:hover,.startup-filter.active{border-color:#094886;background:#094886;color:#fff}\r\n.startup-directory{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\r\n.startup-directory-card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:24px;display:flex;flex-direction:column;min-height:260px}\r\n.startup-directory-card[hidden]{display:none}\r\n.startup-directory-meta{display:flex;justify-content:space-between;gap:10px;margin-bottom:10px;color:var(--mute);font-size:12px;font-weight:700}\r\n.startup-directory-card h2{font-size:20px;line-height:1.2;margin-bottom:8px}\r\n.startup-directory-card p{color:var(--mute);font-size:14px;line-height:1.7;margin-bottom:22px}\r\n.startup-directory-card>a{margin-top:auto;color:#094886;font-size:13px;font-weight:800;border-top:1px solid var(--line);padding-top:14px;display:flex;justify-content:space-between}\r\n@media(max-width:820px){.startup-directory{grid-template-columns:1fr 1fr}}\r\n@media(max-width:500px){.startup-directory{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Companies built in the iResidency ecosystem"}</h1>
          {"\r\n    "}
          <p>{"Explore startups founded, built or supported through iResidency across education, commerce, safety, community, rewards and artificial intelligence."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <section className="section">
          {"\r\n    "}
          <div className="startup-filters" aria-label="Filter startups by category">
            {"\r\n      "}
            <button className="startup-filter active" data-category="All" type="button">{"All"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="EdTech" type="button">{"EdTech"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="Legal and Commerce" type="button">{"Legal and Commerce"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="Emergency Response" type="button">{"Emergency Response"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="Community" type="button">{"Community"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="Rewards" type="button">{"Rewards"}</button>
            {"\r\n      "}
            <button className="startup-filter" data-category="Artificial Intelligence" type="button">{"Artificial Intelligence"}</button>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="startup-directory">
            {"\r\n      "}
            <article className="startup-directory-card" data-category="EdTech">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"EdTech"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"RadSmart"}</h2>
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
            <article className="startup-directory-card" data-category="Legal and Commerce">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"Legal and Commerce"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"Upfront"}</h2>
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
            <article className="startup-directory-card" data-category="Emergency Response">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"Emergency Response"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"SEER"}</h2>
              {"\r\n        "}
              <p>{"Citizen alerts and rapid responder dispatch for critical incidents."}</p>
              {"\r\n        "}
              <a href="https://seer.ng/" target="_blank" rel="noopener noreferrer">
                {"Visit platform "}
                <span aria-hidden="true">{"→"}</span>
              </a>
              {"\r\n      "}
            </article>
            {"\r\n      "}
            <article className="startup-directory-card" data-category="Community">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"Community"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"Givers"}</h2>
              {"\r\n        "}
              <p>{"A peer-to-peer gifting platform connecting neighbors with surplus items to those who need them."}</p>
              {"\r\n        "}
              <a href="https://givers.ng/" target="_blank" rel="noopener noreferrer">
                {"Visit platform "}
                <span aria-hidden="true">{"→"}</span>
              </a>
              {"\r\n      "}
            </article>
            {"\r\n      "}
            <article className="startup-directory-card" data-category="Rewards">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"Rewards"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"ChopTask"}</h2>
              {"\r\n        "}
              <p>{"Earn meals by completing quick surveys, sharing posts, and other simple tasks."}</p>
              {"\r\n        "}
              <a href="https://choptask.ng/" target="_blank" rel="noopener noreferrer">
                {"Visit platform "}
                <span aria-hidden="true">{"→"}</span>
              </a>
              {"\r\n      "}
            </article>
            {"\r\n      "}
            <article className="startup-directory-card" data-category="Artificial Intelligence">
              {"\r\n        "}
              <div className="startup-directory-meta">
                <span>{"Artificial Intelligence"}</span>
                <span>{"Live"}</span>
              </div>
              {"\r\n        "}
              <h2>{"CedAI"}</h2>
              {"\r\n        "}
              <p>{"An AI platform for entrepreneurs, grounded in Nigerian stories and business realities."}</p>
              {"\r\n        "}
              <a href="https://ai.cedeed.com/" target="_blank" rel="noopener noreferrer">
                {"Visit platform "}
                <span aria-hidden="true">{"→"}</span>
              </a>
              {"\r\n      "}
            </article>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="startups.html" scripts={["\r\n  document.querySelectorAll('.startup-filter').forEach(button => {\r\n    button.addEventListener('click', () => {\r\n      document.querySelectorAll('.startup-filter').forEach(item => item.classList.remove('active'));\r\n      button.classList.add('active');\r\n      const category = button.dataset.category;\r\n      document.querySelectorAll('.startup-directory-card').forEach(card => {\r\n        card.hidden = category !== 'All' && card.dataset.category !== category;\r\n      });\r\n    });\r\n  });\r\n"]} />
    </>
  );
}
