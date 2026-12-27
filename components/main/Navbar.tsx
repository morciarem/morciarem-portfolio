"use client";

import React, { useState } from "react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import ButtonLink from "@/components/ui/ButtonLink";
import TextLink from "@/components/ui/TextLink";
import { profile } from "@/data/profile";

const navLinks = [
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header
            className="site-header"
            onKeyDown={(event) => {
                if (event.key === "Escape" && menuOpen) {
                    setMenuOpen(false);
                    event.currentTarget.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
                }
            }}
        >
            <Container className="site-header__inner">
                <a href="#home" className="site-brand">
                    {profile.name}
                </a>

                <nav aria-label="Main navigation" className="site-nav">
                    {navLinks.map((link) => (
                        <TextLink key={link.name} href={link.href} className="site-nav__link">
                            {link.name}
                        </TextLink>
                    ))}
                </nav>

                <div className="site-header__actions">
                    <TextLink href={profile.links.github} target="_blank" rel="noreferrer" className="site-nav__link">
                        GitHub <span aria-hidden="true">↗</span>
                    </TextLink>
                    <TextLink href={profile.links.linkedin} target="_blank" rel="noreferrer" className="site-nav__link">
                        LinkedIn <span aria-hidden="true">↗</span>
                    </TextLink>
                    <ButtonLink href={profile.links.cvRequest} variant="secondary" className="header-cv-link">
                        Request CV
                    </ButtonLink>
                </div>

                <Button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen
                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        }
                    </svg>
                </Button>
            </Container>

            <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className="mobile-menu"
                hidden={!menuOpen}
            >
                {navLinks.map((link) => (
                    <TextLink
                        key={link.name}
                        href={link.href}
                        className="mobile-menu__link"
                        onClick={(event) => {
                            setMenuOpen(false);
                            const destination = document.getElementById(
                                event.currentTarget.hash.slice(1),
                            );
                            if (destination) {
                                window.requestAnimationFrame(() => {
                                    destination.querySelector<HTMLElement>("h2")?.focus();
                                });
                            }
                        }}
                    >
                        {link.name}
                    </TextLink>
                ))}
                <TextLink href={profile.links.github} target="_blank" rel="noreferrer" className="mobile-menu__link">
                    GitHub ↗
                </TextLink>
                <TextLink href={profile.links.linkedin} target="_blank" rel="noreferrer" className="mobile-menu__link">
                    LinkedIn ↗
                </TextLink>
                <ButtonLink
                    href={profile.links.cvRequest}
                    variant="secondary"
                    onClick={() => setMenuOpen(false)}
                >
                    Request CV by email
                </ButtonLink>
            </nav>
        </header>
    );
};

export default Navbar;
