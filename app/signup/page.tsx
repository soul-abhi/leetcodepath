"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../AuthProvider";
import { AuthForm } from "../AuthForm";

export default function SignupPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  if (sentTo) {
    return (
      <main className="auth-wrap">
        <div className="auth-card">
          <h1 className="auth-title">Check your inbox</h1>
          <p className="auth-sub">
            We sent a verification link to <b>{sentTo}</b>. Open it to activate
            your account, then log in.
          </p>
          <p className="auth-switch">
            Wrong address? <Link href="/signup">Sign up again</Link>
          </p>
          <Link className="btn-primary verify-cta" href="/login">
            Go to log in
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">
          Save your progress across devices. No card, just an email and password.
        </p>
        <AuthForm mode="signup" onSignedUp={(email) => setSentTo(email)} />
        <p className="auth-switch">
          Already have one? <Link href="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}
