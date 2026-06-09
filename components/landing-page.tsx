"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { siteConfig } from "@/lib/site-config";
import { landingPageContent } from "@/lib/landing-page-content";

const landingImages = {
  heroPrimary: {
    src: "/images/Busy Registration Desk With Line.png",
    alt: "A busy event registration desk in Addis Ababa with attendees waiting in line.",
    sizes: "(min-width: 1024px) 34vw, 90vw",
  },
  heroSecondary: {
    src: "/images/QR Check-in At Event Entrance.png",
    alt: "An event volunteer checking in an attendee with a phone at an event entrance.",
    sizes: "(min-width: 1024px) 20vw, 70vw",
  },
  problemTop: {
    src: "/images/Manual Event Administration Table.png",
    alt: "A registration table covered with printed lists, notes, and a laptop spreadsheet.",
    sizes: "(min-width: 1024px) 22vw, 85vw",
  },
  problemBottom: {
    src: "/images/Workshop Room Filling Up.png",
    alt: "A workshop room in Addis Ababa with attendees seated while more people arrive.",
    sizes: "(min-width: 1024px) 16vw, 62vw",
  },
  problemSide: {
    src: "/images/Event Ticket Or Confirmation On Phone.png",
    alt: "A close-up of a smartphone showing an event ticket or confirmation in a live venue.",
    sizes: "(min-width: 1024px) 8vw, 30vw",
  },
} as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.5,
        ease: [0.16, 1, 0.3, 1],
        delay: reducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

function MotionAnchor({
  children,
  className,
  href,
  newTab = false,
}: {
  children: React.ReactNode;
  className: string;
  href: string;
  newTab?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!newTab) {
      return;
    }

    event.preventDefault();
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <motion.a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      className={className}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {children}
    </motion.a>
  );
}

function FramedImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/16 via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

function HeroMedia() {
  return (
    <div className="relative min-h-[25rem] overflow-hidden rounded-[2.25rem] border border-border bg-surface px-5 py-6 sm:px-8 sm:py-8">
      <div className="absolute left-0 right-0 top-0 h-4 bg-accent" />
      <div
        className="poster-grid absolute inset-0 opacity-55"
        aria-hidden="true"
      />
      <FramedImage
        src={landingImages.heroPrimary.src}
        alt={landingImages.heroPrimary.alt}
        sizes={landingImages.heroPrimary.sizes}
        priority
        objectPosition="center 38%"
        className="absolute inset-x-6 top-8 h-[46%] overflow-hidden rounded-[1.75rem] border border-border bg-background/70 shadow-[var(--shadow)]"
      />
      <FramedImage
        src={landingImages.heroSecondary.src}
        alt={landingImages.heroSecondary.alt}
        sizes={landingImages.heroSecondary.sizes}
        objectPosition="center 28%"
        className="absolute bottom-8 right-6 h-[42%] w-[58%] overflow-hidden rounded-[1.6rem] border border-border bg-background/40 shadow-[var(--shadow)]"
      />
      <div
        className="absolute bottom-[4.5rem] left-6 h-[26%] w-[28%] rounded-[1.2rem] border border-border bg-accent/85"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-8 right-[14%] w-px bg-border"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-12 left-[46%] h-px w-[34%] bg-border"
        aria-hidden="true"
      />
    </div>
  );
}

function TicketRail() {
  return (
    <div
      className="relative min-h-[17rem] overflow-hidden rounded-[2rem] border border-border bg-surface px-4 py-5"
      aria-hidden="true"
    >
      <div className="poster-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-x-4 top-4 h-3 bg-accent" />
      <FramedImage
        src={landingImages.problemTop.src}
        alt={landingImages.problemTop.alt}
        sizes={landingImages.problemTop.sizes}
        objectPosition="center 40%"
        className="absolute inset-x-4 top-11 h-[38%] overflow-hidden rounded-[1.25rem] border border-border bg-background/80"
      />
      <FramedImage
        src={landingImages.problemBottom.src}
        alt={landingImages.problemBottom.alt}
        sizes={landingImages.problemBottom.sizes}
        objectPosition="center 35%"
        className="absolute bottom-5 left-4 right-[28%] h-[26%] overflow-hidden rounded-[1.1rem] border border-border bg-background/55"
      />
      <FramedImage
        src={landingImages.problemSide.src}
        alt={landingImages.problemSide.alt}
        sizes={landingImages.problemSide.sizes}
        objectPosition="center"
        className="absolute bottom-5 right-4 top-[38%] w-[22%] overflow-hidden rounded-[1.1rem] border border-border bg-background/35"
      />
    </div>
  );
}

