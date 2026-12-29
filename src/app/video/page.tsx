import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("video");
}

export default function VideoPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\nbody{display:flex;flex-direction:column;height:100dvh;overflow:hidden}\r\nheader{flex-shrink:0}\r\n.video-layout{display:flex;flex:1;overflow:hidden}\r\n.video-sidebar{width:260px;border-right:1px solid var(--line);display:flex;flex-direction:column;overflow-y:auto;flex-shrink:0}\r\n.sidebar-section{padding:16px;border-bottom:1px solid var(--line)}\r\n.sidebar-section h3{font-size:12px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px}\r\n.room-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;cursor:pointer;transition:background .15s;font-size:14px}\r\n.room-item:hover{background:var(--line)}\r\n.room-item.active{background:var(--line)}\r\n.room-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}\r\n.room-dot.live{background:#1a9e5c;box-shadow:0 0 0 3px #1a9e5c33}\r\n.room-dot.empty{background:var(--line)}\r\n.room-name{font-weight:600}\r\n.room-count{font-size:12px;color:var(--mute);margin-left:auto}\r\n.new-room-btn{width:100%;margin-top:8px;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;font-size:14px;font-weight:600;color:#094886;cursor:pointer;border:1px dashed #094886;background:transparent;transition:background .15s}\r\n.new-room-btn:hover{background:#eef2ff}\r\n.new-room-btn svg{width:15px;height:15px;stroke:#094886}\r\n.video-main{flex:1;display:flex;flex-direction:column;background:#0d0d1a;overflow:hidden}\r\n.video-grid{flex:1;display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,1fr);gap:4px;padding:4px;overflow:hidden}\r\n.video-tile{background:#1a1a2e;border-radius:12px;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden}\r\n.video-tile.you{border:2px solid #094886}\r\n.participant-avatar{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:26px;color:#fff}\r\n.participant-name{position:absolute;bottom:12px;left:12px;font-size:13px;font-weight:600;color:#fff;background:#0008;padding:4px 10px;border-radius:99px}\r\n.muted-icon{position:absolute;top:12px;right:12px;background:#e03030;border-radius:50%;width:26px;height:26px;display:grid;place-items:center}\r\n.muted-icon svg{width:13px;height:13px;stroke:#fff}\r\n.video-controls{padding:16px 24px;display:flex;align-items:center;justify-content:center;gap:14px;background:#0d0d1a;flex-shrink:0}\r\n.ctrl-btn{width:50px;height:50px;border-radius:50%;border:none;display:grid;place-items:center;cursor:pointer;transition:transform .15s,background .15s;background:#1e1e3a}\r\n.ctrl-btn svg{width:20px;height:20px;stroke:#fff}\r\n.ctrl-btn:hover{transform:scale(1.08);background:#2a2a4a}\r\n.ctrl-btn.active{background:#094886}\r\n.ctrl-btn.end{background:#e03030}\r\n.ctrl-btn.end:hover{background:#c02020}\r\n.ctrl-label{font-size:11px;color:#8888aa;text-align:center;margin-top:4px}\r\n.ctrl-wrap{display:flex;flex-direction:column;align-items:center}\r\n.waiting-room{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;padding:40px;color:#fff}\r\n.waiting-room h2{font-size:26px;font-weight:800;color:#fff}\r\n.waiting-room p{color:#8888aa;max-width:36ch}\r\n.waiting-room .btn{margin-top:8px}\r\n@media(max-width:700px){.video-sidebar{display:none}.video-grid{grid-template-columns:1fr;grid-template-rows:repeat(4,1fr)}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <div className="video-layout">
        {"\r\n  "}
        <aside className="video-sidebar">
          {"\r\n    "}
          <div className="sidebar-section">
            {"\r\n      "}
            <h3>{"Live now"}</h3>
            {"\r\n      "}
            <div className="room-item active">
              {"\r\n        "}
              <div className="room-dot live"></div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <div className="room-name">{"Co-founder sync"}</div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="room-count">{"2"}</span>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="room-item">
              {"\r\n        "}
              <div className="room-dot live"></div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <div className="room-name">{"Investor Q&A"}</div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="room-count">{"5"}</span>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="room-item">
              {"\r\n        "}
              <div className="room-dot live"></div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <div className="room-name">{"Design review"}</div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <span className="room-count">{"3"}</span>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <div className="sidebar-section">
            {"\r\n      "}
            <h3>{"Scheduled"}</h3>
            {"\r\n      "}
            <div className="room-item">
              {"\r\n        "}
              <div className="room-dot empty"></div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <div className="room-name">{"Demo day prep"}</div>
                {"\r\n          "}
                <div style={{ fontSize: "12px", color: "var(--mute)" }}>{"Today 3:00 PM"}</div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="room-item">
              {"\r\n        "}
              <div className="room-dot empty"></div>
              {"\r\n        "}
              <div>
                {"\r\n          "}
                <div className="room-name">{"Weekly standup"}</div>
                {"\r\n          "}
                <div style={{ fontSize: "12px", color: "var(--mute)" }}>{"Tomorrow 9:00 AM"}</div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <button className="new-room-btn">
              {"\r\n        "}
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14"></path>
              </svg>
              {"\r\n        New room\r\n      "}
            </button>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </aside>
        {"\r\n\r\n  "}
        <div className="video-main" id="video-main">
          {"\r\n    "}
          {"\r\n    "}
          <div className="waiting-room" id="waiting-room">
            {"\r\n      "}
            <div style={{ fontSize: "52px" }}></div>
            {"\r\n      "}
            <h2>{"Video Rooms"}</h2>
            {"\r\n      "}
            <p style={{ color: "#8888aa", maxWidth: "36ch" }}>{"Start a new room or join one from the sidebar. No downloads needed for guests."}</p>
            {"\r\n      "}
            <button className="btn" id="join-demo-btn">{"Join demo room"}</button>
            {"\r\n      "}
            <p style={{ fontSize: "13px", color: "#8888aa" }}>{"This is a preview — real video requires WebRTC integration."}</p>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          {"\r\n    "}
          <div id="call-ui" style={{ display: "none", flexDirection: "column", flex: "1" }}>
            {"\r\n      "}
            <div className="video-grid">
              {"\r\n        "}
              <div className="video-tile you">
                {"\r\n          "}
                <div className="participant-avatar">{"Y"}</div>
                {"\r\n          "}
                <span className="participant-name">{"You"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="video-tile">
                {"\r\n          "}
                <div className="participant-avatar">{"AK"}</div>
                {"\r\n          "}
                <span className="participant-name">{"Amara K."}</span>
                {"\r\n          "}
                <div className="muted-icon">
                  <svg viewBox="0 0 24 24">
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
                    <path d="M17 16.95A7 7 0 0 1 5 12v-2M19 12v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="video-tile">
                {"\r\n          "}
                <div className="participant-avatar">{"JO"}</div>
                {"\r\n          "}
                <span className="participant-name">{"James O."}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="video-tile" style={{ border: "2px dashed #ffffff22", background: "#111128" }}>
                {"\r\n          "}
                <span style={{ color: "#8888aa", fontSize: "14px" }}>{"Empty seat"}</span>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <div className="video-controls">
              {"\r\n        "}
              <div className="ctrl-wrap">
                {"\r\n          "}
                <button className="ctrl-btn active" id="mic-btn" title="Mute">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                </button>
                {"\r\n          "}
                <span className="ctrl-label">{"Mute"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="ctrl-wrap">
                {"\r\n          "}
                <button className="ctrl-btn active" id="cam-btn" title="Camera">
                  <svg viewBox="0 0 24 24">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2"></rect>
                  </svg>
                </button>
                {"\r\n          "}
                <span className="ctrl-label">{"Camera"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="ctrl-wrap">
                {"\r\n          "}
                <button className="ctrl-btn" title="Share screen">
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                    <path d="M8 21h8M12 17v4"></path>
                  </svg>
                </button>
                {"\r\n          "}
                <span className="ctrl-label">{"Share"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="ctrl-wrap">
                {"\r\n          "}
                <button className="ctrl-btn" title="Chat">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </button>
                {"\r\n          "}
                <span className="ctrl-label">{"Chat"}</span>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="ctrl-wrap">
                {"\r\n          "}
                <button className="ctrl-btn end" id="end-btn" title="End call">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
                {"\r\n          "}
                <span className="ctrl-label" style={{ color: "#e03030" }}>{"End"}</span>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </div>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="video.html" scripts={["\r\n  document.getElementById('join-demo-btn').addEventListener('click', () => {\r\n    document.getElementById('waiting-room').style.display = 'none';\r\n    const callUI = document.getElementById('call-ui');\r\n    callUI.style.display = 'flex';\r\n  });\r\n\r\n  document.getElementById('end-btn').addEventListener('click', () => {\r\n    document.getElementById('call-ui').style.display = 'none';\r\n    document.getElementById('waiting-room').style.display = 'flex';\r\n  });\r\n\r\n  ['mic-btn', 'cam-btn'].forEach(id => {\r\n    document.getElementById(id).addEventListener('click', e => {\r\n      e.currentTarget.classList.toggle('active');\r\n    });\r\n  });\r\n"]} />
    </>
  );
}
