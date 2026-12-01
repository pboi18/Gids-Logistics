import Image from "next/image";

export default function HomePage() {
  return (
    <section className="home-placeholder" aria-labelledby="home-title">
      <Image
        className="home-placeholder__image"
        src="/images/gids-hero-banner.jpg"
        alt="GIDS Logistics delivery rider with a motorcycle"
        fill
        priority
        sizes="100vw"
      />
      <div className="home-placeholder__scrim" />
      <div className="home-placeholder__content">
        <h1 id="home-title">Home</h1>
        <h2>Home page coming soon</h2>
      </div>
    </section>
  );
}
