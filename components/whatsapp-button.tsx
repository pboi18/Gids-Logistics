import { contactPhone, whatsappPhone } from "@/components/site-config";

type WhatsAppButtonProps = {
  label: string;
  pickupLocation?: string;
  destination?: string;
  packageType?: string;
  preferredDate?: string;
  message?: string;
  className?: string;
};

export function WhatsAppButton({
  label,
  pickupLocation = "",
  destination = "",
  packageType = "",
  preferredDate = "",
  message: customMessage,
  className = "",
}: WhatsAppButtonProps) {
  const message = customMessage ?? [
    "Hello GIDS Logistics, I would like to request a delivery quote.",
    `Pickup location: ${pickupLocation}`,
    `Destination: ${destination}`,
    `Package type: ${packageType}`,
    `Preferred date: ${preferredDate}`,
    "Referred by (if any): ",
  ].join("\n");
  const href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} on WhatsApp, ${contactPhone}`}
    >
      {label}
    </a>
  );
}
