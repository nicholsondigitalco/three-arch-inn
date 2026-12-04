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

const path = "/beach-hotel-oceanside-oregon";

const description =
  "Searching for a beach hotel in Oceanside, Oregon? Three Arch Inn offers comfortable accommodations, selected ocean views, and beach access about 100 feet away.";

const rooms = [
  {
    name: "One King Bedroom Apartment – 600 Square Feet",
    description:
      "This apartment provides additional living space, a full kitchen, and a private balcony. It is suitable for guests who prefer apartment-style accommodation.",
    image: "/images/rooms/room6-living1.png",
    alt: "Living area in the One King Bedroom Apartment",
  },
  {
    name: "King Loft Studio – Room 1",
    description:
      "A 355-square-foot loft studio featuring a full kitchen, private balcony, and queen sofa sleeper. It accommodates up to five guests.",
    image: "/images/rooms/room1-living.webp",
    alt: "Living space in King Loft Studio Room 1",
  },
  {
    name: "King Standard Room – Room 2",
    description:
      "This 320-square-foot pet-friendly room includes a king bed, ocean-view window, and twin pull-out chair. It accommodates up to four guests.",
    image: "/images/rooms/room2-bedroom.png",
    alt: "King bed in King Standard Room 2",
  },
  {
    name: "King Standard Room – Room 3",
    description:
      "This 285-square-foot pet-friendly room features a king bed, ocean-view window, and twin pull-out chair. It accommodates up to three guests.",
    image: "/images/rooms/room3-bedroom.png",
    alt: "King bed in King Standard Room 3",
  },
  {
    name: "King Loft Studio – Room 4",
    description:
      "This 285-square-foot loft studio features a unique layout, private balcony, and queen sofa sleeper. It accommodates up to four guests.",
    image: "/images/rooms/room4-living.webp",
    alt: "Loft living area in King Loft Studio Room 4",
  },
  {
    name: "Two Queen Bedroom Apartment – Room 5",
    description:
      "This 500-square-foot pet-friendly apartment features two queen beds, a full kitchen, and private patio. It sleeps up to four guests.",
    image: "/images/rooms/room5-bedroom.webp",
    alt: "Two queen beds in the Two Queen Bedroom Apartment",
  },
  {
    name: "One King Bedroom Apartment – Room 6",
    description:
      "This 600-square-foot pet-friendly apartment features a king bed, full kitchen, private balcony, and two queen sofa sleepers. It accommodates a maximum of six guests.",
    image: "/images/rooms/room6-bedroom.webp",
    alt: "Bedroom in the One King Bedroom Apartment",
  },
];

const beachActivities = [
  {
    title: "Take a Peaceful Morning Beach Walk",
    text: "Early mornings along the Oregon Coast can be especially beautiful. Enjoy the sound of the waves, watch the changing coastal light, and take a relaxing walk along the shoreline.",
  },
  {
    title: "Explore Tide Pools",
    text: "When tides and conditions permit, visitors can explore tide pools and observe marine life along suitable rocky shoreline areas.\n\nAlways check tide information and avoid disturbing wildlife or removing marine organisms.",
  },
  {
    title: "Photograph the Coastal Landscape",
    text: "Oceanside is an excellent destination for coastal photography. The offshore rock formations, dramatic skies, waves, and surrounding hills create interesting subjects throughout the day.",
  },
  {
    title: "Enjoy a Beautiful Coastal Sunset",
    text: "The Oregon Coast is known for its changing skies and spectacular sunset scenery. Spend time enjoying the views and experiencing the peaceful atmosphere of the shoreline.",
  },
];

