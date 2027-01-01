import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";
import Image from "next/image";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("build");
}

export default function BuildPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.onboard-wrap{min-height:calc(100dvh - 70px);display:grid;grid-template-columns:1fr 1fr;align-items:stretch}\r\n\r\n/* Left panel */\r\n.onboard-left{background:linear-gradient(160deg,#1a0f4f 0%,#094886 60%,#19b8ff 100%);padding:60px 56px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}\r\n.onboard-left::before{content:\"\";position:absolute;width:400px;height:400px;border-radius:50%;background:#ffffff0a;top:-80px;right:-100px}\r\n.onboard-left::after{content:\"\";position:absolute;width:300px;height:300px;border-radius:50%;background:#ffffff07;bottom:-60px;left:-80px}\r\n.onboard-brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px;color:#fff;z-index:1}\r\n.onboard-brand img{filter:brightness(0) invert(1)}\r\n.onboard-left-body{z-index:1}\r\n.onboard-left-body h2{font-size:clamp(28px,3.5vw,42px);font-weight:800;color:#fff;line-height:1.15;margin-bottom:20px}\r\n.onboard-left-body p{color:#ffffffcc;font-size:16px;line-height:1.7;max-width:38ch}\r\n.perks{display:grid;gap:16px;margin-top:36px}\r\n.perk{display:flex;align-items:flex-start;gap:14px}\r\n.perk-icon{width:40px;height:40px;border-radius:12px;background:#ffffff18;display:grid;place-items:center;flex-shrink:0}\r\n.perk-icon svg{width:20px;height:20px;stroke:#fff}\r\n.perk-text strong{display:block;color:#fff;font-size:15px}\r\n.perk-text span{color:#ffffffaa;font-size:13px}\r\n.onboard-left-foot{color:#ffffff66;font-size:13px;z-index:1}\r\n\r\n/* Right panel */\r\n.onboard-right{background:var(--bg);padding:60px 56px;display:flex;flex-direction:column;justify-content:center}\r\n.step-indicator{display:flex;align-items:center;gap:8px;margin-bottom:40px}\r\n.step-dot{width:10px;height:10px;border-radius:50%;background:var(--line);transition:background .3s,transform .3s}\r\n.step-dot.done{background:#094886}\r\n.step-dot.active{background:#094886;transform:scale(1.4)}\r\n.step-line{flex:1;height:2px;background:var(--line);border-radius:2px;overflow:hidden}\r\n.step-line-fill{height:100%;background:#094886;border-radius:2px;width:0;transition:width .4s ease}\r\n.step-label{font-size:13px;color:var(--mute);font-weight:600}\r\n\r\n.step{display:none;animation:stepIn .35s ease}\r\n.step.active{display:grid;gap:20px}\r\n@keyframes stepIn{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}\r\n\r\n.step-title{font-size:clamp(22px,3vw,30px);font-weight:800;line-height:1.2}\r\n.step-sub{color:var(--mute);font-size:15px;margin-top:-10px}\r\n\r\n.field{display:grid;gap:6px}\r\n.field label{font-size:14px;font-weight:600}\r\n.field input,.field select,.field textarea{margin-top:0;font-size:15px}\r\n.field-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}\r\n\r\n.option-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}\r\n.option-card{border:2px solid var(--line);border-radius:16px;padding:18px 16px;cursor:pointer;transition:border-color .2s,background .2s;display:flex;flex-direction:column;gap:8px}\r\n.option-card:hover{border-color:#094886;background:#eef2ff}\r\n.option-card.selected{border-color:#094886;background:#eef2ff}\r\n.option-card svg{width:28px;height:28px;stroke:#094886}\r\n.option-card strong{font-size:15px;font-weight:700}\r\n.option-card span{font-size:13px;color:var(--mute)}\r\n\r\n/* Large join-type cards for step 0 */\r\n.join-type-grid{display:grid;grid-template-columns:1fr;gap:14px}\r\n.join-type-card{appearance:none;width:100%;text-align:left;font:inherit;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:28px 24px;cursor:pointer;transition:border-color .2s,background .2s,box-shadow .2s;display:flex;flex-direction:column;gap:12px}\r\n.join-type-card:hover{border-color:#094886;background:#eef2ff;box-shadow:0 8px 24px #09488620}\r\n.join-type-card.selected{border-color:#094886;background:#eef2ff}\r\n.join-type-card:focus-visible{outline:3px solid #19b8ff;outline-offset:3px}\r\n.join-type-card svg{width:40px;height:40px;stroke:#094886}\r\n.join-type-card strong{font-size:18px;font-weight:800}\r\n.join-type-card span{font-size:14px;color:var(--mute);line-height:1.5}\r\n\r\n.nav-row{display:flex;gap:12px;align-items:center;margin-top:8px}\r\n.btn-back{background:none;border:1px solid var(--line);color:var(--mute);border-radius:99px;padding:12px 22px;font:600 14px Sora,system-ui,sans-serif;cursor:pointer;transition:border-color .2s,color .2s}\r\n.btn-back:hover{border-color:var(--ink);color:var(--ink)}\r\n\r\n/* Success screen */\r\n.success-screen{display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:20px;padding:20px 0}\r\n.success-screen.show{display:flex}\r\n.success-icon{width:72px;height:72px;border-radius:50%;background:#eef2ff;display:grid;place-items:center}\r\n.success-icon svg{width:36px;height:36px;stroke:#094886}\r\n.success-screen h2{font-size:28px;font-weight:800}\r\n.success-screen p{color:var(--mute);max-width:36ch;font-size:15px}\r\n\r\n@media(max-width:820px){\r\n  .onboard-wrap{grid-template-columns:1fr}\r\n  .onboard-left{display:none}\r\n  .onboard-right{padding:40px 24px;min-height:calc(100dvh - 70px)}\r\n  .option-grid,.field-row{grid-template-columns:1fr}\r\n}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <div className="onboard-wrap">
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div className="onboard-left">
          {"\r\n    "}
          <div className="onboard-brand">
            {"\r\n      "}
            <Image src="/logo.png" width={90} height={32} alt="" />
            {"\r\n      Go Invent\r\n    "}
          </div>
          {"\r\n    "}
          <div className="onboard-left-body">
            {"\r\n      "}
            <h2>{"Everything you need to build your startup."}</h2>
            {"\r\n      "}
            <p>{"Find desks, co-founders, classes, funding opportunities and a marketplace in one place."}</p>
            {"\r\n      "}
            <div className="perks">
              {"\r\n        "}
              <div className="perk">
                {"\r\n          "}
                <div className="perk-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                    <path d="M16 7V5a2 2 0 0 0-4 0v2"></path>
                  </svg>
                </div>
                {"\r\n          "}
                <div className="perk-text">
                  <strong>{"Hot desks & dedicated spaces"}</strong>
                  <span>{"A focused place to work every day"}</span>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="perk">
                {"\r\n          "}
                <div className="perk-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="9" cy="8" r="4"></circle>
                    <circle cx="17" cy="8" r="4"></circle>
                    <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                  </svg>
                </div>
                {"\r\n          "}
                <div className="perk-text">
                  <strong>{"Co-founder matching"}</strong>
                  <span>{"Find someone whose skills complement yours"}</span>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="perk">
                {"\r\n          "}
                <div className="perk-icon">
                </div>
                {"\r\n          "}
                <div className="perk-text">
                  <strong>{"Investor demo days"}</strong>
                  <span>{"Pitch and get feedback from real investors"}</span>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="perk">
                {"\r\n          "}
                <div className="perk-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M3 12V3h9l9 9-9 9z"></path>
                    <circle cx="8" cy="8" r="1.5"></circle>
                  </svg>
                </div>
                {"\r\n          "}
                <div className="perk-text">
                  <strong>{"Built-in marketplace"}</strong>
                  <span>{"Sell what you build to buyers on the platform"}</span>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <div className="onboard-left-foot">{"© 2026 Go Invent It (GIIT) Lab"}</div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <div className="onboard-right">
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step-indicator" id="step-indicator">
            {"\r\n      "}
            <div className="step-dot active" id="dot-0"></div>
            {"\r\n      "}
            <div className="step-line">
              <div className="step-line-fill" id="fill-0"></div>
            </div>
            {"\r\n      "}
            <div className="step-dot" id="dot-1"></div>
            {"\r\n      "}
            <div className="step-line">
              <div className="step-line-fill" id="fill-1"></div>
            </div>
            {"\r\n      "}
            <div className="step-dot" id="dot-2"></div>
            {"\r\n      "}
            <div className="step-line">
              <div className="step-line-fill" id="fill-2"></div>
            </div>
            {"\r\n      "}
            <div className="step-dot" id="dot-3"></div>
            {"\r\n      "}
            <div className="step-line">
              <div className="step-line-fill" id="fill-3"></div>
            </div>
            {"\r\n      "}
            <div className="step-dot" id="dot-4"></div>
            {"\r\n      "}
            <div className="step-line" id="line-4" style={{ display: "none" }}>
              <div className="step-line-fill" id="fill-4"></div>
            </div>
            {"\r\n      "}
            <div className="step-dot" id="dot-5" style={{ display: "none" }}></div>
            {"\r\n      "}
            <span className="step-label" id="step-label">{"Step 1 of 4"}</span>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step active" id="step-0">
            {"\r\n      "}
            <div className="step-title">{"How do you want to join Go Invent It?"}</div>
            {"\r\n      "}
            <p className="step-sub">{"Choose how you'll primarily work to continue. You can always change this later."}</p>
            {"\r\n      "}
            <div className="join-type-grid">
              {"\r\n        "}
              <button type="button" className="join-type-card" id="join-online" data-value="online" aria-pressed="false">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Online"}</strong>
                {"\r\n          "}
                <span>{"Work remotely, access all digital tools and the marketplace"}</span>
                {"\r\n        "}
              </button>
              {"\r\n        "}
              <button type="button" className="join-type-card" id="join-physical" data-value="physical" aria-pressed="false">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Physical"}</strong>
                {"\r\n          "}
                <span>{"Work from one of our hubs in Enugu, Asaba, Awka, Port Harcourt or Abuja"}</span>
                {"\r\n        "}
              </button>
              {"\r\n      "}
            </div>
            <div className="nav-row">
              <button className="btn" id="next-0" disabled={true}>{"Continue"}</button>
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step" id="step-1b">
            {"\r\n      "}
            <div className="step-title" tabIndex={-1}>{"Choose your hub"}</div>
            {"\r\n      "}
            <p className="step-sub">{"Select a city, then pick the type of space you need."}</p>
            {"\r\n      "}
            <div className="option-grid" id="city-grid">
              {"\r\n        "}
              <div className="option-card" data-value="enugu">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Enugu"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="asaba">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Asaba"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="awka">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Awka"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="ph">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Port Harcourt"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="abuja">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Abuja"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            {"\r\n      "}
            <div id="space-section" style={{ display: "none" }}>
              {"\r\n        "}
              <p style={{ fontSize: "14px", fontWeight: "700", marginBottom: "12px", color: "var(--mute)" }}>{"Space type"}</p>
              {"\r\n        "}
              <div className="option-grid" id="space-grid">
                {"\r\n          "}
                <div className="option-card" data-value="hot-desk">
                  {"\r\n            "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                    <path d="M16 7V5a2 2 0 0 0-4 0v2"></path>
                  </svg>
                  {"\r\n            "}
                  <strong>{"Hot Desk"}</strong>
                  {"\r\n            "}
                  <span>{"₦5,000 / day"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="option-card" data-value="dedicated-desk">
                  {"\r\n            "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                    <path d="M8 7V5a2 2 0 0 0-4 0v2M6 21v-2"></path>
                  </svg>
                  {"\r\n            "}
                  <strong>{"Dedicated Desk"}</strong>
                  {"\r\n            "}
                  <span>{"₦40,000 / month"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="option-card" data-value="private-office">
                  {"\r\n            "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="3" width="20" height="18" rx="2"></rect>
                    <path d="M16 3v18M8 3v18"></path>
                  </svg>
                  {"\r\n            "}
                  <strong>{"Private Office"}</strong>
                  {"\r\n            "}
                  <span>{"₦120,000 / month"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <div className="option-card" data-value="event-space">
                  {"\r\n            "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                    <path d="M8 21h8M12 17v4"></path>
                  </svg>
                  {"\r\n            "}
                  <strong>{"Event Space"}</strong>
                  {"\r\n            "}
                  <span>{"₦25,000 / day"}</span>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="nav-row">
              {"\r\n        "}
              <button className="btn-back" id="back-1b">{"Back"}</button>
              {"\r\n        "}
              <button className="btn" id="next-1b" disabled={true}>{"Continue"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step" id="step-1">
            {"\r\n      "}
            <div className="step-title" tabIndex={-1}>{"What brings you to Go Invent It?"}</div>
            {"\r\n      "}
            <p className="step-sub">{"Pick the option that fits best — you can do more than one later."}</p>
            {"\r\n      "}
            <div className="option-grid">
              {"\r\n        "}
              <div className="option-card" data-value="build">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M14 4l6 6-3 1-4-4zM13 9l-9 9 2 2 9-9"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Build"}</strong>
                {"\r\n          "}
                <span>{"I have an idea and want to start"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="sell">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 12V3h9l9 9-9 9z"></path>
                  <circle cx="8" cy="8" r="1.5"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Sell"}</strong>
                {"\r\n          "}
                <span>{"I've built something and want to sell it"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="buy">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5 8h14l-1 13H6zM9 8a3 4 0 0 1 6 0"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Buy"}</strong>
                {"\r\n          "}
                <span>{"I'm looking for tools or software"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card" data-value="hire">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="9" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 10l2 2 4-4"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Hire Talent"}</strong>
                {"\r\n          "}
                <span>{"I'm building a team for my startup"}</span>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="nav-row">
              {"\r\n        "}
              <button className="btn-back" id="back-1">{"Back"}</button>
              {"\r\n        "}
              <button className="btn" id="next-1" disabled={true}>{"Continue"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step" id="step-2">
            {"\r\n      "}
            <div className="step-title">{"Tell us about yourself"}</div>
            {"\r\n      "}
            <p className="step-sub">{"We'll use this to personalise your Go Invent experience."}</p>
            {"\r\n      "}
            <div className="field-row">
              {"\r\n        "}
              <div className="field">
                <label>
                  {"First name"}
                  <input id="fname" required={true} autoComplete="given-name" placeholder="Amara" />
                </label>
              </div>
              {"\r\n        "}
              <div className="field">
                <label>
                  {"Last name"}
                  <input id="lname" required={true} autoComplete="family-name" placeholder="Kone" />
                </label>
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="field">
              <label>
                {"Email"}
                <input id="email" type="email" required={true} autoComplete="email" placeholder="you@example.com" />
              </label>
            </div>
            {"\r\n      "}
            <div className="field-row">
              <div className="field">
                <label>
                  {"Password"}
                  <input id="password" type="password" required={true} minLength={12} autoComplete="new-password" />
                </label>
              </div>
              <div className="field">
                <label>
                  {"Confirm password"}
                  <input id="confirm-password" type="password" required={true} minLength={12} autoComplete="new-password" />
                </label>
              </div>
            </div>
            <p className="step-sub">{"Use at least 12 characters. We will ask you to verify your email before you sign in."}</p>
            {"\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label>
                {"Your role\r\n          "}
                <select id="role">
                  {"\r\n            "}
                  <option value="">{"Select your role"}</option>
                  {"\r\n            "}
                  <option>{"Founder / Co-founder"}</option>
                  {"\r\n            "}
                  <option>{"Engineer / Developer"}</option>
                  {"\r\n            "}
                  <option>{"Designer"}</option>
                  {"\r\n            "}
                  <option>{"Marketer / Growth"}</option>
                  {"\r\n            "}
                  <option>{"Investor"}</option>
                  {"\r\n            "}
                  <option>{"Student"}</option>
                  {"\r\n            "}
                  <option>{"Other"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="nav-row">
              {"\r\n        "}
              <button className="btn-back" id="back-2">{"Back"}</button>
              {"\r\n        "}
              <button className="btn" id="next-2">{"Continue"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step" id="step-3">
            {"\r\n      "}
            <div className="step-title">{"Tell us about your idea"}</div>
            {"\r\n      "}
            <p className="step-sub">{"One or two sentences is enough. Skip anything that doesn't apply yet."}</p>
            {"\r\n      "}
            <div className="field">
              <label>
                {"Startup or project name "}
                <span style={{ fontWeight: "400", color: "var(--mute)" }}>{"(optional)"}</span>
                <input id="startup" placeholder="e.g. FinPulse" />
              </label>
            </div>
            {"\r\n      "}
            <div className="field">
              <label>
                {"What are you building or working on?"}
                <textarea id="idea" rows={4} placeholder="Describe your idea in a sentence or two. It's fine if it's still early."></textarea>
              </label>
            </div>
            {"\r\n      "}
            <div className="field">
              {"\r\n        "}
              <label>
                {"Stage\r\n          "}
                <select id="stage">
                  {"\r\n            "}
                  <option>{"Just an idea"}</option>
                  {"\r\n            "}
                  <option>{"Building an MVP"}</option>
                  {"\r\n            "}
                  <option>{"Live with early users"}</option>
                  {"\r\n            "}
                  <option>{"Revenue generating"}</option>
                  {"\r\n          "}
                </select>
                {"\r\n        "}
              </label>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="nav-row">
              {"\r\n        "}
              <button className="btn-back" id="back-3">{"Back"}</button>
              {"\r\n        "}
              <button className="btn" id="next-3">{"Continue"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="step" id="step-4">
            {"\r\n      "}
            <div className="step-title">{"What do you need most right now?"}</div>
            {"\r\n      "}
            <p className="step-sub">{"Select everything that applies — we'll tailor your welcome."}</p>
            {"\r\n      "}
            <div className="option-grid" id="needs-grid">
              {"\r\n        "}
              <div className="option-card multi" data-value="desk">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2"></rect>
                  <path d="M16 7V5a2 2 0 0 0-4 0v2"></path>
                </svg>
                {"\r\n          "}
                <strong>{"A desk to work from"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card multi" data-value="cofounder">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="9" cy="8" r="4"></circle>
                  <circle cx="17" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6M15 21c0-4 3-6 7-6"></path>
                </svg>
                {"\r\n          "}
                <strong>{"A co-founder"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card multi" data-value="funding">
                {"\r\n          "}
                {"\r\n          "}
                <strong>{"Funding or investors"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card multi" data-value="classes">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                  <path d="M8 21h8M12 17v4"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Classes & learning"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card multi" data-value="talent">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="9" cy="8" r="4"></circle>
                  <path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 10l2 2 4-4"></path>
                </svg>
                {"\r\n          "}
                <strong>{"Hiring talent"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="option-card multi" data-value="marketplace">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 12V3h9l9 9-9 9z"></path>
                  <circle cx="8" cy="8" r="1.5"></circle>
                </svg>
                {"\r\n          "}
                <strong>{"Selling a product"}</strong>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="nav-row">
              {"\r\n        "}
              <button className="btn-back" id="back-4">{"Back"}</button>
              {"\r\n        "}
              <button className="btn" id="submit-btn">{"Join Go Invent It"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div className="success-screen" id="success">
            {"\r\n      "}
            <div className="success-icon">
              {"\r\n        "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5"></path>
              </svg>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <h2>{"You're in."}</h2>
            {"\r\n      "}
            <p>{"Welcome to Go Invent It. We will contact you with the next steps."}</p>
            {"\r\n      "}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
              {"\r\n        "}
              <Link className="btn" href="/account">{"Sign in"}</Link>
              {"\r\n        "}
              <Link className="btn ghost" href="/community">{"Explore community"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n  "}
        </div>
        {"\r\n"}
      </div>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="build.html" scripts={["\r\n  // Path: 'online' = steps 0,1,2,3,4 (5 steps shown as 1-5)\r\n  // Path: 'physical' = steps 0,1b,1,2,3,4 (6 steps shown as 1-6)\r\n  let joinType = null; // 'online' | 'physical'\r\n  let selectedCity = null;\r\n  let selectedSpace = null;\r\n  let selectedGoal = null;\r\n  const selectedNeeds = new Set();\r\n\r\n  // The ordered list of step IDs per path\r\n  const onlinePath  = ['step-0','step-1','step-2','step-3','step-4'];\r\n  const physicalPath= ['step-0','step-1b','step-1','step-2','step-3','step-4'];\r\n\r\n  let currentPath = onlinePath;\r\n  let currentIdx = 0; // index into currentPath\r\n\r\n  function totalSteps() { return currentPath.length - 1; } // excluding step-0\r\n  function displayStep() { return currentIdx; } // 0-based, step-0 = \"choose path\" so display as step 1\r\n\r\n  function scrollToContinue(stepId) {\r\n    requestAnimationFrame(() => {\r\n      const button = document.querySelector('#' + stepId + ' .nav-row .btn:not(.btn-back)');\r\n      if (button) button.scrollIntoView({ behavior: 'smooth', block: 'center' });\r\n    });\r\n  }\r\n\r\n  function goTo(idx) {\r\n    // Hide current\r\n    document.getElementById(currentPath[currentIdx]).classList.remove('active');\r\n    currentIdx = idx;\r\n    document.getElementById(currentPath[currentIdx]).classList.add('active');\r\n    updateIndicator();\r\n    requestAnimationFrame(() => {\r\n      const title = document.querySelector('#' + currentPath[currentIdx] + ' .step-title');\r\n      if (title) title.scrollIntoView({ behavior: 'smooth', block: 'start' });\r\n    });\r\n  }\r\n\r\n  function updateIndicator() {\r\n    const total = currentPath.length;\r\n    const dots = currentPath.length;\r\n\r\n    // Show/hide the extra dot+line for physical path (6 steps vs 5)\r\n    const isPhysical = joinType === 'physical';\r\n    document.getElementById('dot-5').style.display = isPhysical ? '' : 'none';\r\n    document.getElementById('line-4').style.display = isPhysical ? '' : 'none';\r\n\r\n    // Update dots: dot-0 through dot-4 (or dot-5 for physical)\r\n    const dotCount = isPhysical ? 6 : 5;\r\n    for (let i = 0; i < dotCount; i++) {\r\n      const dot = document.getElementById('dot-' + i);\r\n      dot.classList.toggle('done', i < currentIdx);\r\n      dot.classList.toggle('active', i === currentIdx);\r\n    }\r\n    for (let i = 0; i < dotCount - 1; i++) {\r\n      const fill = document.getElementById('fill-' + i);\r\n      if (fill) fill.style.width = i < currentIdx ? '100%' : '0';\r\n    }\r\n\r\n    if (currentIdx === 0) {\r\n      document.getElementById('step-label').textContent = 'Step 1 of ' + (dotCount - 0);\r\n    } else {\r\n      document.getElementById('step-label').textContent = 'Step ' + (currentIdx + 1) + ' of ' + dotCount;\r\n    }\r\n  }\r\n\r\n  // Step 0: join type selection\r\n  document.querySelectorAll('.join-type-card').forEach(card => {\r\n    card.addEventListener('click', () => {\r\n      document.querySelectorAll('.join-type-card').forEach(c => {\r\n        c.classList.remove('selected');\r\n        c.setAttribute('aria-pressed', 'false');\r\n      });\r\n      card.classList.add('selected');\r\n      card.setAttribute('aria-pressed', 'true');\r\n      joinType = card.dataset.value;\r\n      currentPath = joinType === 'physical' ? physicalPath : onlinePath;\r\n      document.getElementById('next-0').disabled = false;\r\n      updateIndicator();\r\n      scrollToContinue('step-0');\r\n    });\r\n  });\r\n  document.getElementById('next-0').addEventListener('click', () => {\r\n    if (!joinType) return;\r\n    goTo(1);\r\n    document.querySelector('#' + currentPath[1] + ' .step-title').focus({ preventScroll: true });\r\n  });\r\n\r\n  // Step 1b: city + space (physical)\r\n  document.querySelectorAll('#city-grid .option-card').forEach(card => {\r\n    card.addEventListener('click', () => {\r\n      document.querySelectorAll('#city-grid .option-card').forEach(c => c.classList.remove('selected'));\r\n      card.classList.add('selected');\r\n      selectedCity = card.dataset.value;\r\n      document.getElementById('space-section').style.display = '';\r\n      checkStep1b();\r\n      scrollToContinue('step-1b');\r\n    });\r\n  });\r\n  document.querySelectorAll('#space-grid .option-card').forEach(card => {\r\n    card.addEventListener('click', () => {\r\n      document.querySelectorAll('#space-grid .option-card').forEach(c => c.classList.remove('selected'));\r\n      card.classList.add('selected');\r\n      selectedSpace = card.dataset.value;\r\n      checkStep1b();\r\n      scrollToContinue('step-1b');\r\n    });\r\n  });\r\n  function checkStep1b() {\r\n    document.getElementById('next-1b').disabled = !(selectedCity && selectedSpace);\r\n  }\r\n  document.getElementById('back-1b').addEventListener('click', () => goTo(0));\r\n  document.getElementById('next-1b').addEventListener('click', () => goTo(2));\r\n\r\n  // Step 1: goal selection\r\n  document.querySelectorAll('#step-1 .option-card').forEach(card => {\r\n    card.addEventListener('click', () => {\r\n      document.querySelectorAll('#step-1 .option-card').forEach(c => c.classList.remove('selected'));\r\n      card.classList.add('selected');\r\n      selectedGoal = card.dataset.value;\r\n      document.getElementById('next-1').disabled = false;\r\n      scrollToContinue('step-1');\r\n    });\r\n  });\r\n  document.getElementById('back-1').addEventListener('click', () => {\r\n    // Go back one step in path\r\n    goTo(currentIdx - 1);\r\n  });\r\n  document.getElementById('next-1').addEventListener('click', () => goTo(currentIdx + 1));\r\n\r\n  // Step 2\r\n  document.getElementById('role').addEventListener('change', () => scrollToContinue('step-2'));\r\n  document.getElementById('back-2').addEventListener('click', () => goTo(currentIdx - 1));\r\n  document.getElementById('next-2').addEventListener('click', () => {\r\n    const fname = document.getElementById('fname').value.trim();\r\n    const email = document.getElementById('email').value.trim();\r\n    const role = document.getElementById('role').value;\r\n    if (!fname || !email || !role) { alert('Please fill in your name, email and role.'); return; }\r\n    goTo(currentIdx + 1);\r\n  });\r\n\r\n  // Step 3\r\n  document.getElementById('stage').addEventListener('change', () => scrollToContinue('step-3'));\r\n  document.getElementById('back-3').addEventListener('click', () => goTo(currentIdx - 1));\r\n  document.getElementById('next-3').addEventListener('click', () => goTo(currentIdx + 1));\r\n\r\n  // Step 4 — multi-select needs\r\n  document.querySelectorAll('#needs-grid .option-card').forEach(card => {\r\n    card.addEventListener('click', () => {\r\n      card.classList.toggle('selected');\r\n      if (card.classList.contains('selected')) selectedNeeds.add(card.dataset.value);\r\n      else selectedNeeds.delete(card.dataset.value);\r\n      scrollToContinue('step-4');\r\n    });\r\n  });\r\n  document.getElementById('back-4').addEventListener('click', () => goTo(currentIdx - 1));\r\n  document.getElementById('submit-btn').addEventListener('click', () => {\r\n    document.getElementById('step-4').classList.remove('active');\r\n    document.getElementById('success').classList.add('show');\r\n    // Mark all dots done\r\n    const dotCount = joinType === 'physical' ? 6 : 5;\r\n    for (let i = 0; i < dotCount; i++) {\r\n      const dot = document.getElementById('dot-' + i);\r\n      dot.classList.add('done');\r\n      dot.classList.remove('active');\r\n    }\r\n    for (let i = 0; i < dotCount - 1; i++) {\r\n      const fill = document.getElementById('fill-' + i);\r\n      if (fill) fill.style.width = '100%';\r\n    }\r\n    document.getElementById('step-label').textContent = 'Complete';\r\n  });\r\n\r\n  // Init\r\n  updateIndicator();\r\n      ", "\r\n  document.getElementById('next-2').addEventListener('click', event => {\r\n    const password = document.getElementById('password').value;\r\n    const confirmPassword = document.getElementById('confirm-password').value;\r\n    if (password.length < 12) {\r\n      event.stopImmediatePropagation();\r\n      alert('Your password must be at least 12 characters.');\r\n    } else if (password !== confirmPassword) {\r\n      event.stopImmediatePropagation();\r\n      alert('Your passwords do not match.');\r\n    }\r\n  }, true);\r\n\r\n  document.getElementById('submit-btn').addEventListener('click', async event => {\r\n    event.stopImmediatePropagation();\r\n    const submitButton = document.getElementById('submit-btn');\r\n    const originalText = submitButton.textContent;\r\n    submitButton.disabled = true;\r\n    submitButton.textContent = 'Creating account...';\r\n\r\n    const fname = document.getElementById('fname').value.trim();\r\n    const lname = document.getElementById('lname').value.trim();\r\n    const email = document.getElementById('email').value.trim();\r\n    const password = document.getElementById('password').value;\r\n\r\n    try {\r\n      const response = await fetch('/api/auth/sign-up/email', {\r\n        method: 'POST',\r\n        headers: { 'Content-Type': 'application/json' },\r\n        credentials: 'same-origin',\r\n        body: JSON.stringify({ name: fname + ' ' + lname, email, password }),\r\n      });\r\n      const result = await response.json().catch(() => ({}));\r\n      if (!response.ok) throw new Error(result.message || 'We could not create your account.');\r\n\r\n      document.getElementById('step-4').classList.remove('active');\r\n      document.getElementById('success').classList.add('show');\r\n      document.querySelector('#success p').textContent = 'Your account was created. Check your email to verify it, then sign in.';\r\n\r\n      const dotCount = joinType === 'physical' ? 6 : 5;\r\n      for (let i = 0; i < dotCount; i++) {\r\n        document.getElementById('dot-' + i).classList.add('done');\r\n        document.getElementById('dot-' + i).classList.remove('active');\r\n      }\r\n      for (let i = 0; i < dotCount - 1; i++) document.getElementById('fill-' + i).style.width = '100%';\r\n      document.getElementById('step-label').textContent = 'Complete';\r\n    } catch (error) {\r\n      alert(error instanceof Error ? error.message : 'We could not create your account.');\r\n      submitButton.disabled = false;\r\n      submitButton.textContent = originalText;\r\n    }\r\n  }, true);\r\n"]} />
    </>
  );
}
