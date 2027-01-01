import { PageScripts } from "@/components/page-scripts";
import Link from "next/link";
import Image from "next/image";

import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("events");
}

export default function EventsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\r\n.search-dialog{margin:60px auto auto;width:min(540px,calc(100vw - 32px));border:1px solid var(--line);border-radius:20px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.search-dialog::backdrop{background:#00000055;backdrop-filter:blur(4px)}\r\n.search-header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}\r\n.search-label{display:flex;align-items:center;gap:10px;flex:1}\r\n.search-label svg{width:18px;height:18px;stroke:var(--mute);flex-shrink:0}\r\n.search-label input{border:none;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;width:100%;padding:0}\r\n.search-label input::placeholder{color:var(--mute)}\r\n.search-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}\r\n.search-close:hover{border-color:#094886;background:#eef2ff}\r\n.search-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.search-results{max-height:360px;overflow-y:auto;padding:8px}\r\n.search-results a{display:block;padding:11px 14px;border-radius:12px;font-size:14px;color:var(--ink);transition:background .15s;border-bottom:none}\r\n.search-results a:hover{background:var(--bg);color:#094886}\r\n\n\r\n.login-dialog{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.login-dialog::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.login-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0}\r\n.login-brand img{display:block}\r\n.login-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.login-close:hover{border-color:#094886}\r\n.login-close svg{width:16px;height:16px;stroke:var(--ink)}\r\n.login-title{font-size:22px;font-weight:800;padding:20px 24px 4px}\r\n.login-sub{color:var(--mute);font-size:14px;padding:0 24px 20px;border-bottom:1px solid var(--line)}\r\n.login-form{padding:20px 24px;display:grid;gap:14px}\r\n.login-label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.login-label input{margin-top:0;font-size:15px}\r\n.login-pw-wrap{position:relative}\r\n.login-pw-wrap input{padding-right:46px}\r\n.login-pw-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;display:grid;place-items:center}\r\n.login-pw-toggle svg{width:18px;height:18px;stroke:var(--mute)}\r\n.login-forgot{text-align:right;font-size:13px;margin-top:-6px}\r\n.login-forgot a{color:#094886}\r\n.login-divider{display:flex;align-items:center;gap:12px;padding:0 24px;color:var(--mute);font-size:13px}\r\n.login-divider::before,.login-divider::after{content:\"\";flex:1;height:1px;background:var(--line)}\r\n.login-register{padding:12px 24px 24px;display:grid;gap:10px}\r\n.login-register p{font-size:14px;color:var(--mute);text-align:center}\r\n\n\r\n/* Create event card (story style) */\r\n.events-top{margin-bottom:28px}\r\n.create-card{min-height:280px;background:var(--card);border:2px dashed var(--line);border-radius:20px;padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;transition:border-color .25s,background .25s;text-align:center;box-shadow:var(--shadow)}\r\n.create-card:hover{border-color:#094886;background:#f5f7ff}\r\n.create-ring{width:64px;height:64px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;position:relative;transition:border-color .25s}\r\n.create-card:hover .create-ring{border-color:#094886}\r\n.create-ring svg{width:26px;height:26px;stroke:var(--mute)}\r\n.create-plus{width:22px;height:22px;border-radius:50%;background:#094886;display:grid;place-items:center;position:absolute;bottom:-2px;right:-2px}\r\n.create-plus svg{width:11px;height:11px;stroke:#fff;stroke-width:3}\r\n.create-card strong{font-size:15px;font-weight:800}\r\n.create-card p{font-size:13px;color:var(--mute);max-width:18ch}\r\n\r\n/* Filters */\r\n.ev-filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px}\r\n.ev-filter{border:1px solid var(--line);background:var(--card);color:var(--mute);border-radius:99px;padding:7px 16px;font:600 13px Sora,system-ui,sans-serif;cursor:pointer;transition:all .2s}\r\n.ev-filter:hover,.ev-filter.active{background:#094886;color:#fff;border-color:#094886}\r\n\r\n/* Event cards */\r\n.ev-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}\r\n.ev-card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;transition:transform .3s,box-shadow .3s;box-shadow:var(--shadow)}\r\n.ev-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}\r\n.ev-body{padding:22px;display:flex;flex-direction:column;gap:12px;flex:1}\r\n.ev-date-row{display:flex;align-items:center;gap:10px}\r\n.ev-date-box{background:#eef2ff;color:#094886;border-radius:10px;padding:6px 12px;text-align:center;flex-shrink:0}\r\n.ev-date-box .day{font-size:20px;font-weight:800;line-height:1}\r\n.ev-date-box .mon{font-size:11px;font-weight:700;text-transform:uppercase}\r\n.ev-time{font-size:13px;color:var(--mute)}\r\n.ev-tag{font-size:11px;font-weight:700;padding:2px 9px;border-radius:99px;background:#eef2ff;color:#094886;width:fit-content}\r\n.ev-title{font-size:17px;font-weight:800;line-height:1.3}\r\n.ev-desc{font-size:13px;color:var(--mute);line-height:1.6;flex:1}\r\n.ev-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mute)}\r\n.ev-meta svg{width:14px;height:14px;stroke:var(--mute);flex-shrink:0}\r\n.ev-footer{display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid var(--line);gap:10px;flex-wrap:wrap}\r\n.ev-attendees{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mute)}\r\n.av-stack{display:flex}\r\n.av-stack span{width:26px;height:26px;border-radius:50%;border:2px solid var(--card);display:grid;place-items:center;font-size:9px;font-weight:800;color:var(--ink);background:var(--bg);margin-left:-8px}\r\n.av-stack span:first-child{margin-left:0}\r\n\r\n/* Create event modal */\r\n.create-modal{margin:auto;width:min(560px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden;max-height:calc(100dvh - 32px)}\r\n.create-modal[open]{display:flex;flex-direction:column}\r\ndialog:not([open]){display:none}\r\n.create-modal::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n.modal-head{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid var(--line);flex-shrink:0}\r\n.modal-head h3{font-size:18px;font-weight:800}\r\n.modal-close{background:none;border:1px solid var(--line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;transition:border-color .2s}\r\n.modal-close:hover{border-color:#094886}\r\n.modal-close svg{width:15px;height:15px;stroke:var(--ink)}\r\n.modal-body{padding:24px;overflow-y:auto;display:grid;gap:16px;flex:1}\r\n.modal-body label{display:grid;gap:5px;font-size:13px;font-weight:600}\r\n.modal-body label input,.modal-body label select,.modal-body label textarea{margin-top:0;font-size:15px}\r\n.modal-foot{padding:16px 24px;border-top:1px solid var(--line);display:flex;gap:12px;justify-content:flex-end;flex-shrink:0}\r\n.field-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}\r\n\r\n/* Attend modal */\r\n.attend-modal{margin:60px auto auto;width:min(420px,calc(100vw - 32px));border:1px solid var(--line);border-radius:24px;padding:0;background:var(--card);color:var(--ink);overflow:hidden}\r\n.attend-modal::backdrop{background:#00000066;backdrop-filter:blur(4px)}\r\n\r\n@media(max-width:820px){\r\n  .events-top{grid-template-columns:1fr}\r\n  .create-card{min-height:220px}\r\n  .field-row{grid-template-columns:1fr}\r\n}\r\n" }} />
      {"\r\n\r\n\r\n\r\n\r\n\r\n\r\n"}
      {"\r\n"}
      <dialog className="create-modal" id="create-modal">
        {"\r\n  "}
        <div className="modal-head">
          {"\r\n    "}
          <h3>{"Create an event"}</h3>
          {"\r\n    "}
          <button type="button" className="modal-close" id="close-create" aria-label="Close create event modal">
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12"></path>
            </svg>
          </button>
          {"\r\n  "}
        </div>
        {"\r\n  "}
        <div className="modal-body">
          {"\r\n    "}
          <label>
            {"Event name"}
            <input required={true} placeholder="e.g. iResidency Demo Day — February 2026" />
          </label>
          {"\r\n    "}
          <label>
            {"Category\r\n      "}
            <select>
              {"\r\n        "}
              <option>{"Demo Day"}</option>
              {"\r\n        "}
              <option>{"Workshop"}</option>
              {"\r\n        "}
              <option>{"Meetup"}</option>
              {"\r\n        "}
              <option>{"Talk"}</option>
              {"\r\n        "}
              <option>{"Networking"}</option>
              {"\r\n        "}
              <option>{"Other"}</option>
              {"\r\n      "}
            </select>
            {"\r\n    "}
          </label>
          {"\r\n    "}
          <div className="field-row">
            {"\r\n      "}
            <label>
              {"Date"}
              <input type="date" required={true} />
            </label>
            {"\r\n      "}
            <label>
              {"Time"}
              <input type="time" required={true} />
            </label>
            {"\r\n    "}
          </div>
          {"\r\n    "}
          <label>
            {"Location"}
            <input placeholder="e.g. iResidency Hub, Nnewi or Online" />
          </label>
          {"\r\n    "}
          <label>
            {"Description"}
            <textarea rows={4} placeholder="What is this event about? Who should attend?"></textarea>
          </label>
          {"\r\n    "}
          <label>
            {"Max attendees"}
            <input type="number" min="1" placeholder="e.g. 50" />
          </label>
          {"\r\n  "}
        </div>
        {"\r\n  "}
        <div className="modal-foot">
          {"\r\n    "}
          <button type="button" className="btn ghost" id="cancel-create">{"Cancel"}</button>
          {"\r\n    "}
          <button type="button" className="btn" id="submit-create">{"Create event"}</button>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </dialog>
      {"\r\n\r\n"}
      {"\r\n"}
      <dialog className="attend-modal" id="attend-modal">
        {"\r\n  "}
        <div className="login-header">
          {"\r\n    "}
          <div className="login-brand">
            <Image src="/logo-main.png" alt="iResidency" width={72} height={26} />
          </div>
          {"\r\n    "}
          <form method="dialog" style={{ margin: "0" }}>
            {"\r\n      "}
            <button className="login-close">
              <svg viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </button>
            {"\r\n    "}
          </form>
          {"\r\n  "}
        </div>
        {"\r\n  "}
        <h2 className="login-title">{"Sign in to attend"}</h2>
        {"\r\n  "}
        <p className="login-sub">{"You need a iResidency account to register for events."}</p>
        {"\r\n  "}
        <form className="login-form" id="attend-login-form">
          {"\r\n    "}
          <label className="login-label">
            {"Email"}
            <input type="email" required={true} placeholder="you@example.com" />
          </label>
          {"\r\n    "}
          <label className="login-label">
            {"Password"}
            <input type="password" required={true} placeholder="Enter your password" />
          </label>
          {"\r\n    "}
          <button className="btn" type="submit" style={{ width: "100%" }}>{"Sign in & register"}</button>
          {"\r\n    "}
          <p role="status" id="attend-status"></p>
          {"\r\n  "}
        </form>
        {"\r\n  "}
        <div className="login-divider">
          <span>{"or"}</span>
        </div>
        {"\r\n  "}
        <div className="login-register">
          {"\r\n    "}
          <p>{"No account yet?"}</p>
          {"\r\n    "}
          <Link className="btn ghost" href="/build" style={{ width: "100%", textAlign: "center", display: "block" }}>{"Create your iResidency account"}</Link>
          {"\r\n  "}
        </div>
        {"\r\n"}
      </dialog>
      {"\r\n\r\n"}
      <main className="w">
        {"\r\n  "}
        <div className="page-hero">
          {"\r\n    "}
          <h1>{"Events"}</h1>
          {"\r\n    "}
          <p>{"Demo days, workshops, founder meetups and community gatherings — happening at iResidency hubs and online."}</p>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        <div className="events-top">
          {"\r\n    "}
          {"\r\n    "}
          <div>
            {"\r\n      "}
            <div className="ev-filters">
              {"\r\n        "}
              <button className="ev-filter active" data-filter="all">{"All events"}</button>
              {"\r\n        "}
              <button className="ev-filter" data-filter="demo">{"Demo Day"}</button>
              {"\r\n        "}
              <button className="ev-filter" data-filter="workshop">{"Workshop"}</button>
              {"\r\n        "}
              <button className="ev-filter" data-filter="meetup">{"Meetup"}</button>
              {"\r\n        "}
              <button className="ev-filter" data-filter="talk">{"Talk"}</button>
              {"\r\n      "}
            </div>
            {"\r\n    "}
          </div>
          {"\r\n  "}
        </div>
        {"\r\n\r\n  "}
        {"\r\n  "}
        <section className="section" style={{ marginTop: "0" }}>
          {"\r\n    "}
          <h2>{"Upcoming"}</h2>
          {"\r\n    "}
          <div className="ev-grid" id="ev-grid">
            {"\r\n\r\n      "}
            {"\r\n      "}
            <div className="create-card" id="open-create" role="button" tabIndex={0} aria-label="Create an event">
              {"\r\n        "}
              <div className="create-ring">
                {"\r\n          "}
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                  <path d="M16 2v4M8 2v4M3 10h18"></path>
                </svg>
                {"\r\n          "}
                <div className="create-plus">
                  <svg viewBox="0 0 14 14" fill="none">
                    <path d="M7 2v10M2 7h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"></path>
                  </svg>
                </div>
                {"\r\n        "}
              </div>
              {"\r\n        "}
              <strong>{"Create an event"}</strong>
              {"\r\n        "}
              <p>{"Host a workshop, demo day or community meetup"}</p>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="ev-card" data-type="demo">
              {"\r\n        "}
              <div className="ev-body">
                {"\r\n          "}
                <div className="ev-date-row">
                  {"\r\n            "}
                  <div className="ev-date-box">
                    <div className="day">{"15"}</div>
                    <div className="mon">{"Feb"}</div>
                  </div>
                  {"\r\n            "}
                  <div className="ev-time">{"2:00 PM · iResidency Hub, Nnewi"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="ev-tag">{"Demo Day"}</span>
                {"\r\n          "}
                <div className="ev-title">{"iResidency Demo Day — February 2026"}</div>
                {"\r\n          "}
                <p className="ev-desc">{"Five startups pitch live to a panel of investors. Feedback, connections and capital on the line. Open to all iResidency members and spectators."}</p>
                {"\r\n          "}
                <div className="ev-meta">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                  {"42 attending"}
                </div>
                {"\r\n          "}
                <div className="ev-footer">
                  {"\r\n            "}
                  <div className="ev-attendees">
                    {"\r\n              "}
                    <div className="av-stack">
                      {"\r\n                "}
                      <span>{"AK"}</span>
                      {"\r\n                "}
                      <span>{"TM"}</span>
                      {"\r\n                "}
                      <span>{"JO"}</span>
                      {"\r\n                "}
                      <span>{"NP"}</span>
                      {"\r\n              "}
                    </div>
                    {"\r\n              "}
                    <span>{"+38 others"}</span>
                    {"\r\n            "}
                  </div>
                  {"\r\n            "}
                  <button className="btn attend-btn" style={{ padding: "9px 18px", fontSize: "13px" }}>{"Attend"}</button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="ev-card" data-type="workshop">
              {"\r\n        "}
              <div className="ev-body">
                {"\r\n          "}
                <div className="ev-date-row">
                  {"\r\n            "}
                  <div className="ev-date-box">
                    <div className="day">{"22"}</div>
                    <div className="mon">{"Feb"}</div>
                  </div>
                  {"\r\n            "}
                  <div className="ev-time">{"10:00 AM · Online"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="ev-tag">{"Workshop"}</span>
                {"\r\n          "}
                <div className="ev-title">{"Pitch Workshop: Build a Deck That Wins"}</div>
                {"\r\n          "}
                <p className="ev-desc">{"A hands-on two-hour session for founders preparing for investor pitches. Bring your deck and leave with a sharper story."}</p>
                {"\r\n          "}
                <div className="ev-meta">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                  {"28 attending"}
                </div>
                {"\r\n          "}
                <div className="ev-footer">
                  {"\r\n            "}
                  <div className="ev-attendees">
                    {"\r\n              "}
                    <div className="av-stack">
                      {"\r\n                "}
                      <span>{"SA"}</span>
                      {"\r\n                "}
                      <span>{"KB"}</span>
                      {"\r\n                "}
                      <span>{"FP"}</span>
                      {"\r\n              "}
                    </div>
                    {"\r\n              "}
                    <span>{"+25 others"}</span>
                    {"\r\n            "}
                  </div>
                  {"\r\n            "}
                  <button className="btn attend-btn" style={{ padding: "9px 18px", fontSize: "13px" }}>{"Attend"}</button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="ev-card" data-type="meetup">
              {"\r\n        "}
              <div className="ev-body">
                {"\r\n          "}
                <div className="ev-date-row">
                  {"\r\n            "}
                  <div className="ev-date-box">
                    <div className="day">{"01"}</div>
                    <div className="mon">{"Mar"}</div>
                  </div>
                  {"\r\n            "}
                  <div className="ev-time">{"6:30 PM · iResidency Rooftop, Nnewi"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="ev-tag">{"Meetup"}</span>
                {"\r\n          "}
                <div className="ev-title">{"Founder Drinks — March Edition"}</div>
                {"\r\n          "}
                <p className="ev-desc">{"An informal evening for founders and builders to connect, share what they're working on and meet people worth knowing."}</p>
                {"\r\n          "}
                <div className="ev-meta">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                  {"19 attending"}
                </div>
                {"\r\n          "}
                <div className="ev-footer">
                  {"\r\n            "}
                  <div className="ev-attendees">
                    {"\r\n              "}
                    <div className="av-stack">
                      {"\r\n                "}
                      <span>{"AK"}</span>
                      {"\r\n                "}
                      <span>{"NP"}</span>
                      {"\r\n              "}
                    </div>
                    {"\r\n              "}
                    <span>{"+17 others"}</span>
                    {"\r\n            "}
                  </div>
                  {"\r\n            "}
                  <button className="btn attend-btn" style={{ padding: "9px 18px", fontSize: "13px" }}>{"Attend"}</button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n      "}
            <div className="ev-card" data-type="talk">
              {"\r\n        "}
              <div className="ev-body">
                {"\r\n          "}
                <div className="ev-date-row">
                  {"\r\n            "}
                  <div className="ev-date-box">
                    <div className="day">{"08"}</div>
                    <div className="mon">{"Mar"}</div>
                  </div>
                  {"\r\n            "}
                  <div className="ev-time">{"3:00 PM · iResidency Hub, Enugu"}</div>
                  {"\r\n          "}
                </div>
                {"\r\n          "}
                <span className="ev-tag">{"Talk"}</span>
                {"\r\n          "}
                <div className="ev-title">{"From Zero to Revenue: Lessons from iResidency Founders"}</div>
                {"\r\n          "}
                <p className="ev-desc">{"Three iResidency founders share what it actually takes to get from idea to paying customers — honest, unfiltered, practical."}</p>
                {"\r\n          "}
                <div className="ev-meta">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                  {"35 attending"}
                </div>
                {"\r\n          "}
                <div className="ev-footer">
                  {"\r\n            "}
                  <div className="ev-attendees">
                    {"\r\n              "}
                    <div className="av-stack">
                      {"\r\n                "}
                      <span>{"TM"}</span>
                      {"\r\n                "}
                      <span>{"JO"}</span>
                      {"\r\n                "}
                      <span>{"SA"}</span>
                      {"\r\n              "}
                    </div>
                    {"\r\n              "}
                    <span>{"+32 others"}</span>
                    {"\r\n            "}
                  </div>
                  {"\r\n            "}
                  <button className="btn attend-btn" style={{ padding: "9px 18px", fontSize: "13px" }}>{"Attend"}</button>
                  {"\r\n          "}
                </div>
                {"\r\n        "}
              </div>
              {"\r\n      "}
            </div>
            {"\r\n\r\n    "}
          </div>
          {"\r\n  "}
        </section>
        {"\r\n\r\n"}
      </main>
      {"\r\n\r\n\r\n\r\n\r\n\r\n"}
      <PageScripts fileName="events.html" scripts={["\r\n  // Filters\r\n  document.querySelectorAll('.ev-filter').forEach(btn => {\r\n    btn.addEventListener('click', () => {\r\n      document.querySelectorAll('.ev-filter').forEach(b => b.classList.remove('active'));\r\n      btn.classList.add('active');\r\n      const f = btn.dataset.filter;\r\n      document.querySelectorAll('#ev-grid .ev-card').forEach(c => {\r\n        c.style.display = (f === 'all' || c.dataset.type === f) ? '' : 'none';\r\n      });\r\n    });\r\n  });\r\n\r\n  // Create event modal\r\n  const createModal = document.getElementById('create-modal');\r\n  if (createModal.open) createModal.close();\r\n  const openCreate = document.getElementById('open-create');\r\n  const openCreateModal = () => {\r\n    if (createModal.open) return;\r\n    if (typeof createModal.showModal === 'function') {\r\n      createModal.showModal();\r\n    } else {\r\n      createModal.setAttribute('open', '');\r\n    }\r\n  };\r\n  openCreate.addEventListener('click', openCreateModal);\r\n  openCreate.addEventListener('keydown', e => {\r\n    if (e.key === 'Enter' || e.key === ' ') {\r\n      e.preventDefault();\r\n      openCreateModal();\r\n    }\r\n  });\r\n  document.getElementById('close-create').addEventListener('click', () => createModal.close());\r\n  document.getElementById('cancel-create').addEventListener('click', () => createModal.close());\r\n  createModal.addEventListener('click', e => {\r\n    if (e.target === createModal) createModal.close();\r\n  });\r\n  document.getElementById('submit-create').addEventListener('click', () => {\r\n    createModal.close();\r\n    alert('This is a preview — your event was not saved.');\r\n  });\r\n\r\n  // Attend buttons → login prompt\r\n  const attendModal = document.getElementById('attend-modal');\r\n  if (attendModal.open) attendModal.close();\r\n  document.querySelectorAll('.attend-btn').forEach(btn => {\r\n    btn.addEventListener('click', () => attendModal.showModal());\r\n  });\r\n  document.getElementById('attend-login-form').addEventListener('submit', e => {\r\n    e.preventDefault();\r\n    document.getElementById('attend-status').textContent = 'This is a preview — login is not connected yet.';\r\n  });\r\n\r\n  // Login modal\r\n  const loginForm = document.getElementById('login-form');\r\n  if (loginForm) {\r\n    loginForm.addEventListener('submit', e => {\r\n      e.preventDefault();\r\n      document.getElementById('login-status').textContent = 'Login is not connected yet — this is a preview.';\r\n    });\r\n  }\r\n  const pwToggle = document.getElementById('pw-toggle');\r\n  const pwInput = document.getElementById('login-pw');\r\n  if (pwToggle && pwInput) {\r\n    pwToggle.addEventListener('click', () => {\r\n      const show = pwInput.type === 'password';\r\n      pwInput.type = show ? 'text' : 'password';\r\n      document.getElementById('eye-open').style.display = show ? 'none' : '';\r\n      document.getElementById('eye-shut').style.display = show ? '' : 'none';\r\n    });\r\n  }\r\n"]} />
    </>
  );
}
