/**
 * Outbound email.
 *
 * Production delivery uses Resend's REST API via fetch — no SDK dependency.
 * In development (or when RESEND_API_KEY is absent) the message, including the
 * verification link, is logged to the server console so the flow is fully
 * testable without an email provider. Configure RESEND_API_KEY + EMAIL_FROM
 * for real delivery.
 */

interface Mail {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEmail(mail: Mail): Promise<void> {
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    if (process.env.NODE_ENV === "production") {
      console.warn(
        "[email] RESEND_API_KEY is not set — verification email was NOT delivered. " +
          "Set RESEND_API_KEY and EMAIL_FROM to enable real sending."
      );
    }
    console.log(`\n[email] To: ${mail.to}\nSubject: ${mail.subject}\n${mail.text}\n`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "noreply@yourdomain.com",
      to: mail.to,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Email send failed (${res.status}): ${detail}`);
  }
}

export async function sendVerificationEmail(to: string, link: string): Promise<void> {
  const subject = "Verify your email — Soul-Abhi · DSA Path";
  const html = `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto;color:#111">
      <h2>Confirm your email</h2>
      <p>Thanks for signing up. Activate your account by clicking below:</p>
      <p>
        <a href="${link}"
           style="display:inline-block;padding:10px 18px;background:#4f46e5;color:#fff;border-radius:8px;text-decoration:none">
          Verify email
        </a>
      </p>
      <p>Or paste this link into your browser:</p>
      <p><a href="${link}">${link}</a></p>
      <p style="color:#666;font-size:13px">
        This link expires in 24 hours. If you didn't create an account, you can ignore this email.
      </p>
    </div>`;
  const text = `Verify your email by opening this link (expires in 24h):\n${link}`;
  await sendEmail({ to, subject, html, text });
}
