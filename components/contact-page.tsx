import { OrderEnquiryForm } from "@/components/order-enquiry-form";
import { contactPhone, socialLinks } from "@/components/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";
import type { EnquiryType } from "@/components/enquiry-form-shared";

type ContactPageContentProps = {
  initialType: EnquiryType;
  initialReferral: string;
};

export function ContactPageContent({ initialType, initialReferral }: ContactPageContentProps) {
  return (
    <div className="contact-page">
      <header className="content-hero home-section--dark">
        <div className="home-container">
          <h1>Contact GIDS Logistics</h1>
        </div>
      </header>

      <section className="home-section home-section--light" aria-label="Contact details">
        <div className="home-container contact-method-grid">
          <article className="contact-method-card">
            <h2>Phone</h2>
            <a href={`tel:${contactPhone}`}>{contactPhone}</a>
          </article>
          <article className="contact-method-card">
            <h2>WhatsApp</h2>
            <WhatsAppButton label="WhatsApp" className="button button--outline" />
          </article>
          {socialLinks.map((social) => (
            <article className="contact-method-card" key={social.label}>
              <h2>{social.label}</h2>
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label === "Instagram" ? "Instagram (@gidslogistics)" : social.label}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-section--light contact-enquiry" aria-label="Order and enquiry form">
        <div className="home-container contact-enquiry__inner">
          <OrderEnquiryForm initialType={initialType} initialReferral={initialReferral} />
          <p className="contact-enquiry__privacy">
            We use your details only to process your delivery request.
          </p>
        </div>
      </section>
    </div>
  );
}
