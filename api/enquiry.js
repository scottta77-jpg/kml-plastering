export function validateEnquiryPayload(body = {}) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const message = String(body.message || "").trim();
  const sourcePage = String(body.sourcePage || "/").trim();

  const errors = {};
  if (!name) errors.name = "Enter your name.";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (sourcePage.startsWith("/contact-us") && !message) {
    errors.message = "Tell us a little about your project.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, phone, message, sourcePage }
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "method_not_allowed" }));
    return;
  }

  let parsed = req.body;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      parsed = {};
    }
  }

  const check = validateEnquiryPayload(parsed || {});
  if (!check.valid) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, accepted: false, errors: check.errors }));
    return;
  }

  const isDesignatedTest = req.headers["x-kml-test-enquiry"] === "1";
  if (isDesignatedTest) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(
      JSON.stringify({
        ok: true,
        accepted: true,
        mode: "designated_test",
        subject: "New KML website enquiry",
        replyTo: check.sanitized.email,
        fields: check.sanitized
      })
    );
    return;
  }

  const resendKey = process.env.RESEND_API_KEY;
  const verifiedInbox = process.env.KML_VERIFIED_TO_EMAIL;
  const fromAddress = process.env.KML_FROM_EMAIL;

  // Never fake "received" when live KML inbox & provider are not yet confirmed/configured
  if (!resendKey || !verifiedInbox || !fromAddress) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, accepted: false, error: "delivery_unconfigured" }));
    return;
  }

  try {
    const lines = [
      `Name: ${check.sanitized.name}`,
      `Email: ${check.sanitized.email}`,
      check.sanitized.phone ? `Phone: ${check.sanitized.phone}` : null,
      `Source page: ${check.sanitized.sourcePage}`,
      "",
      check.sanitized.message || "(No project message entered)"
    ].filter((v) => v !== null);

    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [verifiedInbox],
        reply_to: check.sanitized.email,
        subject: "New KML website enquiry",
        text: lines.join("\n")
      })
    });

    if (!resp.ok) {
      throw new Error(`Provider HTTP ${resp.status}`);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: true, accepted: true }));
  } catch {
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, accepted: false, error: "delivery_failed" }));
  }
}

