"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Check, Phone } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type LandingImage = {
  src: string;
  alt: string;
};

export type SeoLandingContent = {
  hero: {
    image: LandingImage;
    eyebrow: string;
    title: string;
    titleItalic: string;
    lead: string;
  };
  stats: { value: string; label: string }[];
  intro: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    paragraphs: string[];
    image: LandingImage;
  };
  reasons: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    paragraphs: string[];
    bullets: string[];
    image: LandingImage;
  };
  gallery: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    images: LandingImage[];
  };
  story: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    paragraphs: string[];
    image: LandingImage;
    secondaryImage: LandingImage;
  };
  spots?: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    items: { title: string; text: string; image: LandingImage }[];
  };
  details?: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
  cta: { title: string; body: string };
  related: { href: string; label: string; text: string }[];
};

function openBooking() {
  document.getElementById("rk-book-now")?.click();
}

function SectionHeading({
  eyebrow,
  title,
  titleItalic,
}: {
  eyebrow: string;
  title: string;
  titleItalic: string;
}) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground leading-tight">
        {title} <span className="italic">{titleItalic}</span>
      </h2>
    </div>
  );
}

export function SeoLanding({ content }: { content: SeoLandingContent }) {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative min-h-[88vh] flex items-end">
        <div className="absolute inset-0">
          <Image
            src={content.hero.image.src}
            alt={content.hero.image.alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-foreground/10" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24 pt-32">
          <p className="text-xs md:text-sm tracking-[0.22em] uppercase text-card/80 mb-4">
            {content.hero.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-card leading-[1.05] max-w-4xl mb-6">
            {content.hero.title}
            <span className="block italic mt-2">{content.hero.titleItalic}</span>
          </h1>
          <p className="text-base md:text-lg text-card/85 max-w-2xl mb-8 leading-relaxed">
            {content.hero.lead}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-card text-foreground hover:bg-card/90 px-8 text-base"
              onClick={openBooking}
            >
              Check Availability
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-card/50 text-card bg-transparent hover:bg-card/10 px-8 text-base"
              asChild
            >
              <a href="tel:+18884068795">Call 1 888-406-8795</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 divide-x divide-border">
            {content.stats.map((stat) => (
              <div key={stat.label} className="text-center py-8 md:py-10 px-2">
                <p className="font-serif text-2xl md:text-4xl text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading
                eyebrow={content.intro.eyebrow}
                title={content.intro.title}
                titleItalic={content.intro.titleItalic}
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {content.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-sm overflow-hidden">
                <Image
                  src={content.intro.image.src}
                  alt={content.intro.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-accent/30 rounded-sm -z-10 hidden md:block" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] relative rounded-sm overflow-hidden">
                <Image
                  src={content.reasons.image.src}
                  alt={content.reasons.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow={content.reasons.eyebrow}
                title={content.reasons.title}
                titleItalic={content.reasons.titleItalic}
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
                {content.reasons.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
              <ul className="space-y-3">
                {content.reasons.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </span>
                    <span className="text-sm md:text-base text-foreground/80 leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow={content.gallery.eyebrow}
            title={content.gallery.title}
            titleItalic={content.gallery.titleItalic}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {content.gallery.images.map((image, index) => (
              <div
                key={image.src}
                className={`relative overflow-hidden rounded-sm ${
                  index === 0
                    ? "col-span-2 row-span-2 min-h-[240px] md:min-h-[460px]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {content.spots && (
        <section className="py-20 md:py-28 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading
              eyebrow={content.spots.eyebrow}
              title={content.spots.title}
              titleItalic={content.spots.titleItalic}
            />
            <div className="grid md:grid-cols-3 gap-6">
              {content.spots.items.map((item) => (
                <article
                  key={item.title}
                  className="bg-card border border-border rounded-sm overflow-hidden"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-light text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`py-20 md:py-28 ${content.spots ? "bg-background" : "bg-secondary/50"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading
                eyebrow={content.story.eyebrow}
                title={content.story.title}
                titleItalic={content.story.titleItalic}
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {content.story.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Button
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                  asChild
                >
                  <Link href="/rooms">Explore Our Rooms</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src={content.story.image.src}
                  alt={content.story.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden mt-8">
                <Image
                  src={content.story.secondaryImage.src}
                  alt={content.story.secondaryImage.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {content.details && (
        <section className="py-16 md:py-20 bg-background border-y border-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-8 text-center">
              Planning your stay
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {content.details.map((detail) => (
                <div
                  key={detail.label}
                  className="bg-secondary/60 border border-border rounded-sm p-6"
                >
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    {detail.label}
                  </p>
                  <p className="font-serif text-2xl font-light text-foreground">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Questions
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
              Frequently Asked <span className="italic">Questions</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {content.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border">
                <AccordionTrigger className="font-serif text-xl md:text-2xl font-normal text-foreground hover:no-underline py-5 text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={content.gallery.images[0].src}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/75" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-card">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-6 leading-tight">
            {content.cta.title}
          </h2>
          <p className="text-card/80 leading-relaxed mb-8">{content.cta.body}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-card text-foreground hover:bg-card/90 px-8"
              onClick={openBooking}
            >
              Book Online
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-card/50 text-card bg-transparent hover:bg-card/10 px-8"
              asChild
            >
              <a href="tel:+18884068795" className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4" />
                1 888-406-8795
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-6">
            Continue exploring
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {content.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-card border border-border rounded-sm p-6 hover:border-accent/50 transition-colors"
              >
                <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                  {link.label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{link.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <Script id="reservation-key-config" strategy="afterInteractive">
        {`
          window.ReservationKeyConfig = {
            idAccount: 89449,
            idReservationPage: 120499,
            embedMode: "auto",
            drawerWidth: "full",
            searchView: "availability",
            triggerSelector: "#rk-book-now"
          };
        `}
      </Script>
      <Script src="https://v2.reservationkey.com/p/embed.js" strategy="afterInteractive" />
    </main>
  );
}
