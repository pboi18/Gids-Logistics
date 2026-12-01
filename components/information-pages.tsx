import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp-button";

const serviceCards = [
  {
    title: "Pickup Services",
    description:
      "We arrange convenient collection of packages from individuals and businesses within our operational coverage.",
  },
  {
    title: "Courier and Dispatch",
    description:
      "We handle the delivery of documents, parcels and eligible packages to their intended destinations.",
  },
  {
    title: "Business Delivery Solutions",
    description:
      "We work with online vendors and businesses that require reliable delivery arrangements for their customer orders.",
  },
];

const deliveryNotes = [
  {
    title: "Same-day",
    description:
      "Same-day delivery is available for eligible orders, subject to location, booking time, route availability and operational capacity. Contact us to confirm availability before making your arrangements.",
  },
  {
    title: "COD",
    description:
      "Cash on Delivery is available for eligible deliveries in Calabar, subject to applicable terms and conditions. Please contact us to confirm availability for other locations.",
  },
  {
    title: "POD",
    description: "Delivery confirmation is provided where applicable to the delivery arrangement.",
  },
  {
    title: "Waybill",
    description:
      "Destinations outside our direct coverage may be handled through third-party transport arrangements.",
    link: true,
  },
];

const aboutValues = [
  {
    title: "Responsible handling",
    description: "We arrange pickup and delivery according to the details of each request.",
  },
  {
    title: "Clear communication",
    description: "We confirm the details and availability with you.",
  },
  {
    title: "Honest about availability and conditions",
    description:
      "Availability and delivery arrangements depend on location, timing and operational capacity.",
  },
];

function PageHero({
  title,
  introduction,
  tagline,
}: {
  title: string;
  introduction?: string;
  tagline?: string;
}) {
  return (
    <header className="content-hero home-section--dark">
      <div className="home-container">
        <h1>{title}</h1>
        {introduction ? <p className="content-hero__introduction">{introduction}</p> : null}
        {tagline ? <p className="content-hero__tagline">{tagline}</p> : null}
      </div>
    </header>
  );
}

function PageCallToAction({
  label = "Book a Delivery",
  href = "/contact",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <section className="home-section home-section--light page-cta" aria-label="Contact options">
      <div className="home-container page-cta__actions">
        <Link className="button button--primary" href={href}>
          {label}
        </Link>
        <WhatsAppButton label="WhatsApp" className="button button--outline" />
      </div>
    </section>
  );
}

