import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const path = "/hotels-in-oceanside-oregon";

const description =
  "Discover a relaxing coastal stay at Three Arch Inn in Oceanside, Oregon. Enjoy comfortable rooms, ocean views, beach access, and nearby coastal attractions.";

const roomOptions = [
  {
    name: "1. One King Bedroom Apartment",
    description:
      "This spacious 600-square-foot apartment provides a comfortable setting for guests who appreciate additional living space. It features a full kitchen and a private balcony, offering a practical option for longer stays or guests who prefer apartment-style accommodation.",
    image: "/images/rooms/room6-living1.png",
    alt: "Living area in the One King Bedroom Apartment",
  },
  {
    name: "2. King Loft Studio – Room 1",
    description:
      "This 355-square-foot loft studio features a distinctive layout, a full kitchen, a private balcony, and a queen sofa sleeper. With sleeping space for up to five guests, it provides flexibility for families and small groups.",
    image: "/images/rooms/room1-living.webp",
    alt: "King Loft Studio Room 1 living space",
  },
  {
    name: "3. King Standard Room – Room 2",
    description:
      "This 320-square-foot room features a king bed, an ocean-view window, and a twin pull-out chair. It accommodates up to four guests and is pet-friendly.",
    image: "/images/rooms/room2-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 2",
  },
  {
    name: "4. King Standard Room – Room 3",
    description:
      "This 285-square-foot accommodation includes a king bed, an ocean-view window, and a twin pull-out chair. It sleeps up to three guests and welcomes pets.",
    image: "/images/rooms/room3-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 3",
  },
  {
    name: "5. King Loft Studio – Room 4",
    description:
      "A 285-square-foot loft-style accommodation featuring a unique layout, private balcony, and queen sofa sleeper. It sleeps up to four guests.",
    image: "/images/rooms/room4-living.webp",
    alt: "King Loft Studio Room 4 living area",
  },
  {
    name: "6. Two Queen Bedroom Apartment – Room 5",
    description:
      "This 500-square-foot apartment features two queen beds, a full kitchen, and a private patio. It sleeps up to four guests and is pet-friendly.",
    image: "/images/rooms/room5-bedroom.webp",
    alt: "Two queen beds in the Two Queen Bedroom Apartment",
  },
  {
    name: "7. One King Bedroom Apartment – Room 6",
    description:
      "This spacious 600-square-foot apartment includes a king bed, a full kitchen, a private balcony, and two queen sofa sleepers. It accommodates a maximum of six guests and welcomes pets.",
    image: "/images/rooms/room6-bedroom.webp",
    alt: "Bedroom in the One King Bedroom Apartment",
  },
];

const destinationReasons = [
  "Beautiful Pacific Ocean views and dramatic coastal scenery.",
  "Access to sandy beaches and shoreline walking areas.",
  "Opportunities to explore tide pools and observe marine life.",
  "Views of the iconic Three Arch Rocks National Wildlife Refuge.",
  "Convenient access to nearby attractions around Tillamook County.",
  "A peaceful setting for couples, families, and individual travelers.",
];

const nearbyAttractions = [
  {
    title: "Cape Meares Lighthouse:",
    text: "Discover a scenic coastal landmark surrounded by beautiful natural scenery. The area is known for its ocean views and opportunities to appreciate the rugged coastline.",
    image: "/images/hero-coast.jpg",
    alt: "Scenic Oregon Coast near Cape Meares Lighthouse",
  },
  {
    title: "Tillamook Creamery:",
    text: "Visit one of the region's well-known attractions to learn about local dairy production and enjoy its famous cheese and ice cream.",
    image: "/images/inn-exterior.jpg",
    alt: "Three Arch Inn in Oceanside, near Tillamook attractions",
  },
];

const propertyFeatures = [
  "Comfortable accommodations with six unique room configurations.",
  "Selected rooms with ocean-view windows.",
  "Private balconies and patios in selected rooms.",
  "Convenient beach access approximately 100 feet away.",
  "Recently renovated interiors.",
  "Homemade breakfast with local ingredients.",
  "Designated pet-friendly rooms.",
  "Full kitchens in selected apartments.",
  "Convenient access to Oceanside and Tillamook attractions.",
];

