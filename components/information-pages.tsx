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

function PageCallToAction() {
  return (
    <section className="home-section home-section--light page-cta" aria-label="Contact options">
      <div className="home-container page-cta__actions">
        <Link className="button button--primary" href="/contact">
          Book a Delivery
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
