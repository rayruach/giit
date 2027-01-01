import "server-only";

type AuthEmail = {
  to: string;
  subject: string;
  heading: string;
  url: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function isAuthEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export async function sendAuthEmail({ to, subject, heading, url }: AuthEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    throw new Error("Account email delivery is not configured.");
  }

  const safeUrl = escapeHtml(url);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html: `<p>${escapeHtml(heading)}</p><p><a href="${safeUrl}">Continue to iResidency</a></p>`,
      text: `${heading}\n\nContinue to iResidency: ${url}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Account email delivery failed with status ${response.status}.`);
  }
}