const attractions = [
  {
    title: "Cape Meares Lighthouse:",
    text: "Explore the scenic surroundings of this historic coastal landmark and enjoy views of the Pacific Ocean.",
  },
  {
    title: "Tillamook Creamery:",
    text: "A popular regional attraction where visitors can discover local dairy products and enjoy cheese and ice cream.",
  },
  {
    title: "Tillamook:",
    text: "Approximately nine miles away, Tillamook offers additional restaurants, shopping, and takeout choices.",
  },
  {
    title: "Local Coastal Trails:",
    text: "Explore suitable nearby coastal walking areas and enjoy the natural landscape of the Pacific Northwest.",
  },
];

const reasons = [
  "Approximately 100 feet from beach access.",
  "Private path leading toward the beach.",
  "Six unique room and apartment layouts.",
  "Selected accommodations with ocean views.",
  "Private balconies and patios in selected rooms.",
  "Recently renovated rooms.",
  "Designated pet-friendly accommodations.",
  "Full kitchens in selected apartments.",
  "Easy access to regional coastal attractions.",
];

const faqs = [
  {
    question: "1. Where can I stay near the beach in Oceanside, Oregon?",
    answer:
      "Three Arch Inn offers accommodation in Oceanside, approximately 100 feet from beach access, with a private path leading toward the beach.",
  },
  {
    question: "2. Does Three Arch Inn have direct beach access?",
    answer:
      "The property has a private path leading toward beach access. Guests should follow the designated access route.",
  },
  {
    question: "3. Can I enjoy ocean views from Three Arch Inn?",
    answer:
      "Yes. Selected rooms feature ocean-view windows, and some accommodations have private balconies.",
  },
  {
    question: "4. Are pets allowed at Three Arch Inn?",
    answer:
      "Yes. The inn has designated pet-friendly rooms. Contact the property to confirm current pet policies and availability.",
  },
  {
    question: "5. Is kayaking available in Oceanside?",
    answer:
      "Kayaking may be arranged through an outside rental company. Rentals must be booked in advance so the company can coordinate kayak delivery and pickup.",
  },
  {
    question: "6. What can I do at Oceanside Beach?",
    answer:
      "Visitors can enjoy beach walks, coastal photography, tide-pool exploration when conditions permit, and wildlife observation.",
  },
  {
    question: "7. Where can I find dinner near Oceanside?",
    answer:
      "Dining options in Oceanside are limited. Tillamook, approximately nine miles away, offers additional restaurants and takeout options.",
  },
  {
    question: "8. How can I book a beach vacation at Three Arch Inn?",
    answer:
      "Visit the official Three Arch Inn website and select Check Availability or Book Now to explore accommodation options.",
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
  title: "Beach Hotel in Oceanside, Oregon | Three Arch Inn",
  description,
  keywords: [
    "beach hotel Oceanside Oregon",
    "hotel near Oceanside Beach",
    "Oceanside Oregon beach accommodation",
    "Oregon Coast beach hotel",
  ],
  alternates: { canonical: path },
  openGraph: {
    title: "Beach Hotel in Oceanside, Oregon | Three Arch Inn",
    description,
    type: "website",
  },
};

export default function BeachHotelPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative flex min-h-[78vh] items-end">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-beach.jpg"
            alt="Oceanside Beach on the Oregon Coast with offshore sea stacks"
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
            Beach Hotel in Oceanside, Oregon: Enjoy a Relaxing Coastal Escape at
            Three Arch Inn
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-card/85 md:text-lg">
            A vacation along the Oregon Coast offers something special: the
            sound of ocean waves, beautiful coastal scenery, fresh sea air, and
            the opportunity to slow down and enjoy nature.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              If you are searching for a beach hotel in Oceanside, Oregon, Three
              Arch Inn provides a welcoming place to experience everything that
              makes this coastal destination memorable.
            </p>
            <p>
              Located at 1505 Pacific Ave in Oceanside, Three Arch Inn combines
              comfortable accommodations with convenient beach access and
              beautiful surroundings. Whether you are planning a family beach
              vacation, a weekend getaway, or a peaceful break from everyday
              life, the inn offers a comfortable setting close to the Pacific
              Ocean.
            </p>
            <p>
              With six unique accommodations, selected ocean-view rooms,
              recently updated interiors, and a private path leading toward the
              beach, Three Arch Inn is an appealing option for travelers
              exploring the Oregon Coast.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/experience-coast.jpg"
              alt="Oregon Coast shoreline near Oceanside"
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
              alt="Offshore rock formations along the Oceanside coast"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Stay Near the Beach in Beautiful Oceanside, Oregon
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a small coastal community in Tillamook County,
                known for its dramatic beaches, offshore rock formations, and
                peaceful atmosphere.
              </p>
              <p>
                Unlike busier coastal destinations, Oceanside offers an
                opportunity to enjoy the coastline at a more relaxed pace.
                Visitors can spend their time walking along the beach, exploring
                tide pools, photographing the surrounding scenery, and
                observing the natural environment.
              </p>
              <p>
                The beach is one of the main attractions of the community. Its
                combination of sandy shoreline, coastal cliffs, offshore
                formations, and Pacific Ocean views creates an unforgettable
                setting for visitors.
              </p>
              <p>
                For travelers searching for beach hotels in Oceanside, Oregon,
                staying close to beach access can make a significant difference
                in the overall vacation experience.
              </p>
              <p>
                Three Arch Inn is approximately 100 feet from beach access and
                provides a private path leading directly toward the beach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading className="mb-5">
              Enjoy Comfortable Accommodation at Three Arch Inn
            </SectionHeading>
            <p className="leading-relaxed text-muted-foreground">
              After spending time exploring the shoreline, having a comfortable
              place to relax is an important part of any beach vacation.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Three Arch Inn features six unique accommodations with different
              layouts and sleeping arrangements. The recently updated
              interiors combine modern coastal design with practical amenities
              to provide a welcoming place to stay.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Guests can select from standard rooms, loft studios, and
              apartment-style accommodations depending on their group size and
              preferences.
            </p>
          </div>
          <h3 className="mb-8 text-center font-serif text-2xl font-light text-foreground md:text-3xl">
            Explore Our Rooms
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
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
            Each accommodation offers a different experience, so reviewing the
            room details before booking can help you select the best option.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading>
              Experience the Beach Throughout Your Stay
            </SectionHeading>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              One of the advantages of staying at Three Arch Inn is the
              convenient access to the nearby beach.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              You do not need to plan an extensive journey to enjoy the
              coastline. The private path leading toward beach access makes it
              easier to spend time by the ocean whenever conditions are
              suitable.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Here are some ways to enjoy your beach getaway.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {beachActivities.map((activity) => (
              <article
                key={activity.title}
                className="rounded-sm border border-border bg-card p-6 md:p-8"
              >
                <h3 className="mb-3 font-serif text-2xl font-light text-foreground">
                  {activity.title}
                </h3>
                {activity.text.split("\n\n").map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-3 last:mb-0 leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Discover Three Arch Rocks National Wildlife Refuge
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                One of the most recognizable natural landmarks near Three Arch
                Inn is Three Arch Rocks National Wildlife Refuge.
              </p>
              <p>
                These impressive offshore formations are an important habitat
                for seabirds and marine wildlife.
              </p>
              <p>
                Visitors may have opportunities to observe puffins, seals, and
                sea lions in their natural environment.
              </p>
              <p>
                Guests can bring their own binoculars or borrow binoculars from
                Three Arch Inn to enjoy wildlife watching from suitable viewing
                areas.
              </p>
              <p>
                The refuge is an important part of the natural identity of
                Oceanside, making it a particularly interesting destination for
                nature lovers, photographers, and visitors interested in
                coastal wildlife.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/hero-coast.jpg"
              alt="Oceanside shoreline and offshore Three Arch Rocks"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading className="mb-10 text-center">
            Explore More of the Oregon Coast
          </SectionHeading>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-muted-foreground">
            A beach vacation in Oceanside can also include visits to nearby
            attractions.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {attractions.map((attraction, index) => (
              <article
                key={attraction.title}
                className="relative min-h-56 overflow-hidden rounded-sm"
              >
                <Image
                  src={
                    index === 0
                      ? "/images/hero-coast.jpg"
                      : index === 1
                        ? "/images/inn-exterior.jpg"
                        : "/images/experience-coast.jpg"
                  }
                  alt={attraction.title.slice(0, -1)}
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
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
            These destinations provide additional experiences while allowing
            you to return to the peaceful setting of Oceanside.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 relative aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/experience-coast.jpg"
              alt="Coastal outdoor scenery near Oceanside, Oregon"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Kayaking and Outdoor Adventures: Plan Ahead
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Visitors interested in kayaking may be able to arrange a coastal
                kayaking experience through an outside rental company.
              </p>
              <p>
                However, kayaking equipment is not available as a walk-in rental
                service directly in Oceanside.
              </p>
              <p>
                Guests must arrange rentals in advance. The rental company
                needs to coordinate with the group to deliver the kayaks and
                arrange their pickup afterward.
              </p>
              <p>
                Anyone interested in kayaking should confirm availability,
                transportation arrangements, weather conditions, and safety
                requirements before making plans.
              </p>
              <p>
                This advance planning helps avoid confusion and ensures
                visitors understand how the rental arrangement works.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Breakfast and Dining During Your Beach Vacation
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                A relaxing beach vacation is even better when you have time to
                enjoy a good breakfast before heading out.
              </p>
              <p>
                Guests can enjoy breakfast at Current Cafe, a local daytime dining
                option that operates from 8:00 AM to 3:00 PM.
              </p>
              <p>
                Guests looking for another local daytime option can visit
                Current Cafe, which operates from 8:00 AM to 3:00 PM.
              </p>
              <p>
                Oceanside has limited dining availability, particularly in the
                evening. For lunch and dinner, Tillamook is approximately nine
                miles away and provides additional restaurant and takeout
                choices.
              </p>
              <p>
                Planning meals in advance is recommended, especially for
                families and visitors staying multiple nights.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/breakfast.jpg"
              alt="Breakfast and dining in Oceanside"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 relative aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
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
              Why Choose Three Arch Inn for a Beach Vacation?
            </SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Three Arch Inn offers a combination of features that make it a
              convenient accommodation choice near the Oceanside shoreline:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Whether you are visiting with family, traveling as a couple, or
              enjoying a solo trip, the property offers a comfortable setting
              for exploring Oceanside.
            </p>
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

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-beach.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-card">
          <h2 className="mb-6 font-serif text-4xl font-light leading-tight md:text-5xl">
            Book Your Beach Getaway at Three Arch Inn
          </h2>
          <div className="space-y-4 leading-relaxed text-card/80">
            <p>
              If you are searching for a beach hotel in Oceanside, Oregon, Three
              Arch Inn invites you to experience a comfortable coastal stay
              close to the Pacific Ocean.
            </p>
            <p>
              Spend your days exploring the shoreline, enjoying beautiful
              scenery, discovering local attractions, and relaxing in
              thoughtfully designed accommodations.
            </p>
            <p>
              Visit the official website to explore the rooms, check
              availability, and plan your next Oregon Coast getaway.
            </p>
            <p className="font-serif text-2xl italic text-card">
              Make your next beach vacation memorable at Three Arch Inn.
            </p>
          </div>
          <address className="my-8 space-y-2 text-sm not-italic text-card/80">
            <p>Address: 1505 Pacific Ave, Oceanside, Oregon 97134</p>
            <p>
              Phone: <a href="tel:+18884068795">1-888-406-8795</a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:info@threearchinn.com">info@threearchinn.com</a>
            </p>
          </address>
          <Button
            size="lg"
            className="bg-card px-8 text-foreground hover:bg-card/90"
            asChild
          >
            <Link href="/rooms">Check Availability</Link>
          </Button>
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
