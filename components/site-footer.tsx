import Image from "next/image";
import Link from "next/link";
import { contactPhone, footerNavigation, socialLinks, whatsappPhone } from "@/components/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link className="site-footer__logo-link" href="/" aria-label="GIDS Logistics home">
            <Image
              className="site-logo"
              src="/gids-logo-dark.png"
              alt="GIDS Logistics"
              width={240}
              height={64}
            />
          </Link>
          <p className="site-footer__handle">@gidslogistics</p>
        </div>

        <div className="site-footer__contact">
          <a href={`tel:${contactPhone}`}>{contactPhone}</a>
          <a
            href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent("Hello GIDS Logistics, I would like to make an enquiry.\nReferred by (if any): ")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <div className="site-footer__socials" aria-label="Social media">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <nav className="site-footer__navigation" aria-label="Footer navigation">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