export function AboutPageContent() {
  return (
    <div className="information-page">
      <PageHero
        title="About GIDS Logistics"
        introduction="GIDS Logistics is a Nigerian courier and delivery service company serving individuals, online vendors and businesses, with direct operations in Calabar and Uyo."
        tagline="...Your reliable logistics partner."
      />
      <section className="home-section home-section--light" aria-label="Our values">
        <div className="home-container values-grid">
          {aboutValues.map((value) => (
            <article className="value-card" key={value.title}>
              <h2>{value.title}</h2>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <PageCallToAction />
    </div>
  );
}

export function ServicesPageContent() {
  return (
    <div className="information-page">
      <PageHero title="Services" introduction="Reliable pickup and delivery for individuals, online vendors and businesses in Calabar and Uyo." />
      <section className="home-section home-section--light" aria-label="Services">
        <div className="home-container">
          <div className="service-grid service-grid--light">
            {serviceCards.map((service) => (
              <article className="service-card service-card--light" key={service.title}>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <p className="service-fee-note">
            Fees depend on pickup location, destination, distance, package and delivery arrangement.
            Request a delivery quote and we&apos;ll confirm the details with you.
          </p>
          <Link className="button button--primary" href="/contact">
            Request a Delivery Quote
          </Link>
        </div>
      </section>
      <section className="home-section home-section--dark" aria-label="Delivery notes">
        <div className="home-container delivery-notes-grid">
          {deliveryNotes.map((note) => (
            <article className="delivery-note" key={note.title}>
              <h2>{note.title}</h2>
              <p>{note.description}</p>
              {note.link ? (
                <Link className="text-link text-link--light" href="/waybill">
                  Waybill <span aria-hidden="true">↗</span>
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <PageCallToAction />
    </div>
  );
}

export function CoveragePageContent() {
  return (
    <div className="information-page">
      <PageHero title="Coverage" />
      <section className="home-section home-section--light" aria-label="Direct service locations">
        <div className="home-container">
          <div className="coverage-cards">
            <article className="coverage-card">
              <h2>Calabar</h2>
              <p className="coverage-card__state">Cross River State</p>
              <p>Direct pickup and doorstep delivery.</p>
              <p>
                Cash on Delivery is available for eligible deliveries in Calabar, subject to
                applicable terms and conditions. Please contact us to confirm availability for
                other locations.
              </p>
            </article>
            <article className="coverage-card">
              <h2>Uyo</h2>
              <p className="coverage-card__state">Akwa Ibom State</p>
              <p>Direct pickup and doorstep delivery.</p>
              <p>Please contact us to confirm whether Cash on Delivery is available.</p>
            </article>
          </div>
          <p className="coverage-callout">
            Contact us to confirm that your pickup and delivery addresses fall within our direct
            coverage.
          </p>
        </div>
      </section>
      <section className="home-section home-section--dark other-destinations" aria-labelledby="other-destinations-title">
        <div className="home-container">
          <h2 id="other-destinations-title">Other destinations</h2>
          <p>
            For selected destinations outside Calabar and Uyo, we can facilitate delivery through
            third-party transport and waybill arrangements, subject to availability and agreed
            terms.
          </p>
          <p className="other-destinations__note">
            These destinations are not covered by direct GIDS rider service.
          </p>
          <Link className="text-link text-link--light" href="/waybill">
            Waybill <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <PageCallToAction />
    </div>
  );
}

const deliverySteps = [
  {
    title: "Send your request",
    description:
      "Through the delivery form or WhatsApp, with pickup location, destination, package details and preferred date.",
  },
  { title: "We confirm the details and availability." },
  { title: "Fee is communicated and agreed before pickup." },
  { title: "Pickup of your package." },
  { title: "Doorstep delivery." },
  { title: "Delivery confirmation where applicable." },
];

export function HowItWorksPageContent() {
  return (
    <div className="information-page">
      <PageHero title="How It Works" />
      <section className="home-section home-section--light" aria-label="Delivery steps">
        <div className="home-container">
          <ol className="process-steps">
            {deliverySteps.map((step) => (
              <li key={step.title}>
                <h2>{step.title}</h2>
                {step.description ? <p>{step.description}</p> : null}
              </li>
            ))}
          </ol>
          <p className="booking-note">
            Submitting a request does not guarantee a booking. Availability and fees are confirmed
            with you first.
          </p>
        </div>
      </section>
      <PageCallToAction />
    </div>
  );
}

const waybillSteps = [
  "You contact GIDS with the destination and package details.",
  "We confirm whether a suitable transport arrangement is available.",
  "The applicable waybill and delivery charges are communicated to you.",
  "The required payment commitment is obtained before processing.",
  "Your package is handed over to the designated transport provider.",
];

const waybillNotes = [
  "Third-party transport is subject to availability.",
  "Delivery timelines depend on the transport provider and destination.",
  "Please provide active primary and alternative phone numbers.",
  "Full and accurate delivery addresses are required.",
  "After handover to the third-party transport provider, responsibility for subsequent transportation and delivery rests with that provider, subject to the agreed arrangement.",
];

export function WaybillPageContent() {
  return (
    <div className="information-page">
      <PageHero
        title="Waybill Deliveries"
        introduction="For selected destinations outside Calabar and Uyo, GIDS Logistics can facilitate delivery through third-party transport and waybill arrangements. These are not direct GIDS rider deliveries."
      />
      <section className="home-section home-section--light" aria-labelledby="waybill-process-title">
        <div className="home-container">
          <header className="section-heading">
            <h2 id="waybill-process-title">How it works</h2>
          </header>
          <ol className="process-steps">
            {waybillSteps.map((step) => (
              <li key={step}><p>{step}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="home-section home-section--dark other-destinations" aria-labelledby="waybill-payment-title">
        <div className="home-container">
          <h2 id="waybill-payment-title">Payment</h2>
          <p>
            For eligible waybill deliveries, you either pay for the product in full before dispatch,
            or pay the required commitment fee of at least ₦5,000 where applicable and approved.
            The specific arrangement is confirmed before processing.
          </p>
        </div>
      </section>
      <section className="home-section home-section--light" aria-labelledby="waybill-notes-title">
        <div className="home-container">
          <header className="section-heading">
            <h2 id="waybill-notes-title">Please note</h2>
          </header>
          <ul className="reason-list">
            {waybillNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </div>
      </section>
      <PageCallToAction label="Make a Waybill Enquiry" href="/contact?type=waybill" />
    </div>
  );
}

const partnershipSupport = [
  "pickup of your orders from your location",
  "doorstep delivery to your customers within our coverage",
  "delivery confirmation where applicable",
  "Cash on Delivery for eligible deliveries in Calabar, subject to terms (confirm availability for other locations).",
];

const partnershipSteps = [
  "Tell us about your business and delivery needs.",
  "We discuss what arrangement fits.",
  "We agree the process before starting.",
];

export function PartnershipPageContent() {
  return (
    <div className="information-page">
      <PageHero
        title="Partner With GIDS Logistics"
        introduction="We work with online vendors, e-commerce operators and businesses that need reliable delivery arrangements for their customer orders in Calabar and Uyo."
      />
      <section className="home-section home-section--light" aria-labelledby="partnership-support-title">
        <div className="home-container">
          <header className="section-heading">
            <h2 id="partnership-support-title">What we can support</h2>
          </header>
          <ul className="reason-list">
            {partnershipSupport.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="home-section home-section--dark" aria-labelledby="partnership-start-title">
        <div className="home-container">
          <header className="section-heading">
            <h2 id="partnership-start-title">How to get started</h2>
          </header>
          <ol className="process-steps process-steps--dark">
            {partnershipSteps.map((step) => (
              <li key={step}><p>{step}</p></li>
            ))}
          </ol>
          <p className="partnership-pricing">
            Pricing depends on your pickup locations, destinations and delivery volume. Tell us what
            you need and we&apos;ll discuss it with you.
          </p>
        </div>
      </section>
      <PageCallToAction label="Start a Partnership Enquiry" href="/contact?type=partnership" />
    </div>
  );
}

type FaqEntry = {
  question: string;
  answer: string;
  link?: { phrase: string; href: string };
};

const faqEntries: FaqEntry[] = [
  {
    question: "Where do you deliver?",
    answer:
      "We have direct pickup and doorstep delivery in Calabar and Uyo. For selected other destinations, we can facilitate third-party waybill arrangements, subject to availability.",
    link: { phrase: "Calabar and Uyo", href: "/coverage" },
  },
  {
    question: "How much does delivery cost?",
    answer:
      "Fees depend on pickup location, destination, distance, package and delivery arrangement. Request a delivery quote and we'll confirm with you.",
    link: { phrase: "Request a delivery quote", href: "/contact" },
  },
  {
    question: "Do you offer same-day delivery?",
    answer:
      "Same-day delivery is available for eligible orders, subject to location, booking time, route availability and operational capacity. Contact us to confirm availability before making your arrangements.",
  },
  {
    question: "Is Cash on Delivery available?",
    answer:
      "Cash on Delivery is available for eligible deliveries in Calabar, subject to applicable terms and conditions. Please contact us to confirm availability for other locations.",
  },
  {
    question: "Do you provide proof of delivery?",
    answer:
      "Delivery confirmation is provided where applicable to the delivery arrangement. Processes may differ between direct deliveries and third-party arrangements.",
  },
  {
    question: "How does waybill delivery work?",
    answer:
      "For selected destinations outside Calabar and Uyo, GIDS Logistics can facilitate delivery through third-party transport and waybill arrangements.",
    link: { phrase: "third-party transport and waybill arrangements", href: "/waybill" },
  },
  {
    question: "How do I pay?",
    answer:
      "Payment arrangements depend on the type of delivery and are confirmed with you before processing. For waybill deliveries, see our Waybill page.",
    link: { phrase: "Waybill page", href: "/waybill" },
  },
  {
    question: "What are your operating hours?",
    answer: "Please call or message us on WhatsApp to confirm availability.",
  },
  {
    question: "What happens if a delivery can't be completed?",
    answer: "Please contact us and we'll discuss the situation with you.",
  },
  {
    question: "Are you a call-centre or customer-service company?",
    answer: "No. GIDS Logistics is a delivery service company.",
  },
];

function FaqAnswer({ entry }: { entry: (typeof faqEntries)[number] }) {
  if (!entry.link) return <p>{entry.answer}</p>;

  const linkStart = entry.answer.indexOf(entry.link.phrase);
  const beforeLink = entry.answer.slice(0, linkStart);
  const afterLink = entry.answer.slice(linkStart + entry.link.phrase.length);

  return (
    <p>
      {beforeLink}
      <Link className="faq-answer__link" href={entry.link.href}>{entry.link.phrase}</Link>
      {afterLink}
    </p>
  );
}

export function FaqPageContent() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return (
    <div className="information-page">
      <PageHero title="Frequently Asked Questions" />
      <section className="home-section home-section--light" aria-label="Frequently Asked Questions">
        <div className="home-container">
          <div className="faq-list">
            {faqEntries.map((entry) => (
              <details className="faq-item" key={entry.question}>
                <summary><h2>{entry.question}</h2></summary>
                <div className="faq-answer"><FaqAnswer entry={entry} /></div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <PageCallToAction />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
