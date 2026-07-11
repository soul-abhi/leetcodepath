"use client";

import { useState, useCallback, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

type Mode = "login" | "signup";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthForm({
  mode,
  onSignedUp,
}: {
  mode: Mode;
  onSignedUp?: (email: string) => void;
}) {
  const { login, signup } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  const validate = useCallback(() => {
    const e: { email?: string; password?: string } = {};
    if (!emailRe.test(email)) e.email = "Enter a valid email address.";
    if (password.length < 8) e.password = "Password must be at least 8 characters.";
    else if (password.length > 128) e.password = "Password is too long.";
    setErrors((p) => ({ ...p, email: e.email, password: e.password }));
    return !e.email && !e.password;
  }, [email, password]);

  const resend = useCallback(async () => {
    if (!email) return;
    setResending(true);
    setResendMsg("");
    try {
      const res = await fetch("/api/auth/verify/resend", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      setResendMsg(
        data.message || "If that email is registered and unverified, we just sent a new link."
      );
    } catch {
      setResendMsg("Something went wrong. Please try again.");
    } finally {
      setResending(false);
    }
  }, [email]);

  const onSubmit = useCallback(
    async (ev: FormEvent) => {
      ev.preventDefault();
      if (!validate()) return;
      setSubmitting(true);
      setErrors((p) => ({ ...p, form: undefined }));
      setNeedsVerification(false);
      setResendMsg("");
      try {
        if (mode === "login") {
          await login(email, password);
          router.replace("/");
        } else {
          await signup(email, password);
          if (onSignedUp) onSignedUp(email);
          else router.replace("/");
        }
      } catch (err) {
        const e = err as Error & { needsVerification?: boolean };
        setErrors((p) => ({
          ...p,
          form: e.message || "Something went wrong.",
        }));
        if (e.needsVerification) setNeedsVerification(true);
      } finally {
        setSubmitting(false);
      }
    },
    [validate, mode, login, signup, email, password, router, onSignedUp]
  );

  const isLogin = mode === "login";

  return (
    <form className="auth-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() =>
            email &&
            setErrors((p) => ({
              ...p,
              email: emailRe.test(email) ? undefined : "Enter a valid email address.",
            }))
          }
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-err" : undefined}
          required
        />
        {errors.email && (
          <p id="email-err" className="field-err" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="password">Password</label>
        <div className="input-wrap">
          <input
            id="password"
            name="password"
            type={showPw ? "text" : "password"}
            autoComplete={isLogin ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() =>
              password &&
              setErrors((p) => ({
                ...p,
                password:
                  password.length < 8 ? "Password must be at least 8 characters." : undefined,
              }))
            }
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "pw-err" : undefined}
            required
          />
          <button
            type="button"
            className="pw-toggle"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? "Hide password" : "Show password"}
            aria-pressed={showPw}
          >
            {showPw ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        {errors.password && (
          <p id="pw-err" className="field-err" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      {needsVerification ? (
        <div className="verify-resend" role="alert">
          <p className="form-err">{errors.form}</p>
          <button
            type="button"
            className="btn-link"
            onClick={resend}
            disabled={resending || !email}
          >
            {resending ? "Sending…" : "Resend verification email"}
          </button>
          {resendMsg && <p className="field-note">{resendMsg}</p>}
        </div>
      ) : (
        errors.form && (
          <p className="form-err" role="alert">
            {errors.form}
          </p>
        )
      )}

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? "Please wait…" : isLogin ? "Log in" : "Create account"}
      </button>
    </form>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a3 3 0 0 0 4.2 4.2" />
      <path d="M9.4 5.2A10.6 10.6 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4" />
      <path d="M6.1 6.1A17 17 0 0 0 2 12s3.5 7 10 7a10.6 10.6 0 0 0 3-.4" />
    </svg>
  );
}
