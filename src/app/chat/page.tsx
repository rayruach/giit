import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("chat");
}

export default function ChatPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\nbody{display:flex;flex-direction:column;height:100dvh;overflow:hidden}\r\nheader{flex-shrink:0}\r\n.chat-layout{display:flex;flex:1;overflow:hidden}\r\n.chat-sidebar{width:240px;border-right:1px solid var(--line);display:flex;flex-direction:column;padding:16px;gap:8px;overflow-y:auto;flex-shrink:0}\r\n.chat-sidebar h3{font-size:13px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.06em;padding:4px 8px}\r\n.chat-history-item{padding:10px 12px;border-radius:12px;font-size:13px;cursor:pointer;color:var(--mute);transition:background .15s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\r\n.chat-history-item:hover{background:var(--line)}\r\n.chat-history-item.active{background:var(--line);color:var(--ink);font-weight:600}\r\n.new-chat-btn{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;font-size:14px;font-weight:600;color:#094886;cursor:pointer;border:1px dashed #094886;background:transparent;transition:background .15s;margin-bottom:4px}\r\n.new-chat-btn:hover{background:#eef2ff}\r\n.new-chat-btn svg{width:16px;height:16px;stroke:#094886}\r\n.chat-main{flex:1;display:flex;flex-direction:column;overflow:hidden}\r\n.chat-messages{flex:1;overflow-y:auto;padding:24px;display:flex;flex-direction:column;gap:20px}\r\n.msg{display:flex;gap:12px;align-items:flex-start;max-width:760px}\r\n.msg.user{flex-direction:row-reverse;align-self:flex-end}\r\n.msg-avatar{width:34px;height:34px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-size:14px;font-weight:800;color:#fff}\r\n.msg-avatar.ai{background:#094886}\r\n.msg-avatar.user{background:#f05a28}\r\n.msg-bubble{padding:14px 18px;border-radius:18px;font-size:15px;line-height:1.6;max-width:600px}\r\n.msg.ai .msg-bubble{background:var(--card);border:1px solid var(--line);border-top-left-radius:4px}\r\n.msg.user .msg-bubble{background:#094886;color:#fff;border-top-right-radius:4px}\r\n.msg-bubble p{margin:0}\r\n.msg-bubble p+p{margin-top:10px}\r\n.msg-bubble code{background:var(--bg);padding:2px 6px;border-radius:6px;font-size:13px;font-family:monospace}\r\n.msg.user .msg-bubble code{background:#1a38b0;color:#fff}\r\n.chat-input-wrap{padding:16px 24px;border-top:1px solid var(--line);flex-shrink:0}\r\n.chat-input-row{display:flex;gap:10px;align-items:flex-end;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:10px 14px;transition:border-color .2s}\r\n.chat-input-row:focus-within{border-color:#094886}\r\n.chat-input-row textarea{flex:1;border:none;background:transparent;resize:none;font:inherit;color:var(--ink);font-size:15px;line-height:1.5;max-height:160px;outline:none;padding:4px 0}\r\n.send-btn{width:38px;height:38px;border-radius:50%;background:#094886;border:none;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:transform .15s,opacity .15s}\r\n.send-btn:hover{transform:scale(1.08)}\r\n.send-btn:disabled{opacity:.4;cursor:default;transform:none}\r\n.send-btn svg{width:17px;height:17px;stroke:#fff}\r\n.chat-hint{font-size:12px;color:var(--mute);text-align:center;margin-top:8px}\r\n.empty-state{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:40px;text-align:center}\r\n.empty-state .big-icon{font-size:52px}\r\n.empty-state h2{font-size:22px}\r\n.empty-state p{color:var(--mute);max-width:36ch;font-size:15px}\r\n.suggestions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:8px}\r\n.suggestion{border:1px solid var(--line);border-radius:99px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;background:var(--card);transition:border-color .2s,background .2s}\r\n.suggestion:hover{border-color:#094886;background:#eef2ff;color:#094886}\r\n@media(max-width:700px){.chat-sidebar{display:none}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <div className="chat-layout">
        {"\r\n  "}
        <aside className="chat-sidebar">
          {"\r\n    "}
          <button className="new-chat-btn" id="new-chat">
            {"\r\n      "}
            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14"></path>
            </svg>
            {"\r\n      New chat\r\n    "}
          </button>
          {"\r\n    "}
          <h3>{"Recent"}</h3>
          {"\r\n    "}
          <div className="chat-history-item active">{"Pitch deck feedback"}</div>
          {"\r\n    "}
          <div className="chat-history-item">{"Co-founder agreement"}</div>
          {"\r\n    "}
          <div className="chat-history-item">{"Landing page copy"}</div>
          {"\r\n    "}
          <div className="chat-history-item">{"Funding strategy"}</div>
          {"\r\n    "}
          <div className="chat-history-item">{"Product roadmap help"}</div>
          {"\r\n  "}
        </aside>
        {"\r\n\r\n  "}
        <div className="chat-main">
          {"\r\n    "}
          <div className="chat-messages" id="messages">
            {"\r\n      "}
            <div className="empty-state" id="empty-state">
              {"\r\n        "}
              <div className="big-icon"></div>
              {"\r\n        "}
              <h2>{"Go Invent AI Assistant"}</h2>
              {"\r\n        "}
              <p>{"Ask me anything about building your startup, writing copy, reviewing your pitch or finding co-founders."}</p>
              {"\r\n        "}
              <div className="suggestions">
                {"\r\n          "}
                <button className="suggestion" data-msg="Help me write a one-paragraph pitch for my startup idea.">{"Write my pitch"}</button>
                {"\r\n          "}
                <button className="suggestion" data-msg="What should I include in a co-founder agreement?">{"Co-founder agreement"}</button>
                {"\r\n          "}
                <button className="suggestion" data-msg="Review my landing page and suggest improvements.">{"Review my landing page"}</button>
                {"\r\n          "}
                <button className="suggestion" data-msg="What are the best ways to find early customers?">{"Find early customers"}</button>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n\r\n    "}
          <div className="chat-input-wrap">
            {"\r\n      "}
            <div className="chat-input-row">
              {"\r\n        "}
              <textarea id="chat-input" placeholder="Ask anything…" rows={1}></textarea>
              {"\r\n        "}
              <button className="send-btn" id="send-btn" disabled={true}>
                {"\r\n          "}
                <svg viewBox="0 0 24 24">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"></path>
                </svg>
                {"\r\n        "}
              </button>
              {"\r\n      "}
            </div>
            {"\r\n      "}
            <p className="chat-hint">{"This is a preview — responses are simulated. Connect a real AI API to go live."}</p>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </div>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="chat.html" scripts={["\r\nconst input = document.getElementById('chat-input');\r\nconst sendBtn = document.getElementById('send-btn');\r\nconst messages = document.getElementById('messages');\r\nconst emptyState = document.getElementById('empty-state');\r\n\r\nconst demoReplies = [\r\n  \"Great question! As a Go Invent founder, the first step is to validate your idea with at least 10 potential customers before writing a single line of code. Talk to people, not just your friends.\",\r\n  \"For a co-founder agreement, make sure to cover equity split, vesting schedules (4 years with a 1-year cliff is standard), roles and responsibilities, and what happens if someone leaves.\",\r\n  \"Your landing page should answer three questions in the first 5 seconds: What is it? Who is it for? What do I do next? Everything else is secondary.\",\r\n  \"Early customers are most reliably found by going where your target user already hangs out — communities, forums, LinkedIn groups — and offering to solve their problem personally before scaling.\",\r\n  \"A good pitch has: the problem (1 sentence), your solution (1 sentence), who it's for (1 sentence), why now, and what you're asking for. Keep it under 90 seconds.\",\r\n];\r\nlet replyIndex = 0;\r\n\r\nfunction addMessage(text, role) {\r\n  emptyState.style.display = 'none';\r\n  const msg = document.createElement('div');\r\n  msg.className = `msg ${role}`;\r\n  const initials = role === 'ai' ? '' : 'You';\r\n  msg.innerHTML = `\r\n    <div class=\"msg-avatar ${role}\">${role === 'ai' ? '' : 'Y'}</div>\r\n    <div class=\"msg-bubble\"><p>${text}</p></div>\r\n  `;\r\n  messages.appendChild(msg);\r\n  messages.scrollTop = messages.scrollHeight;\r\n}\r\n\r\nfunction sendMessage(text) {\r\n  if (!text.trim()) return;\r\n  addMessage(text, 'user');\r\n  input.value = '';\r\n  input.style.height = 'auto';\r\n  sendBtn.disabled = true;\r\n  setTimeout(() => {\r\n    addMessage(demoReplies[replyIndex % demoReplies.length], 'ai');\r\n    replyIndex++;\r\n  }, 900);\r\n}\r\n\r\ninput.addEventListener('input', () => {\r\n  sendBtn.disabled = !input.value.trim();\r\n  input.style.height = 'auto';\r\n  input.style.height = Math.min(input.scrollHeight, 160) + 'px';\r\n});\r\ninput.addEventListener('keydown', e => {\r\n  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input.value); }\r\n});\r\nsendBtn.addEventListener('click', () => sendMessage(input.value));\r\n\r\ndocument.querySelectorAll('.suggestion').forEach(s =>\r\n  s.addEventListener('click', () => sendMessage(s.dataset.msg))\r\n);\r\ndocument.getElementById('new-chat').addEventListener('click', () => {\r\n  messages.innerHTML = '';\r\n  messages.appendChild(emptyState);\r\n  emptyState.style.display = 'flex';\r\n  replyIndex = 0;\r\n});\r\n"]} />
    </>
  );
}
