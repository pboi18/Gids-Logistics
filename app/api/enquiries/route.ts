import { Resend } from "resend";
import { NextResponse, type NextRequest } from "next/server";
import {
  enquiryTypeOptions,
  isEnquiryType,
  isPaymentPreference,
  paymentPreferenceOptions,
  sanitizeReferral,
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

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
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
    referral: sanitizeReferral(readText(body, "referral")),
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
  const from = process.env.RESEND_FROM_EMAIL?.trim() || "GIDS Logistics <onboarding@resend.dev>";
  const fromAddress = from.match(/<([^<>]+)>/)?.[1] ?? from;
  const hasApiKey = Boolean(apiKey);
  const hasNotificationEmail = Boolean(notificationEmail);

  console.info("[enquiry] Email configuration present:", {
    "RESEND_API_KEY present": hasApiKey,
    "ORDER_NOTIFICATION_EMAIL present": hasNotificationEmail,
    "from address": fromAddress,
  });

  if (!apiKey || !notificationEmail) {
    console.error("[enquiry] Email delivery is not configured.", {
      "RESEND_API_KEY present": hasApiKey,
      "ORDER_NOTIFICATION_EMAIL present": hasNotificationEmail,
      "from address": fromAddress,
    });
    return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const safeName = values.fullName.replaceAll("\r", " ").replaceAll("\n", " ").slice(0, 120).trim();
  const enquiryLabel = enquiryTypeOptions.find((option) => option.value === values.type)?.label ?? values.type;
  const selectedPayment = paymentPreferenceOptions.find(
    (option) => option.value === values.paymentPreference,
  )?.label;
  const submittedAt = new Date().toISOString();
  const groups = [
    {
      heading: "Enquiry details",
      fields: [
        ["Enquiry type", enquiryLabel],
        ["Submission time (UTC)", submittedAt],
      ],
    },
    {
      heading: "Customer details",
      fields: [
        ["Name", values.fullName],
        ["Phone", values.activePhone],
        ["Alternative phone", values.alternativePhone],
        ["Referred by", values.referral],
      ],
    },
    {
      heading: "Route details",
      fields: [
        ["Pickup", values.pickupLocation],
        ["Destination", values.destination],
        ["Full address", values.deliveryAddress],
      ],
    },
    {
      heading: "Package and preferences",
      fields: [
        ["Package description", values.packageDescription],
        ["Preferred date", values.preferredDate],
        ["Payment preference", selectedPayment ?? ""],
        ["Additional instructions", values.additionalInstructions],
      ],
    },
  ].map((group) => ({
    heading: group.heading,
    fields: group.fields.filter(([, value]) => value.trim()),
  })).filter((group) => group.fields.length > 0);
  const text = groups
    .map(({ heading, fields }) => `${heading}\n${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}`)
    .join("\n\n");
  const html = groups
    .map(({ heading, fields }) => `<h2>${escapeHtml(heading)}</h2><p>${fields.map(([label, value]) => `${escapeHtml(label)}: ${escapeHtml(value)}`).join("<br>")}</p>`)
    .join("");

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [notificationEmail],
      subject: `New ${enquiryLabel} - ${safeName}`,
      text,
      html,
    });

    if (error) {
      console.error("[enquiry] Resend delivery failed:", {
        name: error.name,
        message: error.message,
        "RESEND_API_KEY present": hasApiKey,
        "ORDER_NOTIFICATION_EMAIL present": hasNotificationEmail,
        "from address": fromAddress,
      });
      return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const failure = error instanceof Error
      ? { name: error.name, message: error.message }
      : { name: "UnknownError", message: String(error) };
    console.error("[enquiry] Resend delivery failed:", {
      ...failure,
      "RESEND_API_KEY present": hasApiKey,
      "ORDER_NOTIFICATION_EMAIL present": hasNotificationEmail,
      "from address": fromAddress,
    });
    return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
  }
}
