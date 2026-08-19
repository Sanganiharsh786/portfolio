import { site } from "@/data/config";

// This route runs on the server only. The API key is read from the environment
// and is never sent to the browser.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = { name: 100, email: 200, projectType: 60, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function validate(body) {
  const errors = {};
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const projectType = String(body?.projectType ?? "").trim();
  const message = String(body?.message ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > MAX.name) errors.name = "That name is too long.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email) || email.length > MAX.email)
    errors.email = "Please enter a valid email address.";

  if (!projectType) errors.projectType = "Please choose a project type.";
  else if (projectType.length > MAX.projectType) errors.projectType = "Invalid project type.";

  if (message.length < 10) errors.message = "Please add a little more detail (10+ characters).";
  else if (message.length > MAX.message) errors.message = "That message is too long.";

  return { errors, values: { name, email, projectType, message } };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: a real person never fills a hidden field. Respond as if it
  // succeeded so bots don't learn anything, but send nothing.
  if (String(body?.company ?? "").trim() !== "") {
    return Response.json({ ok: true }, { status: 200 });
  }

  const { errors, values } = validate(body);
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please check the highlighted fields.", fields: errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // No mail provider configured. Say so plainly rather than pretending the
    // message was delivered — the client falls back to a prefilled mailto.
    return Response.json(
      {
        code: "not_configured",
        error: "The message form isn't connected to a mail service yet.",
      },
      { status: 503 }
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Portfolio enquiry — ${values.projectType} — ${values.name}`,
        html: `
          <h2>New enquiry from your portfolio</h2>
          <p><strong>Name:</strong> ${escapeHtml(values.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
          <p><strong>Project type:</strong> ${escapeHtml(values.projectType)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>
        `,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Resend rejected the message:", res.status, detail);
      return Response.json(
        { code: "provider_error", error: "The mail service rejected the message." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return Response.json(
      { code: "provider_error", error: "Could not reach the mail service." },
      { status: 502 }
    );
  }
}
