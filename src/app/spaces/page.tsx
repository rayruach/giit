import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("spaces");
}

export default function SpacesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.mode-toggle{display:flex;gap:16px;margin-bottom:48px}\r\n.mode-card{flex:1;border:2px solid var(--line);border-radius:20px;padding:28px;cursor:pointer;transition:border-color .25s,background .25s;display:flex;gap:16px;align-items:flex-start}\r\n.mode-card.active{border-color:#094886;background:#eef2ff}\r\n.mode-card svg{width:32px;height:32px;stroke:#094886;flex-shrink:0}\r\n.mode-card h3{font-size:17px;font-weight:800;margin-bottom:4px}\r\n.mode-card p{font-size:14px;color:var(--mute)}\r\n.city-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:32px}\r\n.city-tab{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:9px 20px;font:600 14px Sora,system-ui,sans-serif;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:6px}\r\n.city-tab svg{width:14px;height:14px;stroke:currentColor}\r\n.city-tab:hover,.city-tab.active{background:#094886;color:#fff;border-color:#094886}\r\n.city-panel{display:none}\r\n.city-panel.active{display:block}\r\n.city-address{color:var(--mute);font-size:15px;margin-bottom:28px;display:flex;align-items:center;gap:8px}\r\n.city-address svg{width:16px;height:16px;stroke:#094886;flex-shrink:0}\r\n.space-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}\r\n.space-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:12px;box-shadow:var(--shadow);transition:transform .3s,box-shadow .3s}\r\n.space-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}\r\n.space-card svg{width:36px;height:36px;stroke:#094886}\r\n.space-card h3{font-size:17px;font-weight:800}\r\n.space-price{font-size:20px;font-weight:800;color:#094886}\r\n.space-card p{color:var(--mute);font-size:14px;line-height:1.6;flex:1}\r\n.space-card .btn{width:fit-content}\r\n.online-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}\r\n.online-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px;box-shadow:var(--shadow);transition:transform .3s,box-shadow .3s}\r\n.online-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}\r\n.online-card svg{width:36px;height:36px;stroke:#094886}\r\n.online-card h3{font-size:18px;font-weight:800}\r\n.online-card p{color:var(--mute);font-size:14px;line-height:1.6;flex:1}\r\n.online-card .btn{width:fit-content}\r\n.book-layout{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start;margin-top:10px}\r\n@media(max-width:820px){.mode-toggle,.online-grid,.book-layout{grid-template-columns:1fr}.mode-toggle{flex-direction:column}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"A place to work that feels like yours"}</h1>
          {"\r\n    "}
          <p>{"Physical hubs in five Nigerian cities and an online workspace for remote founders. Pick what works for you, or use both."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="mode-toggle">
          {"\r\n    "}
          <div className="mode-card active" id="mode-physical">
            {"\r\n      "}
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <path d="M9 22V12h6v10"></path>
            </svg>
            {"\r\n      "}
            <div>
              {"\r\n        "}
              <h3>{"Physical spaces"}</h3>
              {"\r\n        "}
              <p>{"Work from one of our hubs in Enugu, Asaba, Awka, Port Harcourt or Abuja."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <div className="mode-card" id="mode-online">
            {"\r\n      "}
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            {"\r\n      "}
            <div>
              {"\r\n        "}
              <h3>{"Online workspace"}</h3>
              {"\r\n        "}
              <p>{"Access AI tools, video rooms and the full Go Invent It community from anywhere."}</p>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div id="physical-section">
          {"\r\n    "}
          <div className="city-tabs">
            {"\r\n      "}
            <button className="city-tab active" data-city="enugu">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              </svg>
              {"Enugu"}
            </button>
            {"\r\n      "}
            <button className="city-tab" data-city="asaba">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              </svg>
              {"Asaba"}
            </button>
            {"\r\n      "}
            <button className="city-tab" data-city="awka">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              </svg>
              {"Awka"}
            </button>
            {"\r\n      "}
            <button className="city-tab" data-city="portharcourt">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              </svg>
              {"Port Harcourt"}
            </button>
            {"\r\n      "}
            <button className="city-tab" data-city="abuja">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              </svg>
              {"Abuja"}
            </button>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="city-panel active" data-city="enugu">
            {"\r\n      "}
            <div className="city-address">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
              {"[Enugu hub address — coming soon]"}
            </div>
            {"\r\n      "}
            <div className="space-cards">
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                <h3>{"Hot Desk"}</h3>
                <div className="space-price">{"₦5,000 / day"}</div>
                <p>{"A clean desk, fast Wi-Fi and a community of builders around you. No commitment — show up when you need to."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <path d="M3 9h18M9 21V9"></path>
                </svg>
                <h3>{"Dedicated Desk"}</h3>
                <div className="space-price">{"₦40,000 / month"}</div>
                <p>{"Your own permanent desk. Leave your things, come back tomorrow. Perfect if you're here every day."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <path d="M9 22V12h6v10"></path>
                </svg>
                <h3>{"Private Office"}</h3>
                <div className="space-price">{"₦120,000 / month"}</div>
                <p>{"A fully enclosed office for your team. Quiet, private, and set up the way you like it."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <h3>{"Event Space"}</h3>
                <div className="space-price">{"₦25,000 / day"}</div>
                <p>{"A configurable room for workshops, demo days, talks or team off-sites. Up to 50 people."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="city-panel" data-city="asaba">
            {"\r\n      "}
            <div className="city-address">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
              {"[Asaba hub address — coming soon]"}
            </div>
            {"\r\n      "}
            <div className="space-cards">
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                <h3>{"Hot Desk"}</h3>
                <div className="space-price">{"₦5,000 / day"}</div>
                <p>{"Drop in any day, work alongside other founders and plug into the community."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <path d="M3 9h18M9 21V9"></path>
                </svg>
                <h3>{"Dedicated Desk"}</h3>
                <div className="space-price">{"₦40,000 / month"}</div>
                <p>{"Your own permanent desk, reserved for you every day of the month."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <path d="M9 22V12h6v10"></path>
                </svg>
                <h3>{"Private Office"}</h3>
                <div className="space-price">{"₦120,000 / month"}</div>
                <p>{"A private room for your team to focus and build without distraction."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <h3>{"Event Space"}</h3>
                <div className="space-price">{"₦25,000 / day"}</div>
                <p>{"Host your event, workshop or pitch session here."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="city-panel" data-city="awka">
            {"\r\n      "}
            <div className="city-address">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
              {"[Awka hub address — coming soon]"}
            </div>
            {"\r\n      "}
            <div className="space-cards">
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                <h3>{"Hot Desk"}</h3>
                <div className="space-price">{"₦5,000 / day"}</div>
                <p>{"No commitment, no contract. Just show up, sit down and build."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <path d="M3 9h18M9 21V9"></path>
                </svg>
                <h3>{"Dedicated Desk"}</h3>
                <div className="space-price">{"₦40,000 / month"}</div>
                <p>{"Your desk, your setup, every day of the month."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <path d="M9 22V12h6v10"></path>
                </svg>
                <h3>{"Private Office"}</h3>
                <div className="space-price">{"₦120,000 / month"}</div>
                <p>{"Enclosed, quiet and yours — for a team that needs to focus."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <h3>{"Event Space"}</h3>
                <div className="space-price">{"₦25,000 / day"}</div>
                <p>{"A flexible room for up to 50 people — events, workshops, talks."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="city-panel" data-city="portharcourt">
            {"\r\n      "}
            <div className="city-address">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
              {"[Port Harcourt hub address — coming soon]"}
            </div>
            {"\r\n      "}
            <div className="space-cards">
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                <h3>{"Hot Desk"}</h3>
                <div className="space-price">{"₦5,000 / day"}</div>
                <p>{"Work from the hub when you need a change of scenery or a faster connection."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <path d="M3 9h18M9 21V9"></path>
                </svg>
                <h3>{"Dedicated Desk"}</h3>
                <div className="space-price">{"₦40,000 / month"}</div>
                <p>{"Consistent space, consistent output. Your desk is waiting every morning."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <path d="M9 22V12h6v10"></path>
                </svg>
                <h3>{"Private Office"}</h3>
                <div className="space-price">{"₦120,000 / month"}</div>
                <p>{"Your team's own space — set it up, leave things out, work without interruption."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <h3>{"Event Space"}</h3>
                <div className="space-price">{"₦25,000 / day"}</div>
                <p>{"Book the room for a day — pitches, workshops, community meetups."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="city-panel" data-city="abuja">
            {"\r\n      "}
            <div className="city-address">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
              {"[Abuja hub address — coming soon]"}
            </div>
            {"\r\n      "}
            <div className="space-cards">
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                <h3>{"Hot Desk"}</h3>
                <div className="space-price">{"₦5,000 / day"}</div>
                <p>{"Turn up, plug in and get to work. Great for days when you need focus away from home."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <path d="M3 9h18M9 21V9"></path>
                </svg>
                <h3>{"Dedicated Desk"}</h3>
                <div className="space-price">{"₦40,000 / month"}</div>
                <p>{"Your desk, reserved for you, every single day of the month."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <path d="M9 22V12h6v10"></path>
                </svg>
                <h3>{"Private Office"}</h3>
                <div className="space-price">{"₦120,000 / month"}</div>
                <p>{"A private office in Abuja's fastest-growing startup community."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n        "}
              <div className="space-card">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <h3>{"Event Space"}</h3>
                <div className="space-price">{"₦25,000 / day"}</div>
                <p>{"Flexible event room for up to 50 — pitches, talks, workshops, meetups."}</p>
                <Link className="btn" href="/build">{"Book a space"}</Link>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div id="online-section" style={{ display: "none" }}>
          {"\r\n    "}
          <h2 style={{ marginBottom: "24px" }}>{"Your online workspace"}</h2>
          {"\r\n    "}
          <div className="online-grid">
            {"\r\n      "}
            <div className="online-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="8" y="12" width="8" height="8" rx="1"></rect>
                <path d="M20 8H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM12 4v4"></path>
              </svg>
              {"\r\n        "}
              <h3>{"AI Assistant"}</h3>
              {"\r\n        "}
              <p>{"Brainstorm, write, review, and plan — your AI co-pilot is always on and always available."}</p>
              {"\r\n        "}
              <Link className="btn" href="/chat">{"Open AI Assistant"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="online-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2"></rect>
              </svg>
              {"\r\n        "}
              <h3>{"Video Rooms"}</h3>
              {"\r\n        "}
              <p>{"Start a call instantly — team standups, investor meetings, co-founder check-ins. No downloads needed."}</p>
              {"\r\n        "}
              <Link className="btn" href="/video">{"Open Video Rooms"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="online-card">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="8" r="4"></circle>
                <path d="M2 21c0-4 3-6 7-6M16 11a4 4 0 0 1 0 8M22 21c0-3-2-5-6-5"></path>
              </svg>
              {"\r\n        "}
              <h3>{"Community"}</h3>
              {"\r\n        "}
              <p>{"Connect with other Go Invent It founders — ask questions, share wins, find collaborators."}</p>
              {"\r\n        "}
              <Link className="btn" href="/community">{"Join the community"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <section className="section" id="book">
          {"\r\n    "}
          <h2>{"Book a space"}</h2>
          {"\r\n    "}
          <p style={{ color: "var(--mute)", marginBottom: "28px", maxWidth: "48ch" }}>{"Tell us where you want to work and when. We'll confirm availability within one business day."}</p>
          {"\r\n    "}
          <div className="book-layout">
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
                {"City\r\n          "}
                <select id="book-city" required={true}>
                  {"\r\n            "}
                  <option value="">{"Select a city"}</option>
                  {"\r\n            "}
                  <option>{"Enugu"}</option>
                  {"\r\n            "}
                  <option>{"Asaba"}</option>
                  {"\r\n            "}
                  <option>{"Awka"}</option>
                  {"\r\n            "}
                  <option>{"Port Harcourt"}</option>
                  {"\r\n            "}
                  <option>{"Abuja"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <label>
                {"Space type\r\n          "}
                <select required={true}>
                  {"\r\n            "}
                  <option value="">{"Select space type"}</option>
                  {"\r\n            "}
                  <option>{"Hot Desk (₦5,000/day)"}</option>
                  {"\r\n            "}
                  <option>{"Dedicated Desk (₦40,000/month)"}</option>
                  {"\r\n            "}
                  <option>{"Private Office (₦120,000/month)"}</option>
                  {"\r\n            "}
                  <option>{"Event Space (₦25,000/day)"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n        "}
              <label>
                {"Preferred start date"}
                <input type="date" />
              </label>
              {"\r\n        "}
              <label>
                {"Anything else? "}
                <span style={{ fontWeight: "400", color: "var(--mute)" }}>{"(optional)"}</span>
                <textarea rows={3} placeholder="Number of people, special requirements, etc."></textarea>
              </label>
              {"\r\n        "}
              <button className="btn">{"Request booking"}</button>
              {"\r\n        "}
              <p role="status"></p>
              {"\r\n      "}
            </form>
            {"\r\n      "}
            <div style={{ paddingTop: "8px" }}>
              {"\r\n        "}
              <h3 style={{ marginBottom: "16px", fontSize: "20px" }}>{"What's included"}</h3>
              {"\r\n        "}
              <div style={{ display: "grid", gap: "12px", color: "var(--mute)", fontSize: "15px" }}>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Fast, reliable Wi-Fi"}
                </div>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Power and charging points"}
                </div>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Meeting room access (bookable)"}
                </div>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Community events and demo days"}
                </div>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Access to AI Assistant and Video Rooms"}
                </div>
                {"\r\n          "}
                <div style={{ display: "flex", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" style={{ width: "18px", height: "18px", stroke: "#1a9e5c", flexShrink: "0" }}>
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  {"Go Invent It community membership"}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="spaces.html" scripts={["\r\n  // Mode toggle\r\n  document.getElementById('mode-physical').addEventListener('click', () => {\r\n    document.getElementById('mode-physical').classList.add('active');\r\n    document.getElementById('mode-online').classList.remove('active');\r\n    document.getElementById('physical-section').style.display = '';\r\n    document.getElementById('online-section').style.display = 'none';\r\n  });\r\n  document.getElementById('mode-online').addEventListener('click', () => {\r\n    document.getElementById('mode-online').classList.add('active');\r\n    document.getElementById('mode-physical').classList.remove('active');\r\n    document.getElementById('online-section').style.display = '';\r\n    document.getElementById('physical-section').style.display = 'none';\r\n  });\r\n  // City tabs\r\n  document.querySelectorAll('.city-tab').forEach(tab => {\r\n    tab.addEventListener('click', () => {\r\n      document.querySelectorAll('.city-tab').forEach(t => t.classList.remove('active'));\r\n      document.querySelectorAll('.city-panel').forEach(p => p.classList.remove('active'));\r\n      tab.classList.add('active');\r\n      document.querySelector('.city-panel[data-city=\"' + tab.dataset.city + '\"]').classList.add('active');\r\n    });\r\n  });\r\n"]} />
    </>
  );
}
