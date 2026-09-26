import { NextResponse } from "next/server";
import { validateInquiry, type AcceptedInquiry } from "@/lib/inquiry";
import { inquiryNotConfiguredMessage } from "@/lib/site";

const maxBodyBytes = 20_000;

type InquirySuccess = {
  ok: true;
  delivery: "not_configured" | "ignored";
  message: string;
};

type InquiryFailure = {
  ok: false;
  errors: Record<string, string>;
};

export async function POST(request: Request): Promise<NextResponse<InquirySuccess | InquiryFailure>> {
  if (!originAllowed(request)) {
    return NextResponse.json(
      { ok: false, errors: { name: "Submit the inquiry from this site." } },
      { status: 403 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, errors: { name: "Send the inquiry as JSON." } },
      { status: 415 },
    );
  }

  const raw = await request.text();
  if (raw.length > maxBodyBytes) {
    return NextResponse.json(
      { ok: false, errors: { message: "That inquiry is too long." } },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw) as unknown;
  } catch {
    return NextResponse.json(
      { ok: false, errors: { name: "Send the inquiry as JSON." } },
      { status: 400 },
    );
  }

  const result = validateInquiry(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  if (result.honeypot) {
    return NextResponse.json({
      ok: true,
      delivery: "ignored",
      message: inquiryNotConfiguredMessage,
    });
  }

  recordForLaterDelivery(result.inquiry);

  return NextResponse.json({
    ok: true,
    delivery: "not_configured",
    message: inquiryNotConfiguredMessage,
  });
}

/**
 * TODO(production): Deliver inquiries by email.
 * No provider is configured. When one is chosen, send `inquiry` to
 * sales@supremeproducegroup.com and only then tell the buyer it was emailed.
 * Until that exists, the inquiry is validated and written to the server log.
 */
function recordForLaterDelivery(inquiry: AcceptedInquiry): void {
  console.info(
    JSON.stringify({
      event: "inquiry.accepted",
      delivery: "not_configured",
      inquiry,
    }),
  );
}

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }
  const host = request.headers.get("host");
  if (!host) {
    return false;
  }
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
