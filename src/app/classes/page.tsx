import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("classes");
}

export default function ClassesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:32px}\r\n.filter-btn{border:1px solid var(--line);background:var(--card);color:var(--mute);border-radius:99px;padding:8px 18px;font:600 13px Sora,system-ui,sans-serif;cursor:pointer;transition:all .2s}\r\n.filter-btn:hover,.filter-btn.active{background:#094886;color:#fff;border-color:#094886}\r\n.course-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}\r\n.course-card{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;transition:transform .3s,box-shadow .3s;box-shadow:var(--shadow)}\r\n.course-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-hover)}\r\n.course-banner{height:140px;display:flex;align-items:center;justify-content:center}\r\n      .course-banner svg{width:52px;height:52px;stroke:#fff;stroke-width:1.5}\r\n.course-body{padding:24px;display:flex;flex-direction:column;gap:10px;flex:1}\r\n.course-meta{display:flex;gap:8px;flex-wrap:wrap}\r\n.badge{font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;background:var(--bg);border:1px solid var(--line);color:var(--mute)}\r\n.badge.online{background:#e8faf0;color:#1a9e5c;border-color:#1a9e5c33}\r\n.badge.inperson{background:#fff4e5;color:#c97a00;border-color:#c97a0033}\r\n.course-title{font-size:18px;font-weight:800;line-height:1.3}\r\n.course-instructor{font-size:13px;color:var(--mute)}\r\n.course-desc{color:var(--mute);font-size:14px;line-height:1.6;flex:1}\r\n.course-body .btn{width:fit-content;margin-top:8px}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Learn the skills that actually matter when building"}</h1>
          {"\r\n    "}
          <p>{"Short, practical courses taught by founders and operators. No fluff, no theory — just what works."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="filters">
          {"\r\n    "}
          <button className="filter-btn active" data-filter="all">{"All"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="product">{"Product"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="tech">{"Tech"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="business">{"Business"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="design">{"Design"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="fundraising">{"Fundraising"}</button>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="course-grid">
          {"\r\n\r\n    "}
          <div className="course-card" data-category="product">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"4 weeks"}</span>
                {"\r\n          "}
                <span className="badge online">{"Online"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"How to Build a Product People Actually Want"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Sarah Eze · Product Lead"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Discover what your users actually need before you build anything. This course covers user interviews, rapid prototyping and how to decide what to cut."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="course-card" data-category="fundraising">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"2 weeks"}</span>
                {"\r\n          "}
                <span className="badge inperson">{"In-person"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"Pitching to Investors: What Works and What Doesn't"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Emeka Obi · Venture Partner"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Learn how investors think and what they're really listening for. Build your pitch live, get feedback in the room and leave with a deck you can use."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="course-card" data-category="tech">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"1 weekend"}</span>
                {"\r\n          "}
                <span className="badge online">{"Online"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"No-Code MVPs: Ship in a Weekend"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Tolu Adeyemi · Founder"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Go from idea to working product in 48 hours using no-code tools. No programming experience needed — just a problem worth solving."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="course-card" data-category="business">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"3 weeks"}</span>
                {"\r\n          "}
                <span className="badge online">{"Online"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"Financial Basics for Non-Finance Founders"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Ngozi Ike · CFO"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Understand your numbers without needing an accounting degree. Cash flow, burn rate, unit economics and when to raise — explained plainly."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="course-card" data-category="design">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"2 weeks"}</span>
                {"\r\n          "}
                <span className="badge online">{"Online"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"Brand Design for Startups"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Kofi Asante · Design Director"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Build a brand that earns trust before anyone tries your product. Covers logo, colour, type, tone of voice and how to stay consistent on a small budget."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="course-card" data-category="business">
            {"\r\n      "}
            <div className="course-body">
              {"\r\n        "}
              <div className="course-meta">
                {"\r\n          "}
                <span className="badge">{"3 weeks"}</span>
                {"\r\n          "}
                <span className="badge online">{"Online"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="course-title">{"Growth from Zero: Your First 100 Customers"}</div>
              {"\r\n        "}
              <div className="course-instructor">{"Ife Okafor · Growth Lead"}</div>
              {"\r\n        "}
              <p className="course-desc">{"Most startups fail not because the product is bad but because nobody finds it. This course covers the channels, tactics and mindset that get you to 100 real customers."}</p>
              {"\r\n        "}
              <Link className="btn" href="/build">{"Enrol"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="classes.html" scripts={["\r\n  document.querySelectorAll('.filter-btn').forEach(btn => {\r\n    btn.addEventListener('click', () => {\r\n      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));\r\n      btn.classList.add('active');\r\n      const filter = btn.dataset.filter;\r\n      document.querySelectorAll('.course-card').forEach(card => {\r\n        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';\r\n      });\r\n    });\r\n  });\r\n"]} />
    </>
  );
}
