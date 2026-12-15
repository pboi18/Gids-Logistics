export const enquiryTypeOptions = [
  { value: "delivery", label: "Direct delivery request" },
  { value: "sameday", label: "Same-day delivery enquiry" },
  { value: "partnership", label: "Business partnership enquiry" },
  { value: "waybill", label: "Waybill (third-party) enquiry" },
] as const;

export type EnquiryType = (typeof enquiryTypeOptions)[number]["value"];

export const paymentPreferenceOptions = [
  { value: "arrangement", label: "Pay on pickup or delivery arrangement" },
  { value: "cod", label: "Cash on Delivery (Calabar only, subject to confirmation)" },
  { value: "waybill", label: "Waybill commitment (waybill enquiries only)" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export type PaymentPreference = (typeof paymentPreferenceOptions)[number]["value"];

export type EnquiryFormValues = {
  type: EnquiryType;
  fullName: string;
  activePhone: string;
  alternativePhone: string;
  pickupLocation: string;
  destination: string;
  deliveryAddress: string;
  packageDescription: string;
  preferredDate: string;
  referral: string;
  paymentPreference: PaymentPreference | "";
  additionalInstructions: string;
  websiteUrl: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function sanitizeReferral(value: string) {
  return value
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const initialEnquiryValues = (type: EnquiryType, referral = ""): EnquiryFormValues => ({
  type,
  fullName: "",
  activePhone: "",
  alternativePhone: "",
  pickupLocation: "",
  destination: "",
  deliveryAddress: "",
  packageDescription: "",
  preferredDate: "",
  referral: sanitizeReferral(referral).slice(0, 100),
  paymentPreference: "",
  additionalInstructions: "",
  websiteUrl: "",
});

export function isEnquiryType(value: unknown): value is EnquiryType {
  return typeof value === "string" && enquiryTypeOptions.some((option) => option.value === value);
}

export function isPaymentPreference(value: unknown): value is PaymentPreference {
  return (
    typeof value === "string" && paymentPreferenceOptions.some((option) => option.value === value)
  );
}

export function isValidNigerianPhone(value: string) {
  const normalized = value.trim().replace(/[\s()-]/g, "");
  return /^0\d{10}$/.test(normalized) || /^\+234\d{10}$/.test(normalized);
}

export function validateEnquiry(values: EnquiryFormValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!values.activePhone.trim()) {
    errors.activePhone = "Enter your active phone number.";
  } else if (!isValidNigerianPhone(values.activePhone)) {
    errors.activePhone = "Enter a valid Nigerian phone number using 11 digits starting with 0 or +234.";
  }

  if (values.alternativePhone.trim() && !isValidNigerianPhone(values.alternativePhone)) {
    errors.alternativePhone = "Enter a valid Nigerian phone number using 11 digits starting with 0 or +234.";
  }

  if (values.type !== "partnership") {
    if (!values.pickupLocation.trim()) errors.pickupLocation = "Enter your pickup location.";
    if (!values.destination.trim()) errors.destination = "Enter your delivery destination.";
    if (!values.deliveryAddress.trim()) errors.deliveryAddress = "Enter the full delivery address.";
  }

  if (!values.packageDescription.trim()) {
    errors.packageDescription =
      values.type === "partnership"
        ? "Tell us about your business and delivery needs."
        : "Describe the package.";
  }

  if (values.paymentPreference === "waybill" && values.type !== "waybill") {
    errors.paymentPreference = "Waybill commitment is only available for Waybill enquiries.";
  }

  const maximumLengths: Partial<Record<keyof EnquiryFormValues, number>> = {
    fullName: 120,
    activePhone: 30,
    alternativePhone: 30,
    pickupLocation: 180,
    destination: 180,
    deliveryAddress: 800,
    packageDescription: 1600,
    referral: 100,
    additionalInstructions: 2000,
  };

  for (const [field, maxLength] of Object.entries(maximumLengths)) {
    const value = values[field as keyof EnquiryFormValues];
    if (typeof value === "string" && value.length > maxLength!) {
      errors[field as keyof EnquiryFormValues] = `Keep this field to ${maxLength} characters or fewer.`;
    }
  }

  return errors;
}
