import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("tools");
}

export default function ToolsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.tool-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;margin-top:10px}\r\n.tool-card{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s,border-color .25s}\r\n.tool-card:hover{transform:translateY(-5px);border-color:#094886}\r\n.tool-banner{height:160px;display:flex;align-items:center;justify-content:center;background:#eef2ff}\r\n.tool-banner.video{background:#e8faf0}\r\n.tool-banner svg{width:88px;height:88px}\r\n.tool-body{padding:28px;display:flex;flex-direction:column;gap:12px;flex:1}\r\n.tool-body h3{font-size:22px;font-weight:800}\r\n.tool-body p{color:var(--mute);font-size:15px;line-height:1.6;flex:1}\r\n.tool-body .btn{width:fit-content;margin-top:8px}\r\n.tool-tag{display:inline-block;align-self:flex-start;width:fit-content;font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;background:#eef2ff;color:#094886;margin-bottom:4px}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Tools"}</h1>
          {"\r\n    "}
          <p>{"Built-in tools for every Go Invent member — collaborate, communicate and build without leaving the platform."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="tool-grid">
          {"\r\n    "}
          <div className="tool-card">
            {"\r\n      "}
            <div className="tool-banner">
              {"\r\n        "}
              <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#094886" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {"\r\n          "}
                <rect x="8" y="12" width="48" height="32" rx="6"></rect>
                {"\r\n          "}
                <path d="M20 28h8M20 34h16"></path>
                {"\r\n          "}
                <circle cx="44" cy="28" r="6" fill="#c7d7ff" stroke="#094886"></circle>
                {"\r\n          "}
                <path d="M42 28l1.5 1.5L46 26"></path>
                {"\r\n          "}
                <path d="M32 44v6M24 50h16"></path>
                {"\r\n        "}
              </svg>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="tool-body">
              {"\r\n        "}
              <span className="tool-tag">{"AI"}</span>
              {"\r\n        "}
              <h3>{"AI Assistant"}</h3>
              {"\r\n        "}
              <p>{"Ask anything — brainstorm ideas, draft pitch decks, write code, review your business plan. Powered by a large language model and built right into Go Invent It."}</p>
              {"\r\n        "}
              <Link className="btn" href="/chat">{"Open AI Assistant"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <div className="tool-card">
            {"\r\n      "}
            <div className="tool-banner video">
              {"\r\n        "}
              <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#1a9e5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {"\r\n          "}
                <rect x="6" y="16" width="36" height="26" rx="5" fill="#e8faf0"></rect>
                {"\r\n          "}
                <path d="M42 24l14-8v24l-14-8"></path>
                {"\r\n          "}
                <circle cx="18" cy="29" r="6" fill="#b3f0d0"></circle>
                {"\r\n          "}
                <circle cx="30" cy="29" r="4" fill="#b3f0d0"></circle>
                {"\r\n        "}
              </svg>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="tool-body">
              {"\r\n        "}
              <span className="tool-tag">{"Video"}</span>
              {"\r\n        "}
              <h3>{"Video Rooms"}</h3>
              {"\r\n        "}
              <p>{"Start or join a video call instantly. Host team standups, co-founder check-ins, investor calls or community events — no downloads, no sign-ups for guests."}</p>
              {"\r\n        "}
              <Link className="btn" href="/video">{"Open Video Rooms"}</Link>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="tools.html" scripts={[]} />
    </>
  );
}
