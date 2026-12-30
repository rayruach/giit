"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";

type AdminClass = {
  id: string;
  name: string;
  active: boolean;
  memberCount: number;
};

type ClassMember = {
  id: string;
  name: string;
  email: string;
  active: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function readError(response: Response, fallback: string) {
  const result: unknown = await response.json().catch(() => null);
  return isRecord(result) && typeof result.error === "string" ? result.error : fallback;
}

export function AdminClassesClient() {
  const [classes, setClasses] = useState<AdminClass[]>([]);
  const [members, setMembers] = useState<Record<string, ClassMember[]>>({});
  const [className, setClassName] = useState("");
  const [enrollmentEmails, setEnrollmentEmails] = useState<Record<string, string>>({});
  const [newCode, setNewCode] = useState<{ name: string; code: string } | null>(null);
  const [status, setStatus] = useState("Loading staff tools…");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadClasses = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/classes");
      if (!response.ok) throw new Error(await readError(response, "Could not load classes."));
      const result: unknown = await response.json();
      if (!isRecord(result) || !Array.isArray(result.classes)) {
        throw new Error("Class list returned an invalid response.");
      }

      const loadedClasses = result.classes.filter(
        (item): item is AdminClass =>
          isRecord(item) &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          typeof item.active === "boolean" &&
          typeof item.memberCount === "number",
      );
      setClasses(loadedClasses);
      setStatus("");

      const memberResponses = await Promise.all(
        loadedClasses.map(async (item) => {
          const memberResponse = await fetch(`/api/admin/classes/${item.id}/members`);
          if (!memberResponse.ok) return [item.id, []] as const;
          const memberResult: unknown = await memberResponse.json();
          const rows =
            isRecord(memberResult) && Array.isArray(memberResult.members)
              ? memberResult.members.filter(
                  (member): member is ClassMember =>
                    isRecord(member) &&
                    typeof member.id === "string" &&
                    typeof member.name === "string" &&
                    typeof member.email === "string" &&
                    typeof member.active === "boolean",
                )
              : [];
          return [item.id, rows] as const;
        }),
      );
      setMembers(Object.fromEntries(memberResponses));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not load staff tools.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadClasses();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadClasses]);

  async function createClass(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;
    setIsSaving(true);
    setStatus("");
    try {
      const response = await fetch("/api/admin/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: className.trim() }),
      });
      if (!response.ok) throw new Error(await readError(response, "Could not create class."));
      const result: unknown = await response.json();
      if (!isRecord(result) || !isRecord(result.class) || typeof result.class.name !== "string" || typeof result.classCode !== "string") {
        throw new Error("Class creation returned an invalid response.");
      }
      setNewCode({ name: result.class.name, code: result.classCode });
      setClassName("");
      await loadClasses();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not create class.");
    } finally {
      setIsSaving(false);
    }
  }

  async function assignMember(event: FormEvent<HTMLFormElement>, item: AdminClass) {
    event.preventDefault();
    const email = enrollmentEmails[item.id]?.trim();
    if (!email || isSaving) return;
    setIsSaving(true);
    setStatus("");
    try {
      const response = await fetch(`/api/admin/classes/${item.id}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error(await readError(response, "Could not assign this member."));
      setEnrollmentEmails((current) => ({ ...current, [item.id]: "" }));
      setStatus(`${email} was assigned to ${item.name}.`);
      await loadClasses();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not assign this member.");
    } finally {
      setIsSaving(false);
    }
  }

  async function removeMember(item: AdminClass, member: ClassMember) {
    if (isSaving) return;
    setIsSaving(true);
    setStatus("");
    try {
      const response = await fetch(`/api/admin/classes/${item.id}/members`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: member.email }),
      });
      if (!response.ok) throw new Error(await readError(response, "Could not remove this member."));
      setStatus(`${member.email} was removed from ${item.name}.`);
      await loadClasses();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not remove this member.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="admin-classes-page">
      <div className="admin-classes-heading">
        <div>
          <p className="video-eyebrow">GIIT staff</p>
          <h1>Class access</h1>
          <p>Create classes, assign verified accounts, and share each class code securely.</p>
        </div>
        <Link className="btn ghost" href="/video">Back to video rooms</Link>
      </div>

      <section className="admin-create-card">
        <div>
          <h2>Create a class</h2>
          <p>The class code is shown once when created. Store it securely and share it only with enrolled members.</p>
        </div>
        <form className="admin-create-form" onSubmit={createClass}>
          <label htmlFor="class-name">Class name</label>
          <div>
            <input
              id="class-name"
              maxLength={120}
              minLength={2}
              required
              value={className}
              onChange={(event) => setClassName(event.target.value)}
              placeholder="e.g. Product Design — Cohort 01"
            />
            <button className="btn" type="submit" disabled={isSaving}>
              {isSaving ? "Saving…" : "Create class"}
            </button>
          </div>
        </form>
        {newCode && (
          <div className="admin-class-code" role="status">
            <div>
              <strong>{newCode.name}</strong>
              <span>Copy this code now; it is not shown again.</span>
            </div>
            <code>{newCode.code}</code>
            <button
              type="button"
              className="btn ghost"
              onClick={() => void navigator.clipboard.writeText(newCode.code)}
            >
              Copy code
            </button>
          </div>
        )}
      </section>

      {status && <p className="admin-classes-status" role="status">{status}</p>}

      <section className="admin-class-list" aria-label="GIIT classes">
        {isLoading ? (
          <p className="admin-classes-status">Loading classes…</p>
        ) : classes.length === 0 ? (
          <p className="admin-classes-empty">No classes have been created yet.</p>
        ) : (
          classes.map((item) => (
            <article className="admin-class-card" key={item.id}>
              <div className="admin-class-card-head">
                <div>
                  <p className="admin-class-meta">{item.memberCount} active member{item.memberCount === 1 ? "" : "s"}</p>
                  <h2>{item.name}</h2>
                </div>
                <span className={item.active ? "admin-class-active" : "admin-class-inactive"}>
                  {item.active ? "Active" : "Inactive"}
                </span>
              </div>
              <form className="admin-enroll-form" onSubmit={(event) => void assignMember(event, item)}>
                <label htmlFor={`member-email-${item.id}`}>Assign a verified account</label>
                <div>
                  <input
                    id={`member-email-${item.id}`}
                    type="email"
                    required
                    value={enrollmentEmails[item.id] ?? ""}
                    onChange={(event) =>
                      setEnrollmentEmails((current) => ({ ...current, [item.id]: event.target.value }))
                    }
                    placeholder="member@example.com"
                  />
                  <button className="btn" type="submit" disabled={isSaving || !item.active}>
                    Assign member
                  </button>
                </div>
              </form>
              <ul className="admin-member-list">
                {(members[item.id] ?? []).filter((member) => member.active).map((member) => (
                  <li key={member.id}>
                    <span><strong>{member.name}</strong><small>{member.email}</small></span>
                    <button type="button" onClick={() => void removeMember(item, member)} disabled={isSaving}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
