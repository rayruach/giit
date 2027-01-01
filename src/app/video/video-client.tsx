"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

type VideoClass = { id: string; name: string };
type RoomAccess = {
  token: string;
  appId: string;
  roomName: string;
  className: string;
  expiresAt: number;
};

type JitsiExternalApi = {
  addEventListener: (event: string, callback: () => void) => void;
  dispose: () => void;
};

declare global {
  interface Window {
    JitsiMeetExternalAPI?: new (
      domain: string,
      options: {
        roomName: string;
        jwt: string;
        parentNode: HTMLElement;
        width: string;
        height: string;
        userInfo: { displayName: string; email: string };
        configOverwrite: { prejoinPageEnabled: boolean };
        interfaceConfigOverwrite: { TOOLBAR_BUTTONS: string[] };
      },
    ) => JitsiExternalApi;
  }
}

function JaaSRoom({ access, onLeave }: { access: RoomAccess; onLeave: () => void }) {
  const [error, setError] = useState("");

  useEffect(() => {
    const container = document.getElementById("jaas-room-container");
    if (!container) return;

    let active = true;
    let api: JitsiExternalApi | null = null;
    const scriptUrl = `https://8x8.vc/${encodeURIComponent(access.appId)}/external_api.js`;

    function initialize() {
      if (!active || !window.JitsiMeetExternalAPI || !container) {
        setError("The video service did not load. Check your connection and try again.");
        return;
      }

      api = new window.JitsiMeetExternalAPI("8x8.vc", {
        roomName: access.roomName,
        jwt: access.token,
        parentNode: container,
        width: "100%",
        height: "100%",
        userInfo: { displayName: "", email: "" },
        configOverwrite: { prejoinPageEnabled: true },
        interfaceConfigOverwrite: {
          TOOLBAR_BUTTONS: [
            "microphone",
            "camera",
            "desktop",
            "chat",
            "raisehand",
            "tileview",
            "hangup",
          ],
        },
      });
      api.addEventListener("readyToClose", onLeave);
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${scriptUrl}"]`);
    if (window.JitsiMeetExternalAPI) {
      initialize();
    } else if (existing) {
      existing.addEventListener("load", initialize, { once: true });
      existing.addEventListener("error", () => setError("The video service did not load."), { once: true });
    } else {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = initialize;
      script.onerror = () => setError("The video service did not load.");
      document.head.appendChild(script);
    }

    return () => {
      active = false;
      api?.dispose();
    };
  }, [access, onLeave]);

  return (
    <div className="jaas-room">
      <div className="jaas-room-heading">
        <div>
          <p>LIVE CLASS</p>
          <h1>{access.className}</h1>
        </div>
        <button type="button" className="btn ghost" onClick={onLeave}>Leave room</button>
      </div>
      {error ? (
        <div className="video-room-error" role="alert">{error}</div>
      ) : (
        <div className="jaas-room-frame" id="jaas-room-container" />
      )}
    </div>
  );
}

export function VideoClient() {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [classes, setClasses] = useState<VideoClass[]>([]);
  const [classesLoading, setClassesLoading] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [classCode, setClassCode] = useState("");
  const [status, setStatus] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [roomAccess, setRoomAccess] = useState<RoomAccess | null>(null);

  useEffect(() => {
    if (!session) {
      return;
    }

    let active = true;
    const loadClasses = async () => {
      const response = await fetch("/api/video/classes");
      const result: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Could not load your classes.";
        throw new Error(errorMessage);
      }
      if (typeof result !== "object" || result === null || !("classes" in result) || !Array.isArray(result.classes)) {
        throw new Error("Class list returned an invalid response.");
      }
      if (active) {
        setClasses(result.classes.filter(
          (item): item is VideoClass =>
            typeof item === "object" &&
            item !== null &&
            "id" in item &&
            typeof item.id === "string" &&
            "name" in item &&
            typeof item.name === "string",
        ));
        setStatus("");
      }
    };

    void loadClasses()
      .catch((error: unknown) => {
        if (active) {
          setClasses([]);
          setStatus(error instanceof Error ? error.message : "Could not load your classes.");
        }
      })
      .finally(() => {
        if (active) setClassesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session]);

  async function joinRoom(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedClassId || !/^\d{8}$/.test(classCode) || isJoining) {
      setStatus("Choose a class and enter its 8-digit class code.");
      return;
    }
    setIsJoining(true);
    setStatus("");
    try {
      const response = await fetch("/api/video/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId: selectedClassId, code: classCode }),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("token" in result) ||
        typeof result.token !== "string" ||
        !("appId" in result) ||
        typeof result.appId !== "string" ||
        !("roomName" in result) ||
        typeof result.roomName !== "string" ||
        !("className" in result) ||
        typeof result.className !== "string" ||
        !("expiresAt" in result) ||
        typeof result.expiresAt !== "number"
      ) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Could not join this class.";
        throw new Error(errorMessage);
      }
      setRoomAccess({
        token: result.token,
        appId: result.appId,
        roomName: result.roomName,
        className: result.className,
        expiresAt: result.expiresAt,
      });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not join this class.");
    } finally {
      setIsJoining(false);
    }
  }

  const leaveRoom = useCallback(() => {
    setRoomAccess(null);
    setClassCode("");
  }, []);

  if (roomAccess) return <JaaSRoom access={roomAccess} onLeave={leaveRoom} />;

  return (
    <main className="video-page">
      <section className="video-page-heading">
        <div>
          <p className="video-eyebrow">iResidency Learning</p>
          <h1>Class video rooms</h1>
          <p>Join your assigned class securely with your iResidency account and class code.</p>
        </div>
        {session?.user.role === "admin" && (
          <Link className="btn ghost" href="/admin/classes">Manage classes</Link>
        )}
      </section>

      <section className="video-join-layout">
        <div className="video-join-card">
          {sessionPending ? (
            <p className="video-status" role="status">Checking your account…</p>
          ) : !session ? (
            <div className="video-gate">
              <div className="video-step-number">01</div>
              <h2>Sign in to continue</h2>
              <p>Video rooms are only available to verified iResidency account holders who have been assigned to a class.</p>
              <Link className="btn" href="/account">Sign in or create an account</Link>
            </div>
          ) : (
            <form className="video-join-form" onSubmit={joinRoom}>
              <div className="video-step-number">02</div>
              <h2>Enter your class</h2>
              <p className="video-account-email">Signed in as {session.user.email}</p>
              <label>
                Assigned class
                <select
                  required
                  value={selectedClassId}
                  onChange={(event) => setSelectedClassId(event.target.value)}
                  disabled={classesLoading || classes.length === 0}
                >
                  <option value="">
                    {classesLoading ? "Loading assigned classes…" : "Select your class"}
                  </option>
                  {classes.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
                </select>
              </label>
              {classes.length === 0 && !classesLoading && (
                <div className="video-notice">
                  No active classes are assigned to this account yet. Ask iResidency staff to enroll you.
                </div>
              )}
              <label>
                8-digit class code
                <input
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{8}"
                  maxLength={8}
                  minLength={8}
                  required
                  value={classCode}
                  onChange={(event) => setClassCode(event.target.value.replace(/\D/g, "").slice(0, 8))}
                  placeholder="00000000"
                />
              </label>
              <button className="btn" type="submit" disabled={isJoining || classes.length === 0}>
                {isJoining ? "Checking access…" : "Join class room"}
              </button>
              {status && <p className="video-status" role="status">{status}</p>}
            </form>
          )}
        </div>
        <aside className="video-join-info">
          <h2>How access works</h2>
          <ol>
            <li><span>1</span><div><strong>Verify your iResidency account</strong><p>Sign in with the email you registered.</p></div></li>
            <li><span>2</span><div><strong>Get assigned to a class</strong><p>iResidency staff must add your account to the class.</p></div></li>
            <li><span>3</span><div><strong>Enter the class code</strong><p>Your account and class code are checked before you join the room.</p></div></li>
          </ol>
          <p className="video-help">Need access? <Link href="/contact">Contact iResidency</Link>.</p>
        </aside>
      </section>
    </main>
  );
}
