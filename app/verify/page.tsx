"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type State = "loading" | "ok" | "error";

function VerifyInner() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [state, setState] = useState<State>("loading");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!token) {
      setState("error");
      setMsg("This verification link is missing its token.");
      return;
    }

    let active = true;
    fetch("/api/auth/verify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (r) => {
        const d = (await r.json().catch(() => ({}))) as { error?: string };
        if (!active) return;
        if (r.ok) setState("ok");
        else {
          setState("error");
          setMsg(d.error || "Verification failed.");
        }
      })
      .catch(() => {
        if (!active) return;
        setState("error");
        setMsg("Something went wrong. Please try again.");
      });

    return () => {
      active = false;
    };
  }, [token]);

  if (state === "loading") {
    return <p className="auth-sub">Verifying your email…</p>;
  }

  if (state === "ok") {
    return (
      <>
        <h1 className="auth-title">You&apos;re verified</h1>
        <p className="auth-sub">
          Your email is confirmed. You can now log in and start tracking progress.
        </p>
        <Link className="btn-primary verify-cta" href="/login">
          Continue to log in
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="auth-title">Verification failed</h1>
      <p className="auth-sub">{msg}</p>
      <p className="auth-switch">
        Need a new link? <Link href="/signup">Sign up again</Link> or{" "}
        <Link href="/login">log in</Link> to resend it.
      </p>
    </>
  );
}

export default function VerifyPage() {
  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <Suspense fallback={<p className="auth-sub">Verifying…</p>}>
          <VerifyInner />
        </Suspense>
      </div>
    </main>
  );
}
