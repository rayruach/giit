"use client";

import { useRef } from "react";

export function MatchApplyDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className="profile-card match-apply-card"
        type="button"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="match-apply-icon" aria-hidden="true">+</span>
        <strong>Apply for matching</strong>
        <span>Tell us about your idea and the skills you need in a co-founder.</span>
        <span className="match-apply-action">Start application →</span>
      </button>
      <dialog ref={dialog} className="match-apply-dialog">
        <button
          className="match-dialog-close"
          type="button"
          aria-label="Close application"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <p className="match-dialog-eyebrow">Co-founder matching</p>
        <h2>Apply for matching</h2>
        <p>Tell us what you are building and what you need.</p>
        <form className="match-dialog-form">
          <label>Your name<input required autoComplete="name" /></label>
          <label>Email<input type="email" required autoComplete="email" /></label>
          <label>Your main skill or role<input required placeholder="e.g. Engineer, marketer or designer" /></label>
          <label>Skills you need in a co-founder<textarea required rows={2} /></label>
          <label>Describe your idea<textarea required rows={2} /></label>
          <label>Stage<select><option>Idea</option><option>MVP</option><option>Early revenue</option></select></label>
          <button className="btn" type="submit">Submit application</button>
        </form>
      </dialog>
    </>
  );
}
