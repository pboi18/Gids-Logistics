"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryNavigation } from "@/components/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__top">
          <Link
            className="wordmark"
            href="/"
            aria-label="GIDS Logistics home"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="wordmark__name">GIDS</span>
            <span className="wordmark__descriptor">LOGISTICS</span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span className="sr-only">Menu</span>
          </button>

          <div className="site-header__actions">
            <WhatsAppButton label="Book a Delivery" className="button button--primary" />
            <Link className="button button--outline" href="/partner-with-us">
              Partner With Us
            </Link>
          </div>
        </div>

        <nav
          id="primary-navigation"
          className={`primary-navigation${isMenuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {primaryNavigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={isActive ? "primary-navigation__link is-active" : "primary-navigation__link"}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
