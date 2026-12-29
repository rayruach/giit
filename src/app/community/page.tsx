import { PageScripts } from "@/components/page-scripts";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("community");
}

export default function CommunityPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.community-layout{display:grid;grid-template-columns:1fr 300px;gap:40px;align-items:start;margin-top:10px}\r\n.post-feed{display:grid;gap:16px}\r\n.post-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:24px;transition:border-color .2s}\r\n.post-card:hover{border-color:#094886}\r\n.post-header{display:flex;gap:12px;align-items:center;margin-bottom:14px}\r\n.post-avatar{width:42px;height:42px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-weight:800;font-size:15px;color:#fff}\r\n.post-author{font-weight:700;font-size:15px}\r\n.post-meta{font-size:12px;color:var(--mute);margin-top:2px}\r\n.post-category{display:inline-block;font-size:11px;font-weight:700;padding:2px 9px;border-radius:99px;margin-bottom:8px}\r\n.cat-discussion{background:#eef2ff;color:#094886}\r\n.cat-event{background:#e8faf0;color:#1a9e5c}\r\n.cat-spotlight{background:#fff4e5;color:#c97a00}\r\n.cat-question{background:#f0e8ff;color:#7c3aed}\r\n.post-title{font-size:17px;font-weight:800;margin-bottom:8px;line-height:1.3}\r\n.post-body{color:var(--mute);font-size:14px;line-height:1.6}\r\n.post-footer{display:flex;gap:16px;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}\r\n.post-action{display:flex;align-items:center;gap:5px;font-size:13px;color:var(--mute);cursor:pointer;background:none;border:none;font:inherit;transition:color .15s}\r\n.post-action:hover{color:#094886}\r\n.post-action svg{width:15px;height:15px}\r\n.compose-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:16px}\r\n.compose-row{display:flex;gap:12px;align-items:center}\r\n.compose-input{flex:1;border:1px solid var(--line);border-radius:99px;padding:11px 18px;font:inherit;color:var(--ink);background:var(--bg);font-size:14px;cursor:pointer}\r\n.compose-input:focus{outline:3px solid #19b8ff}\r\n.sidebar-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:24px;margin-bottom:20px}\r\n.sidebar-card h3{font-size:16px;font-weight:800;margin-bottom:16px}\r\n.event-item{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line)}\r\n.event-item:last-child{border-bottom:none;padding-bottom:0}\r\n.event-date{background:#eef2ff;color:#094886;border-radius:10px;padding:6px 10px;text-align:center;flex-shrink:0;min-width:46px}\r\n.event-date .day{font-size:18px;font-weight:800;line-height:1}\r\n.event-date .mon{font-size:11px;font-weight:600;text-transform:uppercase}\r\n.event-name{font-size:14px;font-weight:700}\r\n.event-time{font-size:12px;color:var(--mute);margin-top:2px}\r\n.member-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)}\r\n.member-row:last-child{border-bottom:none}\r\n.member-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:12px;color:#fff;flex-shrink:0}\r\n.member-name{font-size:14px;font-weight:700}\r\n.member-role{font-size:12px;color:var(--mute)}\r\n@media(max-width:820px){.community-layout{grid-template-columns:1fr}}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Community"}</h1>
          {"\r\n    "}
          <p>{"Discussions, spotlights and questions from Go Invent It founders and members."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="community-layout">
          {"\r\n    "}
          <div>
            {"\r\n      "}
            <div className="compose-card">
              {"\r\n        "}
              <div className="compose-row">
                {"\r\n          "}
                <div className="post-avatar">{"Y"}</div>
                {"\r\n          "}
                <input className="compose-input" placeholder="Share something with the community…" readOnly={true} />
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="post-feed">
              {"\r\n\r\n        "}
              <div className="post-card">
                {"\r\n          "}
                <div className="post-header">
                  {"\r\n            "}
                  <div className="post-avatar">{"AK"}</div>
                  {"\r\n            "}
                  <div>
                    {"\r\n              "}
                    <div className="post-author">{"Amara Kone"}</div>
                    {"\r\n              "}
                    <div className="post-meta">{"Full-Stack Engineer · 2 hours ago"}</div>
                    {"\r\n            "}
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="post-category cat-discussion">{"Discussion"}</span>
                {"\r\n          "}
                <div className="post-title">{"What's your go-to stack for an MVP in 2025?"}</div>
                {"\r\n          "}
                <p className="post-body">{"I've been seeing a lot of people go Next.js + Supabase + Vercel. Curious what others here are using. Especially for founders who aren't primarily engineers — what made the most sense to get something live fast?"}</p>
                {"\r\n          "}
                <div className="post-footer">
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    {"14"}
                  </button>
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    {"8 replies"}
                  </button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="post-card">
                {"\r\n          "}
                <div className="post-header">
                  {"\r\n            "}
                  <div className="post-avatar">{"JO"}</div>
                  {"\r\n            "}
                  <div>
                    {"\r\n              "}
                    <div className="post-author">{"James Osei"}</div>
                    {"\r\n              "}
                    <div className="post-meta">{"Growth Marketer · Yesterday"}</div>
                    {"\r\n            "}
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="post-category cat-event">{"Event"}</span>
                {"\r\n          "}
                <div className="post-title">{"Demo Day is on 15 Feb — register now"}</div>
                {"\r\n          "}
                <p className="post-body">{"Go Invent It's first demo day of 2026 is coming up. Five startups will pitch to a panel of investors and community members. If you want to pitch, fill in the interest form by Friday. Spectators are also welcome — it's free."}</p>
                {"\r\n          "}
                <div className="post-footer">
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    {"31"}
                  </button>
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    {"12 replies"}
                  </button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="post-card">
                {"\r\n          "}
                <div className="post-header">
                  {"\r\n            "}
                  <div className="post-avatar">{"NP"}</div>
                  {"\r\n            "}
                  <div>
                    {"\r\n              "}
                    <div className="post-author">{"Nadia Patel"}</div>
                    {"\r\n              "}
                    <div className="post-meta">{"Data Scientist · 3 days ago"}</div>
                    {"\r\n            "}
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="post-category cat-spotlight">{"Spotlight"}</span>
                {"\r\n          "}
                <div className="post-title">{"We hit 500 paying customers — here's what worked"}</div>
                {"\r\n          "}
                <p className="post-body">{"Six months ago DataVault had zero revenue. Today we passed 500 paying customers. The single biggest thing that worked: talking to churned users. Every conversation gave us something to fix. Happy to do an AMA if there's interest."}</p>
                {"\r\n          "}
                <div className="post-footer">
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    {"87"}
                  </button>
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    {"24 replies"}
                  </button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n\r\n        "}
              <div className="post-card">
                {"\r\n          "}
                <div className="post-header">
                  {"\r\n            "}
                  <div className="post-avatar">{"SA"}</div>
                  {"\r\n            "}
                  <div>
                    {"\r\n              "}
                    <div className="post-author">{"Sara Adjei"}</div>
                    {"\r\n              "}
                    <div className="post-meta">{"Operations Lead · 4 days ago"}</div>
                    {"\r\n            "}
                  </div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="post-category cat-question">{"Question"}</span>
                {"\r\n          "}
                <div className="post-title">{"Best tools for managing remote contractors?"}</div>
                {"\r\n          "}
                <p className="post-body">{"Our team is now fully remote across three time zones and I'm struggling to keep track of who's doing what. We're using Notion for docs but need something better for task tracking and payments. What's everyone using?"}</p>
                {"\r\n          "}
                <div className="post-footer">
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    {"19"}
                  </button>
                  {"\r\n            "}
                  <button className="post-action">
                    <svg viewBox="0 0 24 24">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    {"15 replies"}
                  </button>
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
              <h3>{"Upcoming events"}</h3>
              {"\r\n        "}
              <div className="event-item">
                {"\r\n          "}
                <div className="event-date">
                  <div className="day">{"15"}</div>
                  <div className="mon">{"Feb"}</div>
                </div>
                {"\r\n          "}
                <div>
                  <div className="event-name">{"Demo Day"}</div>
                  <div className="event-time">{"2:00 PM · Hub main hall"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="event-item">
                {"\r\n          "}
                <div className="event-date">
                  <div className="day">{"22"}</div>
                  <div className="mon">{"Feb"}</div>
                </div>
                {"\r\n          "}
                <div>
                  <div className="event-name">{"Founder Drinks"}</div>
                  <div className="event-time">{"6:30 PM · Rooftop"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="event-item">
                {"\r\n          "}
                <div className="event-date">
                  <div className="day">{"01"}</div>
                  <div className="mon">{"Mar"}</div>
                </div>
                {"\r\n          "}
                <div>
                  <div className="event-name">{"Pitch Workshop"}</div>
                  <div className="event-time">{"10:00 AM · Room B"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="sidebar-card">
              {"\r\n        "}
              <h3>{"New members"}</h3>
              {"\r\n        "}
              <div className="member-row">
                {"\r\n          "}
                <div className="member-av">{"AK"}</div>
                {"\r\n          "}
                <div>
                  <div className="member-name">{"Amara Kone"}</div>
                  <div className="member-role">{"Full-Stack Engineer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="member-row">
                {"\r\n          "}
                <div className="member-av">{"TM"}</div>
                {"\r\n          "}
                <div>
                  <div className="member-name">{"Tolu Mensah"}</div>
                  <div className="member-role">{"Product Designer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="member-row">
                {"\r\n          "}
                <div className="member-av">{"NP"}</div>
                {"\r\n          "}
                <div>
                  <div className="member-name">{"Nadia Patel"}</div>
                  <div className="member-role">{"Data Scientist"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <div className="member-row">
                {"\r\n          "}
                <div className="member-av">{"KB"}</div>
                {"\r\n          "}
                <div>
                  <div className="member-name">{"Kwame Boateng"}</div>
                  <div className="member-role">{"Mobile Engineer"}</div>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </aside>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="community.html" scripts={[]} />
    </>
  );
}
