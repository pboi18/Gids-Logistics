"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryNavigation } from "@/components/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__top">
          <Link
            className="site-header__logo-link"
            href="/"
            aria-label="GIDS Logistics home"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              className="site-logo"
              src="/gids-logo-light.png"
              alt="GIDS Logistics"
              width={240}
              height={64}
              priority
            />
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
            <Link className="button button--primary" href="/contact">
              Book a Delivery
            </Link>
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
