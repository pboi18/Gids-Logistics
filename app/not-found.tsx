import Link from "next/link";
import { createNotFoundMetadata } from "@/components/site-config";

export const metadata = createNotFoundMetadata();

export default function NotFound() {
  return (
    <section className="not-found-page home-section--dark" aria-labelledby="not-found-title">
      <div className="home-container not-found-page__inner">
        <p className="section-kicker">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className="not-found-page__message">We couldn&apos;t find the page you requested.</p>
        <div className="not-found-page__actions">
          <Link className="button button--primary" href="/">Home</Link>
          <Link className="button button--outline button--outline-dark" href="/contact">Contact</Link>
        </div>
      </div>
    </section>
  );
}