export function LandingPage() {
  const {
    navLinks,
    hero,
    problem,
    painPoints,
    solution,
    audiences,
    ctaSection,
    footer,
  } = landingPageContent;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#111111]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              className="font-display text-[2.1rem] leading-none tracking-[0.08em] text-foreground sm:text-[2.6rem]"
            >
              {landingPageContent.logo}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <nav
              aria-label="Primary"
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href === siteConfig.ctaUrl ? "_blank" : undefined
                  }
                  rel={
                    link.href === siteConfig.ctaUrl
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-sm font-semibold tracking-[0.08em] text-foreground/72 transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section
          id="top"
          className="mx-auto grid w-full max-w-[96rem] gap-10 px-4 pb-18 pt-8 sm:px-6 sm:pb-22 sm:pt-10 lg:grid-cols-[minmax(0,1.28fr)_minmax(18rem,0.72fr)] lg:gap-14 lg:px-8 lg:pb-28"
        >
          <Reveal className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <h1 className="font-display text-[4.2rem] uppercase leading-[0.9] tracking-[0.015em] text-foreground sm:text-[5.5rem] lg:text-[7.3rem] xl:text-[8.4rem]">
                {hero.headline}
              </h1>
              <p className="max-w-2xl text-[1.05rem] leading-8 text-foreground/78 sm:text-[1.18rem] sm:leading-9">
                {hero.subheadline}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:max-w-max">
              <MotionAnchor
                href={siteConfig.ctaUrl}
                className="cta-primary"
                newTab
              >
                {hero.primaryCta}
              </MotionAnchor>
              <p className="text-sm font-medium tracking-[0.08em] text-foreground/56">
                {hero.secondaryLine}
              </p>
            </div>
          </Reveal>

          <Reveal className="relative" delay={0.08}>
            <HeroMedia />
          </Reveal>
        </section>

        <section
          id="about"
          className="section-shell mx-auto grid w-full max-w-[96rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-20"
        >
          <Reveal>
            <p className="section-kicker">{problem.label}</p>
          </Reveal>
          <Reveal className="space-y-8" delay={0.04}>
            <h2 className="font-display max-w-5xl text-[3.1rem] leading-[0.94] tracking-[0.015em] text-foreground sm:text-[4.4rem] lg:text-[5.7rem]">
              {problem.headline}
            </h2>
            <div className="grid gap-6 border-t border-border pt-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(15rem,0.64fr)] lg:gap-10">
              <div className="space-y-6">
                {problem.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-3xl text-[1rem] leading-8 text-foreground/78 sm:text-[1.06rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <TicketRail />
            </div>
          </Reveal>
        </section>

        <section className="section-shell mx-auto w-full max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
            <p className="section-kicker">{painPoints.label}</p>
            <h2 className="font-display max-w-5xl text-[3rem] leading-[0.95] tracking-[0.015em] text-foreground sm:text-[4.2rem] lg:text-[5.4rem]">
              {painPoints.headline}
            </h2>
          </Reveal>
          <div className="mt-10 space-y-6">
            {painPoints.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article
                  className={[
                    "grid gap-5 rounded-[2rem] border border-border bg-surface/72 p-6 sm:p-8 lg:grid-cols-[7rem_minmax(0,1fr)] lg:gap-8",
                    index % 2 === 1 ? "lg:ml-[8%]" : "lg:mr-[8%]",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-4 lg:block">
                    <p className="font-display text-[2.7rem] leading-none tracking-[0.06em] text-accent sm:text-[3.3rem]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="h-px flex-1 bg-border lg:mt-6 lg:h-20 lg:w-px lg:flex-none" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-display text-[2.15rem] leading-[0.96] tracking-[0.02em] text-foreground sm:text-[2.7rem]">
                      {item.title}
                    </h3>
                    <p className="max-w-3xl text-[1rem] leading-8 text-foreground/78 sm:text-[1.05rem]">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="what-were-building"
          className="section-shell mx-auto grid w-full max-w-[96rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-20"
        >
          <Reveal>
            <p className="section-kicker">{solution.label}</p>
          </Reveal>
          <div className="space-y-8">
            <Reveal>
              <h2 className="font-display max-w-5xl text-[3.05rem] leading-[0.94] tracking-[0.015em] text-foreground sm:text-[4.2rem] lg:text-[5.5rem]">
                {solution.headline}
              </h2>
            </Reveal>
            <Reveal delay={0.04}>
              <p className="max-w-4xl text-[1rem] leading-8 text-foreground/78 sm:text-[1.07rem]">
                {solution.body}
              </p>
            </Reveal>
            <div className="space-y-6">
              {solution.features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.05}>
                  <article className="feature-strip grid gap-6 lg:grid-cols-[6.5rem_minmax(0,1fr)]">
                    <p className="font-display text-[2.6rem] leading-none tracking-[0.08em] text-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="space-y-4">
                      <h3 className="font-display text-[2.25rem] leading-[0.94] tracking-[0.02em] text-foreground sm:text-[2.9rem]">
                        {feature.title}
                      </h3>
                      <p className="max-w-3xl text-[1rem] leading-8 text-foreground/78 sm:text-[1.05rem]">
                        {feature.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell mx-auto w-full max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
            <p className="section-kicker">{audiences.label}</p>
            <h2 className="font-display max-w-5xl text-[3.05rem] leading-[0.94] tracking-[0.015em] text-foreground sm:text-[4.2rem] lg:text-[5.5rem]">
              {audiences.headline}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {audiences.items.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.04}
                className={[
                  "audience-panel",
                  index === 0 || index === 3 ? "xl:col-span-2" : "",
                ].join(" ")}
              >
                <article className="h-full rounded-[2rem] border border-border bg-surface/78 p-6 sm:p-8">
                  <h3 className="font-display text-[2rem] leading-[0.95] tracking-[0.02em] text-foreground sm:text-[2.5rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-[1rem] leading-8 text-foreground/78">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[96rem] px-4 pb-18 pt-8 sm:px-6 lg:px-8 lg:pb-24">
          <Reveal>
            <div className="rounded-[2.5rem] bg-accent px-6 py-8 text-[#111111] sm:px-8 sm:py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 lg:px-12 lg:py-12">
              <div className="space-y-5">
                <h2 className="font-display max-w-4xl text-[3.1rem] leading-[0.92] tracking-[0.015em] sm:text-[4.3rem] lg:text-[5.3rem]">
                  {ctaSection.headline}
                </h2>
                <p className="max-w-3xl text-[1rem] leading-8 text-[#111111]/82 sm:text-[1.06rem]">
                  {ctaSection.body}
                </p>
              </div>
              <div className="mt-8 flex flex-col justify-end gap-4 lg:mt-0">
                <MotionAnchor
                  href={siteConfig.ctaUrl}
                  className="cta-dark"
                  newTab
                >
                  {ctaSection.button}
                </MotionAnchor>
                <p className="text-sm font-semibold tracking-[0.08em] text-[#111111]/68">
                  {ctaSection.reassurance}
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border/70 pb-8 pt-8">
        <div className="mx-auto grid w-full max-w-[96rem] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12 lg:px-8">
          <Reveal className="space-y-3">
            <p className="font-display text-[2rem] tracking-[0.06em] text-foreground">
              {landingPageContent.logo}
            </p>
            <p className="max-w-3xl text-[0.98rem] leading-7 text-foreground/76">
              {footer.tagline}
            </p>
            <p className="text-[0.98rem] leading-7 text-foreground/76">
              {footer.status}
            </p>
          </Reveal>
          <Reveal className="space-y-3" delay={0.05}>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="block text-[0.98rem] leading-7 text-foreground transition-colors hover:text-accent"
            >
              {siteConfig.contactEmail}
            </a>
            <a
              href={siteConfig.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-[0.98rem] leading-7 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              {footer.formLink}
            </a>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
