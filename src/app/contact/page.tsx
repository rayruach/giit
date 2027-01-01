import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("contact");
}

export default function ContactPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Contact us"}</h1>
          {"\r\n    "}
          <p>{"Questions, partnerships or just want to visit the hub? Reach out below."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}>
          {"\r\n    "}
          <section className="section" style={{ marginTop: "0" }}>
            {"\r\n      "}
            <h2>{"Send a message"}</h2>
            {"\r\n      "}
            <form className="demo" style={{ marginTop: "20px" }}>
              {"\r\n        "}
              <label>
                {"Name"}
                <input required={true} autoComplete="name" />
              </label>
              {"\r\n        "}
              <label>
                {"Email"}
                <input type="email" required={true} autoComplete="email" />
              </label>
              {"\r\n        "}
              <label>
                {"Subject"}
                <input required={true} />
              </label>
              {"\r\n        "}
              <label>
                {"Message"}
                <textarea rows={5} required={true}></textarea>
              </label>
              {"\r\n        "}
              <button className="btn">{"Send message"}</button>
              {"\r\n        "}
              <p role="status"></p>
              {"\r\n      "}
            </form>
            {"\r\n    "}
          </section>
          {"\r\n\r\n    "}
          <section className="section" style={{ marginTop: "0" }}>
            {"\r\n      "}
            <h2>{"Get in touch directly"}</h2>
            {"\r\n      "}
            <div style={{ display: "grid", gap: "24px", marginTop: "20px", color: "var(--mute)" }}>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <strong style={{ color: "var(--ink)", display: "block", marginBottom: "4px" }}>{"Email"}</strong>
                {"\r\n                          admin@iresidency.ng\r\n        "}
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <strong style={{ color: "var(--ink)", display: "block", marginBottom: "4px" }}>{"Phone"}</strong>
                {"\r\n          +234 810 760 4760\r\n        "}
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <strong style={{ color: "var(--ink)", display: "block", marginBottom: "4px" }}>{"Address"}</strong>
                {"\r\n          70 Old Onitsha Road, Nnewi, Anambra 453101\r\n        "}
              </div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <strong style={{ color: "var(--ink)", display: "block", marginBottom: "8px" }}>{"Office hours"}</strong>
                {"\r\n          Monday – Friday, 8am – 6pm\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </section>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="contact.html" scripts={[]} />
    </>
  );
}
