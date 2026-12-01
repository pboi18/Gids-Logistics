import { NextResponse, type NextRequest } from "next/server";
import {
  enquiryTypeOptions,
  isEnquiryType,
  isPaymentPreference,
  paymentPreferenceOptions,
  validateEnquiry,
  type EnquiryFormValues,
} from "@/components/enquiry-form-shared";

const rateLimitWindowMs = 10 * 60 * 1000;
const maxSubmissionsPerWindow = 4;
const recentSubmissions = new Map<string, number[]>();

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIp = forwardedFor?.split(",").slice(-1)[0]?.trim();
  return forwardedIp || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (recentSubmissions.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < rateLimitWindowMs,
  );

  if (recent.length >= maxSubmissionsPerWindow) {
    recentSubmissions.set(ip, recent);
    return true;
  }

  recent.push(now);
  recentSubmissions.set(ip, recent);
  return false;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(record: Record<string, unknown>, key: string) {
  const value = record[key];
  return typeof value === "string" ? value.trim() : "";
}

function notProvided(value: string) {
  return value || "Not provided";
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 24_000) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many requests." },
      { status: 429, headers: { "Retry-After": String(rateLimitWindowMs / 1000) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (readText(body, "websiteUrl")) {
    return NextResponse.json({ ok: true });
  }

  const typeValue = readText(body, "type");
  if (!isEnquiryType(typeValue)) {
    return NextResponse.json(
      { fields: { type: "Select an enquiry type." } },
      { status: 422 },
    );
  }

  const paymentValue = readText(body, "paymentPreference");
  if (paymentValue && !isPaymentPreference(paymentValue)) {
    return NextResponse.json(
      { fields: { paymentPreference: "Choose a valid payment preference." } },
      { status: 422 },
    );
  }

  const values: EnquiryFormValues = {
    type: typeValue,
    fullName: readText(body, "fullName"),
    activePhone: readText(body, "activePhone"),
    alternativePhone: readText(body, "alternativePhone"),
    pickupLocation: readText(body, "pickupLocation"),
    destination: readText(body, "destination"),
    deliveryAddress: readText(body, "deliveryAddress"),
    packageDescription: readText(body, "packageDescription"),
    preferredDate: readText(body, "preferredDate"),
    paymentPreference: isPaymentPreference(paymentValue) ? paymentValue : "",
    additionalInstructions: readText(body, "additionalInstructions"),
    websiteUrl: "",
  };

  const fieldErrors = validateEnquiry(values);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ fields: fieldErrors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notificationEmail = process.env.ORDER_NOTIFICATION_EMAIL?.trim();
  const missingVariables = [
    !apiKey ? "RESEND_API_KEY" : "",
    !notificationEmail ? "ORDER_NOTIFICATION_EMAIL" : "",
  ].filter(Boolean);

  if (missingVariables.length > 0) {
    console.error(`[enquiry] Missing required environment variables: ${missingVariables.join(", ")}.`);
    return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const safeName = values.fullName.replace(/[\r\n]+/g, " ").slice(0, 120).trim();
  const enquiryLabel = enquiryTypeOptions.find((option) => option.value === values.type)?.label ?? values.type;
  const selectedPayment = paymentPreferenceOptions.find(
    (option) => option.value === values.paymentPreference,
  )?.label;
  const submittedAt = new Date().toISOString();
  const emailBody = [
    `Enquiry type: ${enquiryLabel}`,
    `Full name: ${values.fullName}`,
    `Active phone number: ${values.activePhone}`,
    `Alternative phone number: ${notProvided(values.alternativePhone)}`,
    `Pickup location: ${notProvided(values.pickupLocation)}`,
    `Delivery destination: ${notProvided(values.destination)}`,
    `Full delivery address: ${notProvided(values.deliveryAddress)}`,
    `Package description / business needs: ${values.packageDescription}`,
    `Preferred delivery date: ${notProvided(values.preferredDate)}`,
    `Payment preference: ${selectedPayment ?? "Not provided"}`,
    `Additional instructions: ${notProvided(values.additionalInstructions)}`,
    `Submission time (UTC): ${submittedAt}`,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `GIDS Logistics <${notificationEmail}>`,
        to: [notificationEmail],
        subject: `New ${enquiryLabel} - ${safeName}`,
        text: emailBody,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!resendResponse.ok) {
      console.error(`[enquiry] Resend returned HTTP ${resendResponse.status} while sending a notification.`);
      return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown error";
    console.error(`[enquiry] Could not send the notification through Resend: ${reason}`);
    return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
  }
}
