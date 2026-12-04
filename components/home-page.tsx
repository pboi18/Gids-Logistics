import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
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

const reasonsToChooseGids = [
  "Responsible handling",
  "Clear communication",
  "Dependable arrangements",
  "Local presence",
  "Delivery confirmation where applicable",
];

function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <Image
        className="home-hero__image"
        src="/images/gids-hero-banner.jpg"
        alt="GIDS Logistics delivery rider with a motorcycle"
        fill
        priority
        sizes="100vw"
      />
      <div className="home-hero__overlay" aria-hidden="true" />
      <div className="home-hero__content">
        <p className="home-hero__eyebrow">GIDS LOGISTICS</p>
        <h1 id="home-title">Your Packages. Our Responsibility.</h1>
        <p className="home-hero__tagline">...Your reliable logistics partner.</p>
        <p className="home-hero__description">
          Reliable pickup and delivery services for individuals, online vendors and businesses in
          Calabar and Uyo. Whether you&apos;re sending a personal package, fulfilling customer orders
          or looking for a dependable delivery company for your business, GIDS Logistics is here to
          make the process easier.
        </p>
        <div className="home-hero__actions">
          <Link className="button button--primary" href="/contact">
            BOOK A DELIVERY
          </Link>
          <Link className="button button--outline button--outline-dark" href="/partner-with-us">
            PARTNER WITH US
          </Link>
        </div>
      </div>
    </section>
  );
}

function LocationsSection() {
  return (
    <section className="home-section home-section--light" aria-labelledby="locations-title">
      <div className="home-container">
        <div className="section-heading">
          <p className="section-kicker">WHERE WE OPERATE</p>
          <h2 id="locations-title">Local pickup and delivery.</h2>
        </div>
        <div className="location-grid">
          <article className="location-card">
            <p className="location-card__service">Direct pickup and delivery</p>
            <h3>Calabar</h3>
            <p>Cross River State</p>
          </article>
          <article className="location-card">
            <p className="location-card__service">Direct pickup and delivery</p>
            <h3>Uyo</h3>
            <p>Akwa Ibom State</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="home-section home-section--dark" aria-labelledby="services-title">
      <div className="home-container">
        <div className="section-heading">
          <p className="section-kicker">WHAT WE DO</p>
          <h2 id="services-title">Delivery solutions for everyday needs.</h2>
        </div>
        <div className="service-grid">
          {serviceCards.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="home-section home-section--light" aria-labelledby="why-title">
      <div className="home-container why-grid">
        <figure className="why-photo">
          <Image
            src="/images/gids-about-banner.jpg"
            alt="GIDS Logistics team member ready for a delivery"
            fill
            sizes="(max-width: 680px) calc(100vw - 2.25rem), (max-width: 1440px) 39vw, 560px"
          />
        </figure>
        <div className="why-content">
          <p className="section-kicker">WHY CHOOSE GIDS</p>
          <h2 id="why-title">A dependable delivery partner, close to home.</h2>
          <ul className="reason-list">
            {reasonsToChooseGids.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SameDaySection() {
  return (
    <section className="home-section home-section--dark same-day" aria-labelledby="same-day-title">
      <div className="home-container same-day__inner">
        <p className="section-kicker">SAME-DAY DELIVERY</p>
        <h2 id="same-day-title">Need it delivered today?</h2>
        <p>
          Same-day delivery is available for eligible orders, subject to location, booking time,
          route availability and operational capacity. Contact us to confirm availability before
          making your arrangements.
        </p>
        <Link className="text-link text-link--light" href="/contact">
          Contact us to check availability <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}

function CoverageSection() {
  return (
    <section className="home-section home-section--light" aria-labelledby="coverage-title">
      <div className="home-container coverage-grid">
        <div>
          <p className="section-kicker">COVERAGE</p>
          <h2 id="coverage-title">Direct service, with waybill options beyond.</h2>
        </div>
        <div className="coverage-content">
          <p>
            Direct pickup and delivery are available in Calabar and Uyo. Other destinations are
            handled through third-party waybill arrangements; direct service is limited to these
            two locations.
          </p>
          <div className="coverage-links">
            <Link className="text-link" href="/coverage">
              View coverage <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/waybill">
              Waybill arrangements <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnershipsSection() {
  return (
    <section className="home-section home-section--dark partnerships" aria-labelledby="partnerships-title">
      <div className="home-container partnerships__inner">
        <div>
          <p className="section-kicker">BUSINESS PARTNERSHIPS</p>
          <h2 id="partnerships-title">Let&apos;s talk about your delivery needs.</h2>
          <p>
            Online vendors and businesses are invited to discuss delivery arrangements for their
            customer orders.
          </p>
        </div>
        <Link className="button button--outline button--outline-dark" href="/partner-with-us">
          PARTNER WITH US
        </Link>
      </div>
    </section>
  );
}

const customerTestimonials = [
  {
    name: "Fortune Ojong",
    quote:
      "They offer The best logistics service ever!! The best part is their sincerity, if the rider won't be able to meet up.. they let you know before hand. Their deliveries are swift and very affordable. I highly recommend!!",
  },
  {
    name: "Tolulope Oluwanifemi",
    quote: "It's reliable and trustworthy",
  },
];

function TestimonialsSection() {
  return (
    <section className="home-section home-section--light testimonials" aria-labelledby="testimonials-title">
      <div className="home-container">
        <div className="section-heading">
          <h2 id="testimonials-title">What customers say</h2>
        </div>
        <div className="testimonial-grid">
          {customerTestimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <div className="testimonial-card__rating" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} aria-hidden="true" fill="currentColor" />
                ))}
              </div>
              <blockquote>
                <p>{testimonial.quote}</p>
              </blockquote>
              <footer className="testimonial-card__footer">
                <span className="testimonial-card__name">{testimonial.name}</span>
                <span className="testimonial-card__source">Google review</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="home-section home-section--light final-cta" aria-labelledby="final-cta-title">
      <div className="home-container final-cta__inner">
        <h2 id="final-cta-title">Ready to send a package?</h2>
        <div className="final-cta__actions">
          <Link className="button button--primary" href="/contact">
            BOOK A DELIVERY
          </Link>
          <WhatsAppButton label="WHATSAPP" className="button button--outline" />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="home-page">
      <HomeHero />
      <LocationsSection />
      <ServicesSection />
      <WhyChooseSection />
      <SameDaySection />
      <CoverageSection />
      <PartnershipsSection />
      <TestimonialsSection />
      <FinalCallToAction />
    </div>
  );
}