const faqs = [
  {
    question: "1. Where can I find hotels in Oceanside, Oregon?",
    answer:
      "Three Arch Inn is an accommodation option in Oceanside, Oregon, offering six unique rooms, ocean views, convenient beach access, and apartment-style accommodation options.",
  },
  {
    question: "2. Does Three Arch Inn offer ocean-view rooms?",
    answer:
      "Yes. Several accommodations feature ocean-view windows, while selected rooms also include private balconies or patios.",
  },
  {
    question: "3. How far is Three Arch Inn from the beach?",
    answer:
      "Three Arch Inn is approximately 100 feet from beach access, with a private path leading toward the beach.",
  },
  {
    question: "4. Are there pet-friendly hotels in Oceanside, Oregon?",
    answer:
      "Three Arch Inn offers designated pet-friendly rooms. Contact the property directly to confirm pet policies and availability before booking.",
  },
  {
    question: "5. How far is Oceanside from Tillamook?",
    answer:
      "Oceanside is approximately nine miles from Tillamook, making it convenient for visitors who want additional dining, shopping, and local attractions.",
  },
  {
    question: "6. Is Three Arch Inn suitable for families?",
    answer:
      "Yes. The property offers different room configurations, including loft studios and apartments with additional sleeping arrangements. Some accommodations can sleep larger groups.",
  },
  {
    question: "7. How can I reserve a room at Three Arch Inn?",
    answer:
      "Visit the official Three Arch Inn website and use the Check Availability or Book Now option to explore available accommodations.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LodgingBusiness",
      name: "Three Arch Inn",
      description,
      telephone: "+1-888-406-8795",
      email: "info@threearchinn.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1505 Pacific Ave",
        addressLocality: "Oceanside",
        addressRegion: "OR",
        postalCode: "97134",
        addressCountry: "US",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question.replace(/^\d+\.\s/, ""),
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-serif text-3xl font-light leading-tight text-foreground md:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}

export const metadata: Metadata = {
  title: "Hotels in Oceanside, Oregon | Three Arch Inn",
  description,
  keywords: [
    "hotels in Oceanside Oregon",
    "Oceanside Oregon accommodation",
    "Oceanside Oregon lodging",
    "where to stay in Oceanside Oregon",
  ],
  alternates: { canonical: path },
  openGraph: {
    title: "Hotels in Oceanside, Oregon | Three Arch Inn",
    description,
    type: "website",
  },
};

export default function HotelsInOceansidePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative flex min-h-[78vh] items-end">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-coast.jpg"
            alt="Oregon Coast shoreline near Oceanside, Oregon"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-foreground/10" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:pb-24">
          <h1 className="mb-6 max-w-5xl font-serif text-4xl font-light leading-tight text-card sm:text-5xl md:text-6xl">
            Hotels in Oceanside, Oregon: Discover a Relaxing Coastal Stay at
            Three Arch Inn
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-card/85 md:text-lg">
            Planning a trip to the beautiful Oregon Coast? Finding the right
            accommodation can make your coastal vacation even more memorable.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Whether you are planning a romantic weekend, a family getaway, or
              a peaceful retreat by the Pacific Ocean, Oceanside, Oregon,
              offers a wonderful setting for slowing down and enjoying the
              natural beauty of the coastline.
            </p>
            <p>
              Among the places to stay in this charming coastal community, Three
              Arch Inn offers a welcoming accommodation experience with
              beautiful ocean views, thoughtfully designed rooms, convenient
              beach access, and the comfort of a home-like environment.
            </p>
            <p>
              Located at 1505 Pacific Ave, Oceanside, Oregon 97134, Three Arch
              Inn provides a relaxing base for exploring the surrounding
              coastline, enjoying scenic beach walks, discovering local
              attractions, and experiencing the distinctive beauty of Three
              Arch Rocks.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/featured-ocean-view.jpg"
              alt="Beautiful ocean view from Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/coastal-rocks.jpg"
              alt="Three Arch Rocks and the dramatic Oceanside coastline"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Why Choose Oceanside, Oregon for Your Coastal Getaway?
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a small coastal community known for its dramatic
                ocean scenery, peaceful atmosphere, and spectacular views of
                the Pacific Northwest coastline. Unlike larger tourist
                destinations, Oceanside offers a more relaxed environment where
                visitors can spend time enjoying the beach, watching the waves,
                exploring tide pools, and appreciating the surrounding natural
                landscape.
              </p>
              <p>
                The community is especially appealing to travelers who want to
                step away from busy schedules and enjoy a slower vacation
                experience.
              </p>
              <p>Some of the reasons visitors choose Oceanside include:</p>
            </div>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              {destinationReasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              If you are searching for hotels in Oceanside, Oregon, choosing
              accommodation close to the beach can help you make the most of
              your time along the coast.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading className="mb-5">
              Stay at Three Arch Inn: Your Comfortable Oceanside Accommodation
            </SectionHeading>
            <p className="leading-relaxed text-muted-foreground">
              Three Arch Inn combines the charm of a small coastal property
              with thoughtfully updated accommodations. The inn features six
              unique rooms, each designed to provide a comfortable place to
              relax after a day exploring the Oregon Coast.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The property offers a welcoming atmosphere where guests can enjoy
              the coastal surroundings without feeling disconnected from the
              comforts of home.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Each room has its own layout and features, making it easier for
              different types of travelers to find accommodation suited to
              their needs.
            </p>
          </div>
          <h3 className="mb-8 text-center font-serif text-2xl font-light text-foreground md:text-3xl">
            Explore Our Six Unique Rooms
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roomOptions.map((room) => (
              <article
                key={room.name}
                className="overflow-hidden rounded-sm border border-border bg-card"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="p-6">
                  <h4 className="mb-3 font-serif text-xl font-light text-foreground md:text-2xl">
                    {room.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {room.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
            Contact Three Arch Inn to confirm room availability, occupancy
            details, and the most suitable accommodation for your group.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Enjoy Beautiful Ocean Views and Convenient Beach Access
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                One of the highlights of staying at Three Arch Inn is the
                opportunity to enjoy the surrounding coastal landscape.
              </p>
              <p>
                The property is located approximately 100 feet from beach
                access, with a private path leading directly toward the beach.
                This makes it convenient to enjoy a morning shoreline walk,
                spend time watching the waves, or visit the beach during the
                quieter hours of the day.
              </p>
              <p>
                The Oregon Coast is known for its changing weather, dramatic
                skies, and beautiful sunsets. Every visit offers a slightly
                different view of the Pacific Ocean.
              </p>
              <p>
                Guests can enjoy the natural surroundings, take photographs,
                explore the shoreline, and simply spend time appreciating the
                peaceful coastal atmosphere.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/hero-beach.jpg"
              alt="Oceanside Beach and the Pacific Ocean"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/hero-ocean-view.jpg"
              alt="Three Arch Rocks offshore from Oceanside"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Discover Three Arch Rocks and Local Wildlife
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is closely associated with Three Arch Rocks National
                Wildlife Refuge, an iconic coastal landmark visible from the
                surrounding shoreline.
              </p>
              <p>
                The offshore rock formations provide important habitat for
                seabirds and marine wildlife, including puffins, seals, and sea
                lions.
              </p>
              <p>
                Wildlife watching is a memorable part of visiting this area.
                Guests can bring their own binoculars or borrow binoculars from
                Three Arch Inn to observe the surrounding coastal environment.
              </p>
              <p>
                Wildlife sightings can vary depending on the season, weather,
                and natural conditions, making every visit a different
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading className="mb-10 text-center">
            Explore Nearby Attractions Around Oceanside
          </SectionHeading>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-muted-foreground">
            Staying in Oceanside also makes it possible to explore other
            popular destinations throughout Tillamook County.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {nearbyAttractions.map((attraction) => (
              <article
                key={attraction.title}
                className="relative min-h-64 overflow-hidden rounded-sm"
              >
                <Image
                  src={attraction.image}
                  alt={attraction.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-6 leading-relaxed text-card">
                  <strong>{attraction.title}</strong> {attraction.text}
                </p>
              </article>
            ))}
            <article className="rounded-sm border border-border bg-card p-6 md:col-span-2">
              <p className="leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Tillamook:</strong>{" "}
                Approximately nine miles from Oceanside, Tillamook offers
                additional dining, shopping, and visitor experiences. It is a
                convenient destination for guests looking for more restaurant
                choices and takeout options.
              </p>
            </article>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
            These attractions provide opportunities to experience more of the
            Oregon Coast while keeping Oceanside as your accommodation base.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 relative aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/breakfast.jpg"
              alt="Breakfast at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Dining During Your Stay in Oceanside
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Food is an important part of any vacation, and planning ahead
                can make your stay more convenient.
              </p>
              <p>
                The Current Cafe is a local breakfast and daytime option, with
                operating hours from 8:00 AM to 3:00 PM. Guests can consider
                visiting for breakfast or an early meal.
              </p>
              <p>
                For additional lunch and dinner choices, Tillamook is
                approximately nine miles away and offers a wider selection of
                dining and takeout options.
              </p>
              <p>
                Dining availability in Oceanside is limited, so guests planning
                evening meals should consider exploring Tillamook rather than
                assuming restaurants in Oceanside will be open for dinner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              A Convenient Location for Couples, Families, and Pet Owners
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Three Arch Inn offers different accommodation layouts for
                different travel needs.
              </p>
              <p>
                Couples can enjoy the intimate coastal atmosphere and ocean
                views. Families can choose from loft studios and
                apartment-style rooms with additional sleeping arrangements.
                Guests traveling with pets can select from the designated
                pet-friendly accommodations.
              </p>
              <p>
                The availability of kitchens in selected apartments also
                provides additional flexibility for guests who prefer preparing
                some of their own meals.
              </p>
              <p>
                Whether you are visiting for a short weekend or planning a
                longer coastal vacation, Three Arch Inn offers a comfortable
                place to return to after exploring the area.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/rooms/room6-living2.png"
              alt="Apartment living room at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/rooms/room1-kitchen.webp"
              alt="Full kitchen in an apartment at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Plan Your Stay at Three Arch Inn
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                If you are searching for hotels in Oceanside, Oregon, consider
                making Three Arch Inn your coastal home away from home.
              </p>
              <p>
                Enjoy thoughtfully designed accommodations, beautiful ocean
                views, convenient beach access, and opportunities to explore
                some of the most memorable attractions along the Oregon Coast.
              </p>
              <p>
                Located at 1505 Pacific Ave, Oceanside, Oregon 97134, Three Arch
                Inn is approximately 90 minutes from Portland.
              </p>
              <p>Book your Oceanside coastal getaway today.</p>
              <p>
                Visit our website to explore available rooms and check
                availability.
              </p>
            </div>
            <address className="mt-6 space-y-2 text-sm not-italic text-muted-foreground">
              <p>
                Phone: <a href="tel:+18884068795">1-888-406-8795</a>
              </p>
              <p>
                Email:{" "}
                <a href="mailto:info@threearchinn.com">info@threearchinn.com</a>
              </p>
            </address>
            <Button
              className="mt-6 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <Link href="/rooms">Check Availability</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <SectionHeading>Frequently Asked Questions</SectionHeading>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="border-border"
              >
                <AccordionTrigger className="py-5 text-left font-serif text-xl font-normal text-foreground hover:no-underline md:text-2xl">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-6 text-sm tracking-widest uppercase text-muted-foreground">
            Continue exploring
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/ocean-view-hotel-oceanside-oregon"
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="mb-2 font-serif text-2xl font-light text-foreground">
                Ocean view rooms
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore accommodations with selected views of the Pacific.
              </p>
            </Link>
            <Link
              href="/beach-hotel-oceanside-oregon"
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="mb-2 font-serif text-2xl font-light text-foreground">
                Steps from the sand
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A beach hotel with a private path about 100 feet from the door.
              </p>
            </Link>
            <Link
              href="/rooms"
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="mb-2 font-serif text-2xl font-light text-foreground">
                All six rooms
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Studios, king rooms, and apartment suites with kitchens.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
      <Script
        src="https://v2.reservationkey.com/p/embed.js"
        strategy="afterInteractive"
      />
    </main>
  );
}
