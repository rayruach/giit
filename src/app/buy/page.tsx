import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("buy");
}

export default function BuyPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:32px}\r\n.filter-btn{border:1px solid var(--line);background:var(--card);color:var(--mute);border-radius:99px;padding:8px 18px;font:600 13px Sora,system-ui,sans-serif;cursor:pointer;transition:all .2s}\r\n.filter-btn:hover,.filter-btn.active{background:#094886;color:#fff;border-color:#094886}\r\n.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}\r\n.product-card{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s,border-color .25s}\r\n.product-card:hover{transform:translateY(-5px);border-color:#094886}\r\n.product-body{padding:24px;display:flex;flex-direction:column;gap:12px;flex:1}\r\n.product-meta{display:flex;align-items:center;gap:10px}\r\n.startup-logo{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:14px;color:var(--ink);background:var(--card);border:1px solid var(--line);flex-shrink:0}\r\n.startup-name{font-size:13px;color:var(--mute)}\r\n.product-name{font-weight:800;font-size:18px}\r\n.product-desc{color:var(--mute);font-size:14px;line-height:1.6;flex:1}\r\n.product-footer{display:flex;align-items:center;justify-content:space-between;margin-top:8px}\r\n.product-price{font-weight:800;font-size:20px;color:#094886}\r\n.product-price.free{color:#094886}\r\n.cat-badge{font-size:11px;font-weight:600;padding:3px 10px;border-radius:99px;background:var(--bg);border:1px solid var(--line);color:var(--mute)}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Marketplace"}</h1>
          {"\r\n    "}
          <p>{"Software, tools and hardware built by Go Invent It startups — ready to buy and use today."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="filters">
          {"\r\n    "}
          <button className="filter-btn active" data-filter="all">{"All"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="software">{"Software"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="template">{"Templates"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="tool">{"Tools"}</button>
          {"\r\n    "}
          <button className="filter-btn" data-filter="hardware">{"Hardware"}</button>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="product-grid" id="product-grid">
          {"\r\n\r\n    "}
          <div className="product-card" data-category="software">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"FP"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"FinPulse"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2024"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"InvoiceKit Pro"}</div>
              {"\r\n        "}
              <p className="product-desc">{"Send professional invoices, track payments and manage clients. Integrates with Stripe and M-Pesa. No code needed."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price">{"$29 / mo"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Software"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="product-card" data-category="template">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"LS"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"LaunchStack"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2025"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"Startup Landing Kit"}</div>
              {"\r\n        "}
              <p className="product-desc">{"12 Figma + HTML templates designed for SaaS and app launch pages. Responsive, dark mode ready, and easy to customise."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price">{"$49"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Template"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="product-card" data-category="tool">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"AX"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"Axiom Tools"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2025"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"SEO Audit Tool"}</div>
              {"\r\n        "}
              <p className="product-desc">{"Paste any URL and get a full SEO report in under 30 seconds — broken links, missing meta tags, page speed score and keyword gaps."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price free">{"Free"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Tool"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="product-card" data-category="software">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"DV"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"DataVault"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2024"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"Analytics Dashboard"}</div>
              {"\r\n        "}
              <p className="product-desc">{"Plug-and-play analytics for early-stage apps. See active users, funnels and retention without writing a single line of tracking code."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price">{"$19 / mo"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Software"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="product-card" data-category="hardware">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"VT"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"VoltaTech"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2025"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"Solar Desk Charger"}</div>
              {"\r\n        "}
              <p className="product-desc">{"A compact solar-powered USB-C charger built for African power grids. Works off-grid and charges a laptop in under 2 hours."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price">{"$89"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Hardware"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="product-card" data-category="template">
            {"\r\n      "}
            <div className="product-body">
              {"\r\n        "}
              <div className="product-meta">
                {"\r\n          "}
                <div className="startup-logo">{"NB"}</div>
                {"\r\n          "}
                <div>
                  {"\r\n            "}
                  <div style={{ fontWeight: "700", fontSize: "14px" }}>{"NoteBase"}</div>
                  {"\r\n            "}
                  <div className="startup-name">{"Go Invent startup · 2025"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="product-name">{"Investor Update Template"}</div>
              {"\r\n        "}
              <p className="product-desc">{"A Notion template for writing clear monthly investor updates. Includes sections for metrics, wins, blockers and asks."}</p>
              {"\r\n        "}
              <div className="product-footer">
                {"\r\n          "}
                <span className="product-price free">{"Free"}</span>
                {"\r\n          "}
                <span className="cat-badge">{"Template"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <Link className="btn" href="/contact">{"Get in touch"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <section className="section" style={{ marginTop: "60px" }}>
          {"\r\n    "}
          <h2>{"Built something? Sell it here."}</h2>
          {"\r\n    "}
          <p style={{ color: "var(--mute)", marginBottom: "20px", maxWidth: "48ch" }}>{"Go Invent It founders can list their products in this marketplace for free."}</p>
          {"\r\n    "}
          <Link className="btn" href="/sell">{"List your product"}</Link>
          {"\r\n  "}
        </section>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="buy.html" scripts={["\r\n  document.querySelectorAll('.filter-btn').forEach(btn => {\r\n    btn.addEventListener('click', () => {\r\n      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));\r\n      btn.classList.add('active');\r\n      const filter = btn.dataset.filter;\r\n      document.querySelectorAll('.product-card').forEach(card => {\r\n        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';\r\n      });\r\n    });\r\n  });\r\n"]} />
    </>
  );
}
