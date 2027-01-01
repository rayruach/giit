"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

type AccountStatus = {
  accountsAvailable: boolean;
  emailVerificationAvailable: boolean;
};

export function AccountClient() {
  const router = useRouter();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [status, setStatus] = useState<AccountStatus | null>(null);
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/status")
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not check account setup.");
        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("accountsAvailable" in result) ||
          typeof result.accountsAvailable !== "boolean" ||
          !("emailVerificationAvailable" in result) ||
          typeof result.emailVerificationAvailable !== "boolean"
        ) {
          throw new Error("Account setup returned an invalid response.");
        }
        if (active) {
          setStatus({
            accountsAvailable: result.accountsAvailable,
            emailVerificationAvailable: result.emailVerificationAvailable,
          });
        }
      })
      .catch(() => {
        if (active) setStatus({ accountsAvailable: false, emailVerificationAvailable: false });
      });

    return () => {
      active = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!status?.accountsAvailable || isSubmitting) return;
    if (mode === "sign-up" && !status.emailVerificationAvailable) {
      setMessage("Account email verification is not configured yet.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      const result =
        mode === "sign-up"
          ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
          : await authClient.signIn.email({ email: email.trim(), password });

      if (result.error) {
        setMessage(result.error.message || "We couldn't complete that request.");
      } else if (mode === "sign-up") {
        setMode("sign-in");
        setPassword("");
        setMessage("Account created. Check your email to verify it, then sign in.");
      } else {
        setMessage("Signed in. You can now check your class access.");
        router.push("/video");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We couldn't complete that request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function signOut() {
    setIsSubmitting(true);
    setMessage("");
    try {
      const result = await authClient.signOut();
      if (result.error) {
        setMessage(result.error.message || "Could not sign out.");
        return;
      }
      setMessage("You have signed out.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not sign out.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="account-page">
      <section className={`account-card${session ? " account-card-dashboard" : ""}`}>
        <p className="account-eyebrow">iResidency account</p>
        <h1>{session ? `Welcome, ${session.user.name}` : "Sign in to your iResidency account"}</h1>
        <p className="account-intro">
          {session
            ? "Your founder workspace brings your startup activity, learning and community access together."
            : "Your account gives you access to your assigned classes and their video rooms."}
        </p>

        {sessionPending || status === null ? (
          <p className="account-status" role="status">Checking account services…</p>
        ) : session ? (
          <div className="account-session">
            <div className="dashboard-topline">
              <p className="account-email">{session.user.email}</p>
              <div className="dashboard-actions">
                <Link className="btn" href="/build">Open startup journey</Link>
                {session.user.role === "admin" && <Link className="btn ghost" href="/admin/classes">Manage classes</Link>}
                <button className="btn ghost" type="button" onClick={signOut} disabled={isSubmitting}>
                  {isSubmitting ? "Signing out…" : "Sign out"}
                </button>
              </div>
            </div>
            <div className="dashboard-grid">
              <article>
                <span>01</span>
                <h2>My startups</h2>
                <p>Register a venture and track its stage from idea to growth.</p>
                <Link href="/build">Continue building →</Link>
              </article>
              <article>
                <span>02</span>
                <h2>Tasks & milestones</h2>
                <p>Turn the next founder action into a clear, measurable milestone.</p>
                <Link href="/build">View journey →</Link>
              </article>
              <article>
                <span>03</span>
                <h2>Team & mentors</h2>
                <p>Connect co-founders, talent and experienced advisers.</p>
                <Link href="/match">Find a match →</Link>
              </article>
              <article>
                <span>04</span>
                <h2>Funding</h2>
                <p>Review opportunities and keep applications separate from commitments.</p>
                <Link href="/funding">Explore funding →</Link>
              </article>
              <article>
                <span>05</span>
                <h2>Documents</h2>
                <p>Prepare pitch decks, plans, agreements and financial models.</p>
                <Link href="/tools">Open founder tools →</Link>
              </article>
              <article>
                <span>06</span>
                <h2>Learning & community</h2>
                <p>Join classes, events and communities relevant to your stage.</p>
                <Link href="/classes">Browse classes →</Link>
              </article>
            </div>
            <p className="dashboard-class-note">Class access is assigned by iResidency staff. Use your class code when entering a video room.</p>
            <Link className="btn ghost" href="/video">Go to video classes</Link>
          </div>
        ) : !status.accountsAvailable ? (
          <div className="account-notice" role="status">
            Account services are not configured yet. iResidency needs its database and authentication settings before members can sign in.
          </div>
        ) : (
          <>
            <div className="account-tabs" role="tablist" aria-label="Account action">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "sign-in"}
                className={mode === "sign-in" ? "selected" : ""}
                onClick={() => { setMode("sign-in"); setMessage(""); }}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "sign-up"}
                className={mode === "sign-up" ? "selected" : ""}
                onClick={() => { setMode("sign-up"); setMessage(""); }}
              >
                Create account
              </button>
            </div>
            {mode === "sign-up" && !status.emailVerificationAvailable ? (
              <div className="account-notice" role="status">
                Email verification is required before class access can be granted. Email delivery is not configured yet.
              </div>
            ) : (
              <form className="account-form" onSubmit={submit}>
                {mode === "sign-up" && (
                  <label>
                    Full name
                    <input
                      autoComplete="name"
                      maxLength={120}
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </label>
                )}
                <label>
                  Email address
                  <input
                    autoComplete="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <label>
                  Password
                  <input
                    autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
                    minLength={12}
                    type="password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  {mode === "sign-up" && <small>Use at least 12 characters.</small>}
                </label>
                <button className="btn" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Please wait…" : mode === "sign-up" ? "Create account" : "Sign in"}
                </button>
              </form>
            )}
          </>
        )}

        {message && <p className="account-status" role="status">{message}</p>}
        <p className="account-footer"><Link href="/video">Back to video classes</Link></p>
      </section>
    </main>
  );
}
