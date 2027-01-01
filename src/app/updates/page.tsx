import { PageScripts } from "@/components/page-scripts";
import { UpdatesAuthorFilter } from "./updates-author-filter";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("updates");
}

export default function UpdatesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.updates-layout{display:grid;grid-template-columns:1fr 280px;gap:48px;align-items:start}\r\n.update-feed{display:grid;gap:0}\r\n.update-card{padding:32px 0;border-bottom:1px solid var(--line);display:grid;gap:12px}\r\n.update-card:first-child{padding-top:0}\r\n.update-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\r\n.update-tag{font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px}\r\n.tag-release{background:#eef2ff;color:#094886}\r\n.tag-story{background:#fff4e5;color:#c97a00}\r\n.tag-news{background:#e8faf0;color:#1a9e5c}\r\n.tag-event{background:#f0e8ff;color:#7c3aed}\r\n.update-date{font-size:13px;color:var(--mute)}\r\n.update-title{font-size:22px;font-weight:800;line-height:1.3}\r\n.update-title a{transition:color .2s}\r\n.update-title a:hover{color:#094886}\r\n.update-body{color:var(--mute);font-size:15px;line-height:1.7;max-width:62ch}\r\n.update-author{display:flex;align-items:center;gap:10px;margin-top:4px}\r\n.update-av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:11px;color:#fff;flex-shrink:0}\r\n.update-author-name{font-size:13px;font-weight:600}\r\n.update-author-role{font-size:12px;color:var(--mute)}\r\n.featured-card{background:linear-gradient(135deg,#094886,#19b8ff);border-radius:24px;padding:32px;color:#fff;margin-bottom:32px}\r\n.featured-card .update-tag{background:#ffffff33;color:#fff}\r\n.featured-card .update-date{color:#ffffffaa}\r\n.featured-card .update-title a{color:#fff}\r\n.featured-card .update-body{color:#ffffffcc}\r\n.sidebar-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:24px;margin-bottom:20px;position:sticky;top:90px}\r\n.sidebar-card h3{font-size:15px;font-weight:800;margin-bottom:14px}\r\n.sidebar-link{display:block;font-size:14px;color:var(--mute);padding:8px 0;border-bottom:1px solid var(--line);transition:color .15s}\r\n.sidebar-link:last-child{border-bottom:none;padding-bottom:0}\r\n.sidebar-link:hover{color:#094886}\r\n@media(max-width:820px){.updates-layout{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Updates"}</h1>
          {"\r\n    "}
          <p>{"Platform releases, founder stories, hub news and upcoming events."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="updates-layout">
          {"\r\n    "}
          <div>
            {"\r\n      "}
            {"\r\n      "}
            <UpdatesAuthorFilter />
            <div className="featured-card" data-update-author="giit" style={{ background: "#094886" }}>
              {"\r\n        "}
              <div className="update-top">
                {"\r\n          "}
                <span className="update-tag tag-release" style={{ background: "#ffffff33", color: "#fff" }}>{"Release"}</span>
                {"\r\n          "}
                <span className="update-date">{"January 2026"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="update-title" style={{ fontSize: "26px", marginTop: "10px" }}>
                <a href="#">{"iResidency launches multi-page platform with AI Assistant and Video Rooms"}</a>
              </div>
              {"\r\n        "}
              <p className="update-body">{"The platform now ships with a full AI chat assistant, built-in video conferencing, a talent queue with profiles, and a live marketplace. This is version 1.0 of iResidency It Technologies."}</p>
              {"\r\n        "}
              <div className="update-author" style={{ marginTop: "16px" }}>
                {"\r\n          "}
                <div className="update-av">{"GI"}</div>
                {"\r\n          "}
                <div>
                  <div className="update-author-name" style={{ color: "#fff" }}>{"iResidency Team"}</div>
                  <div className="update-author-role" style={{ color: "#ffffffaa" }}>{"Platform"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="update-feed">
              {"\r\n\r\n        "}
              <div className="update-card" data-update-author="nadia">
                {"\r\n          "}
                <div className="update-top">
                  {"\r\n            "}
                  <span className="update-tag tag-story">{"Founder Story"}</span>
                  {"\r\n            "}
                  <span className="update-date">{"14 January 2026"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="update-title">
                  <a href="#">{"How DataVault went from idea to 500 paying customers in 6 months"}</a>
                </div>
                {"\r\n          "}
                <p className="update-body">{"Nadia Patel joined iResidency with a spreadsheet and an idea. Six months later, DataVault has 500 paying customers and a team of four. She shares what actually worked — and what didn't."}</p>
                {"\r\n          "}
                <div className="update-author">
                  {"\r\n            "}
                  <div className="update-av">{"NP"}</div>
                  {"\r\n            "}
                  <div>
                    <div className="update-author-name">{"Nadia Patel"}</div>
                    <div className="update-author-role">{"Founder, DataVault"}</div>
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="update-card" data-update-author="james">
                {"\r\n          "}
                <div className="update-top">
                  {"\r\n            "}
                  <span className="update-tag tag-event">{"Event"}</span>
                  {"\r\n            "}
                  <span className="update-date">{"10 January 2026"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="update-title">
                  <a href="#">{"Demo Day returns on 15 February — here's how to apply"}</a>
                </div>
                {"\r\n          "}
                <p className="update-body">{"iResidency's first demo day of 2026 opens applications this week. Five startups will pitch live to investors. Applications close Friday 7 February. Spots are limited."}</p>
                {"\r\n          "}
                <div className="update-author">
                  {"\r\n            "}
                  <div className="update-av">{"JO"}</div>
                  {"\r\n            "}
                  <div>
                    <div className="update-author-name">{"James Osei"}</div>
                    <div className="update-author-role">{"Community Lead"}</div>
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="update-card" data-update-author="giit">
                {"\r\n          "}
                <div className="update-top">
                  {"\r\n            "}
                  <span className="update-tag tag-news">{"News"}</span>
                  {"\r\n            "}
                  <span className="update-date">{"3 January 2026"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="update-title">
                  <a href="#">{"iResidency adds 12 new members in December"}</a>
                </div>
                {"\r\n          "}
                <p className="update-body">{"December was our biggest month for new sign-ups. Engineers, designers, marketers and operators all joined the hub. The talent queue now has 24 active profiles."}</p>
                {"\r\n          "}
                <div className="update-author">
                  {"\r\n            "}
                  <div className="update-av">{"GI"}</div>
                  {"\r\n            "}
                  <div>
                    <div className="update-author-name">{"iResidency Team"}</div>
                    <div className="update-author-role">{"Platform"}</div>
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="update-card" data-update-author="giit">
                {"\r\n          "}
                <div className="update-top">
                  {"\r\n            "}
                  <span className="update-tag tag-release">{"Release"}</span>
                  {"\r\n            "}
                  <span className="update-date">{"20 December 2025"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="update-title">
                  <a href="#">{"Marketplace is live — founders can now list and sell products"}</a>
                </div>
                {"\r\n          "}
                <p className="update-body">{"The iResidency marketplace is open. Founders can list software, templates, tools and hardware. Buyers can browse by category. Listing is free for all hub members."}</p>
                {"\r\n          "}
                <div className="update-author">
                  {"\r\n            "}
                  <div className="update-av">{"GI"}</div>
                  {"\r\n            "}
                  <div>
                    <div className="update-author-name">{"iResidency Team"}</div>
                    <div className="update-author-role">{"Platform"}</div>
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <aside>
            {"\r\n      "}
            <div className="sidebar-card">
              {"\r\n        "}
              <h3>{"Browse by type"}</h3>
              {"\r\n        "}
              <a className="sidebar-link" href="#">{" Releases"}</a>
              {"\r\n        "}
              <a className="sidebar-link" href="#">{" Founder stories"}</a>
              {"\r\n        "}
              <a className="sidebar-link" href="#">{" Platform news"}</a>
              {"\r\n        "}
              <a className="sidebar-link" href="#">{" Events"}</a>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="sidebar-card">
              {"\r\n        "}
              <h3>{"Stay in the loop"}</h3>
              {"\r\n        "}
              <p style={{ color: "var(--mute)", fontSize: "13px", marginBottom: "14px" }}>{"Get updates in your inbox when we post something new."}</p>
              {"\r\n        "}
              <form className="demo" style={{ gap: "10px" }}>
                {"\r\n          "}
                <input type="email" required={true} placeholder="you@example.com" style={{ marginTop: "0" }} />
                {"\r\n          "}
                <button className="btn" style={{ width: "100%", justifyContent: "center" }}>{"Subscribe"}</button>
                {"\r\n          "}
                <p role="status" style={{ fontSize: "12px" }}></p>
                {"\r\n        "}
              </form>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </aside>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="updates.html" scripts={[]} />
    </>
  );
}
