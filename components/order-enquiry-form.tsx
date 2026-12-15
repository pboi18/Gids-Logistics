"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { WhatsAppButton } from "@/components/whatsapp-button";
import {
  enquiryTypeOptions,
  initialEnquiryValues,
  paymentPreferenceOptions,
  sanitizeReferral,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFormValues,
  type EnquiryType,
} from "@/components/enquiry-form-shared";

type OrderEnquiryFormProps = {
  initialType: EnquiryType;
  initialReferral: string;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="enquiry-field__error" aria-live="polite">
      {message}
    </span>
  );
}

export function OrderEnquiryForm({ initialType, initialReferral }: OrderEnquiryFormProps) {
  const [values, setValues] = useState(() => initialEnquiryValues(initialType, initialReferral));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const enquiryLabel = enquiryTypeOptions.find((option) => option.value === values.type)?.label ?? "Direct delivery request";
  const paymentLabel = paymentPreferenceOptions.find(
    (option) => option.value === values.paymentPreference,
  )?.label;
  const referral = sanitizeReferral(values.referral);
  const whatsappMessage = [
    "GIDS Logistics enquiry",
    `Enquiry type: ${enquiryLabel}`,
    `Full name: ${values.fullName || "Not provided"}`,
    `Active phone number: ${values.activePhone || "Not provided"}`,
    `Alternative phone number: ${values.alternativePhone || "Not provided"}`,
    ...(referral ? [`Referred by: ${referral}`] : []),
    `Pickup location: ${values.pickupLocation || "Not provided"}`,
    `Delivery destination: ${values.destination || "Not provided"}`,
    `Full delivery address: ${values.deliveryAddress || "Not provided"}`,
    `Package description / business needs: ${values.packageDescription || "Not provided"}`,
    `Preferred delivery date: ${values.preferredDate || "Not provided"}`,
    `Payment preference: ${paymentLabel || "Not provided"}`,
    `Additional instructions: ${values.additionalInstructions || "Not provided"}`,
  ].join("\n");

  function focusFirstInvalidField(nextErrors: EnquiryErrors) {
    const firstInvalidField = Object.keys(nextErrors).find((field) => field !== "websiteUrl");
    if (!firstInvalidField) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus();
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.currentTarget;
    const field = name as keyof EnquiryFormValues;
    const nextValues = { ...values, [field]: value } as EnquiryFormValues;

    if (field === "type") {
      nextValues.type = value as EnquiryType;
      if (nextValues.type === "partnership") {
        nextValues.pickupLocation = "";
        nextValues.destination = "";
        nextValues.deliveryAddress = "";
      }
      if (nextValues.type !== "waybill" && nextValues.paymentPreference === "waybill") {
        nextValues.paymentPreference = "";
      }
    }

    setValues(nextValues);
    setStatus((current) => (current === "error" ? "idle" : current));
    setErrors(hasAttemptedSubmit ? validateEnquiry(nextValues) : {});
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result: { fields?: EnquiryErrors } = await response.json().catch(() => ({}));

      if (response.status === 422 && result.fields) {
        setErrors(result.fields);
        setStatus("idle");
        focusFirstInvalidField(result.fields);
        return;
      }

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="enquiry-result enquiry-result--success" role="status">
        <p>
          Thank you. We&apos;ve received your request. Availability and fees may need to be confirmed
          with you, and submitting this form does not confirm a booking.
        </p>
        <WhatsAppButton
          label="Continue on WhatsApp"
          message={whatsappMessage}
          className="button button--primary"
        />
      </div>
    );
  }

  return (
    <form ref={formRef} className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-form__grid">
        <div className="enquiry-field">
          <label htmlFor="enquiry-type">Enquiry type <span aria-hidden="true">*</span></label>
          <select
            id="enquiry-type"
            name="type"
            value={values.type}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.type)}
            aria-describedby={errors.type ? "type-error" : undefined}
          >
            {enquiryTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <FieldError id="type-error" message={errors.type} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="full-name">Full name <span aria-hidden="true">*</span></label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "full-name-error" : undefined}
          />
          <FieldError id="full-name-error" message={errors.fullName} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="active-phone">Active phone number <span aria-hidden="true">*</span></label>
          <input
            id="active-phone"
            name="activePhone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            required
            value={values.activePhone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.activePhone)}
            aria-describedby={errors.activePhone ? "active-phone-error" : "active-phone-help"}
          />
          <span id="active-phone-help" className="enquiry-field__help">
            Use 11 digits starting with 0 or +234 followed by 10 digits.
          </span>
          <FieldError id="active-phone-error" message={errors.activePhone} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="alternative-phone">Alternative phone number <span>(optional)</span></label>
          <input
            id="alternative-phone"
            name="alternativePhone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={30}
            value={values.alternativePhone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.alternativePhone)}
            aria-describedby={errors.alternativePhone ? "alternative-phone-error" : undefined}
          />
          <FieldError id="alternative-phone-error" message={errors.alternativePhone} />
        </div>

        {values.type !== "partnership" ? (
          <>
            <div className="enquiry-field">
              <label htmlFor="pickup-location">Pickup location <span aria-hidden="true">*</span></label>
              <input
                id="pickup-location"
                name="pickupLocation"
                type="text"
                autoComplete="street-address"
                maxLength={180}
                required
                value={values.pickupLocation}
                onChange={handleChange}
                aria-invalid={Boolean(errors.pickupLocation)}
                aria-describedby={errors.pickupLocation ? "pickup-location-error" : undefined}
              />
              <FieldError id="pickup-location-error" message={errors.pickupLocation} />
            </div>

            <div className="enquiry-field">
              <label htmlFor="destination">Delivery destination <span aria-hidden="true">*</span></label>
              <input
                id="destination"
                name="destination"
                type="text"
                maxLength={180}
                required
                value={values.destination}
                onChange={handleChange}
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={errors.destination ? "destination-error" : undefined}
              />
              <FieldError id="destination-error" message={errors.destination} />
            </div>

            <div className="enquiry-field enquiry-field--wide">
              <label htmlFor="delivery-address">Full delivery address <span aria-hidden="true">*</span></label>
              <textarea
                id="delivery-address"
                name="deliveryAddress"
                rows={3}
                maxLength={800}
                required
                value={values.deliveryAddress}
                onChange={handleChange}
                aria-invalid={Boolean(errors.deliveryAddress)}
                aria-describedby={errors.deliveryAddress ? "delivery-address-error" : undefined}
              />
              <FieldError id="delivery-address-error" message={errors.deliveryAddress} />
            </div>
          </>
        ) : null}

        <div className="enquiry-field enquiry-field--wide">
          <label htmlFor="package-description">
            {values.type === "partnership" ? "Tell us about your business and delivery needs" : "Package description"}
            <span aria-hidden="true"> *</span>
          </label>
          <textarea
            id="package-description"
            name="packageDescription"
            rows={4}
            maxLength={1600}
            required
            value={values.packageDescription}
            onChange={handleChange}
            aria-invalid={Boolean(errors.packageDescription)}
            aria-describedby={errors.packageDescription ? "package-description-error" : undefined}
          />
          <FieldError id="package-description-error" message={errors.packageDescription} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="preferred-date">Preferred delivery date <span>(optional)</span></label>
          <input
            id="preferred-date"
            name="preferredDate"
            type="date"
            value={values.preferredDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "preferred-date-error" : undefined}
          />
          <FieldError id="preferred-date-error" message={errors.preferredDate} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="referral">Who referred you? <span>(optional)</span></label>
          <input
            id="referral"
            name="referral"
            type="text"
            maxLength={100}
            placeholder="Name or phone number of the person who referred you"
            value={values.referral}
            onChange={handleChange}
            aria-invalid={Boolean(errors.referral)}
            aria-describedby={errors.referral ? "referral-error" : undefined}
          />
          <FieldError id="referral-error" message={errors.referral} />
        </div>

        <div className="enquiry-field">
          <label htmlFor="payment-preference">Payment preference <span>(optional)</span></label>
          <select
            id="payment-preference"
            name="paymentPreference"
            value={values.paymentPreference}
            onChange={handleChange}
            aria-invalid={Boolean(errors.paymentPreference)}
            aria-describedby={errors.paymentPreference ? "payment-preference-error" : "payment-note"}
          >
            <option value="">Select payment preference</option>
            {paymentPreferenceOptions
              .filter((option) => option.value !== "waybill" || values.type === "waybill")
              .map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
          </select>
          <span id="payment-note" className="enquiry-field__help">
            Cash on Delivery is available for eligible deliveries in Calabar, subject to applicable terms and conditions. Please contact us to confirm availability for other locations.
          </span>
          <FieldError id="payment-preference-error" message={errors.paymentPreference} />
        </div>

        <div className="enquiry-field enquiry-field--wide">
          <label htmlFor="additional-instructions">Additional instructions <span>(optional)</span></label>
          <textarea
            id="additional-instructions"
            name="additionalInstructions"
            rows={3}
            maxLength={2000}
            value={values.additionalInstructions}
            onChange={handleChange}
            aria-invalid={Boolean(errors.additionalInstructions)}
            aria-describedby={errors.additionalInstructions ? "additional-instructions-error" : undefined}
          />
          <FieldError id="additional-instructions-error" message={errors.additionalInstructions} />
        </div>
      </div>

      <div className="enquiry-honeypot" aria-hidden="true">
        <label htmlFor="website-url">Website</label>
        <input
          id="website-url"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteUrl}
          onChange={handleChange}
        />
      </div>

      {status === "error" ? (
        <div className="enquiry-result enquiry-result--error" role="alert">
          <p>We couldn&apos;t send your request. Please try again or message us on WhatsApp.</p>
          <WhatsAppButton
            label="Message us on WhatsApp"
            message={whatsappMessage}
            className="button button--outline"
          />
        </div>
      ) : null}

      <div className="enquiry-form__actions">
        <button className="button button--primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
