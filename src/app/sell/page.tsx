import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("sell");
}

export default function SellPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.listing-layout{display:grid;grid-template-columns:1fr 380px;gap:48px;align-items:start;margin-top:10px}\r\n.listing-form{display:grid;gap:20px}\r\n.listing-form h2{margin-bottom:0}\r\n.field{display:grid;gap:6px}\r\n.field label{font-size:14px;font-weight:600}\r\n.field input,.field select,.field textarea{margin-top:0}\r\n.field-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}\r\n.upload-box{border:2px dashed var(--line);border-radius:16px;padding:32px;text-align:center;cursor:pointer;transition:border-color .2s;position:relative}\r\n.upload-box:hover{border-color:#094886}\r\n.upload-box input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer}\r\n.upload-box svg{width:36px;height:36px;stroke:var(--mute);margin:0 auto 10px}\r\n.upload-box p{color:var(--mute);font-size:14px}\r\n.upload-box strong{display:block;margin-bottom:6px}\r\n.spec-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}\r\n.sidebar-card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px;position:sticky;top:90px}\r\n.sidebar-card h3{font-size:20px;margin-bottom:16px}\r\n.sidebar-card ul{list-style:none;display:grid;gap:12px}\r\n.sidebar-card li{display:flex;gap:10px;align-items:flex-start;font-size:14px;color:var(--mute)}\r\n.sidebar-card li::before{content:\"\";color:#1a9e5c;font-weight:800;flex-shrink:0}\r\n.char-count{font-size:12px;color:var(--mute);text-align:right}\r\n.section-label{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:-8px}\r\n@media(max-width:820px){.listing-layout{grid-template-columns:1fr}.field-row,.spec-row{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"List your product"}</h1>
          {"\r\n    "}
          <p>{"Add your software, tool or hardware to the iResidency marketplace. Listing is free for hub founders."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="listing-layout">
          {"\r\n    "}
          <form className="listing-form demo" id="listing-form">
            {"\r\n\r\n      "}
            <p className="section-label">{"Basic info"}</p>
            {"\r\n\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label htmlFor="pname">{"Product name"}</label>
              {"\r\n        "}
              <input id="pname" required={true} placeholder="e.g. InvoiceKit Pro" />
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="field-row">
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="cat">{"Category"}</label>
                {"\r\n          "}
                <select id="cat" required={true}>
                  {"\r\n            "}
                  <option value="">{"Select a category"}</option>
                  {"\r\n            "}
                  <option>{"Software"}</option>
                  {"\r\n            "}
                  <option>{"Template"}</option>
                  {"\r\n            "}
                  <option>{"Tool"}</option>
                  {"\r\n            "}
                  <option>{"Hardware"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="stage">{"Stage"}</label>
                {"\r\n          "}
                <select id="stage">
                  {"\r\n            "}
                  <option>{"Live & selling"}</option>
                  {"\r\n            "}
                  <option>{"Beta / early access"}</option>
                  {"\r\n            "}
                  <option>{"Pre-order"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label htmlFor="tagline">
                {"Tagline "}
                <span style={{ fontWeight: "400", color: "var(--mute)" }}>{"(one sentence)"}</span>
              </label>
              {"\r\n        "}
              <input id="tagline" required={true} maxLength={100} placeholder="e.g. Send invoices and get paid faster." />
              {"\r\n        "}
              <span className="char-count" id="tagline-count">{"0 / 100"}</span>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label htmlFor="desc">{"Full description"}</label>
              {"\r\n        "}
              <textarea id="desc" rows={5} required={true} placeholder="Describe what your product does, who it's for, and what makes it different."></textarea>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <p className="section-label">{"Pricing"}</p>
            {"\r\n\r\n      "}
            <div className="field-row">
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="model">{"Pricing model"}</label>
                {"\r\n          "}
                <select id="model">
                  {"\r\n            "}
                  <option>{"One-time purchase"}</option>
                  {"\r\n            "}
                  <option>{"Monthly subscription"}</option>
                  {"\r\n            "}
                  <option>{"Annual subscription"}</option>
                  {"\r\n            "}
                  <option>{"Free"}</option>
                  {"\r\n            "}
                  <option>{"Free + paid tier"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="price">{"Price (USD)"}</label>
                {"\r\n          "}
                <input id="price" type="number" min="0" step="0.01" placeholder="0.00" />
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <p className="section-label">{"Specifications"}</p>
            {"\r\n\r\n      "}
            <div className="spec-row">
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="platform">{"Platform / compatibility"}</label>
                {"\r\n          "}
                <input id="platform" placeholder="e.g. Web, iOS, Android, Windows" />
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="version">{"Version"}</label>
                {"\r\n          "}
                <input id="version" placeholder="e.g. 1.0.0" />
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="lang">{"Language / stack"}</label>
                {"\r\n          "}
                <input id="lang" placeholder="e.g. React, Python, No-code" />
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="license">{"License"}</label>
                {"\r\n          "}
                <select id="license">
                  {"\r\n            "}
                  <option>{"Commercial"}</option>
                  {"\r\n            "}
                  <option>{"Open source (MIT)"}</option>
                  {"\r\n            "}
                  <option>{"Open source (GPL)"}</option>
                  {"\r\n            "}
                  <option>{"Personal use only"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label htmlFor="url">{"Product URL or demo link"}</label>
              {"\r\n        "}
              <input id="url" type="url" placeholder="https://yourproduct.com" />
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <p className="section-label">{"Images"}</p>
            {"\r\n\r\n      "}
            <div className="upload-box">
              {"\r\n        "}
              <input type="file" accept="image/*" multiple={true} aria-label="Upload product images" />
              {"\r\n        "}
              <svg viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
              {"\r\n        "}
              <strong>{"Drag images here or click to upload"}</strong>
              {"\r\n        "}
              <p>{"PNG, JPG or GIF · Max 5 MB each · Up to 6 images"}</p>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <p className="section-label">{"Your details"}</p>
            {"\r\n\r\n      "}
            <div className="field-row">
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="seller-name">{"Your name"}</label>
                {"\r\n          "}
                <input id="seller-name" required={true} autoComplete="name" />
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="field">
                {"\r\n          "}
                <label htmlFor="seller-email">{"Email"}</label>
                {"\r\n          "}
                <input id="seller-email" type="email" required={true} autoComplete="email" />
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label htmlFor="startup">
                {"Startup / company name "}
                <span style={{ fontWeight: "400", color: "var(--mute)" }}>{"(optional)"}</span>
              </label>
              {"\r\n        "}
              <input id="startup" placeholder="e.g. FinPulse" />
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <button className="btn" type="submit" style={{ width: "fit-content" }}>{"Submit listing for review"}</button>
            {"\r\n      "}
            <p role="status" id="sell-status"></p>
            {"\r\n    "}
          </form>
          {"\r\n\r\n    "}
          <aside className="sidebar-card">
            {"\r\n      "}
            <h3>{"What happens next"}</h3>
            {"\r\n      "}
            <ul>
              {"\r\n        "}
              <li>{"Your listing is reviewed by the iResidency team within 2 business days."}</li>
              {"\r\n        "}
              <li>{"We may reach out to verify your product or request additional images."}</li>
              {"\r\n        "}
              <li>{"Once approved, your product goes live in the marketplace."}</li>
              {"\r\n        "}
              <li>{"Buyers contact you directly — iResidency does not handle payments in this preview."}</li>
              {"\r\n        "}
              <li>{"Listing is free for all iResidency hub founders."}</li>
              {"\r\n      "}
            </ul>
            {"\r\n    "}
          </aside>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="sell.html" scripts={["\r\n  const tagline = document.getElementById('tagline');\r\n  const count = document.getElementById('tagline-count');\r\n  tagline.addEventListener('input', () => { count.textContent = tagline.value.length + ' / 100'; });\r\n\r\n  document.getElementById('listing-form').addEventListener('submit', e => {\r\n    e.preventDefault();\r\n    document.getElementById('sell-status').textContent = 'This is a preview — your listing was not submitted. We\\'ll connect this to a backend soon.';\r\n  });\r\n"]} />
    </>
  );
}
