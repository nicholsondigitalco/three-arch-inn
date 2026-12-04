import type { Metadata } from "next";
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

const path = "/ocean-view-hotel-oceanside-oregon";

const description =
  "Ocean view hotel in Oceanside, Oregon. Stay at Three Arch Inn for ocean-view accommodations, comfortable coastal rooms, and convenient beach access.";

const rooms = [
  {
    name: "One King Bedroom Apartment – 600 Square Feet",
    description:
      "This spacious apartment offers a comfortable living environment with a king bedroom, full kitchen, and private balcony. It is a suitable option for guests who appreciate additional space and the convenience of apartment-style accommodation.",
    image: "/images/rooms/room6-living1.png",
    alt: "King bedroom apartment living area at Three Arch Inn",
  },
  {
    name: "King Loft Studio – Room 1",
    description:
      "This 355-square-foot loft studio features a unique layout, full kitchen, private balcony, and queen sofa sleeper. It accommodates up to five guests.",
    image: "/images/rooms/room1-living.webp",
    alt: "King loft studio living space at Three Arch Inn",
  },
  {
    name: "King Standard Room – Room 2",
    description:
      "Featuring a king bed, ocean-view window, and twin pull-out chair, this 320-square-foot room sleeps up to four guests. It is also pet-friendly.",
    image: "/images/rooms/room2-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 2",
  },
  {
    name: "King Standard Room – Room 3",
    description:
      "This 285-square-foot accommodation features a king bed, ocean-view window, and twin pull-out chair. It sleeps up to three guests and welcomes pets.",
    image: "/images/rooms/room3-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 3",
  },
  {
    name: "King Loft Studio – Room 4",
    description:
      "This 285-square-foot studio features a loft-style layout, private balcony, and queen sofa sleeper. It accommodates up to four guests.",
    image: "/images/rooms/room4-living.webp",
    alt: "King Loft Studio living space at Three Arch Inn",
  },
  {
    name: "Two Queen Bedroom Apartment – Room 5",
    description:
      "This 500-square-foot apartment features two queen beds, a full kitchen, and private patio. It accommodates up to four guests and is pet-friendly.",
    image: "/images/rooms/room5-bedroom.webp",
    alt: "Two queen bedroom apartment at Three Arch Inn",
  },
  {
    name: "One King Bedroom Apartment – Room 6",
    description:
      "This spacious 600-square-foot apartment features a king bed, full kitchen, private balcony, and two queen sofa sleepers. It accommodates a maximum of six guests and is pet-friendly.",
    image: "/images/rooms/room6-bedroom.webp",
    alt: "King bedroom apartment at Three Arch Inn",
  },
];

const faqs = [
  {
    question: "1. Where can I find an ocean view hotel in Oceanside, Oregon?",
    answer:
      "Three Arch Inn is located in Oceanside and offers selected accommodations with ocean-view windows and private balconies.",
  },
  {
    question: "2. Do all rooms at Three Arch Inn have ocean views?",
    answer:
      "Specific views and features vary by room. Review the individual room descriptions or contact the property before booking.",
  },
  {
    question: "3. How close is Three Arch Inn to the beach?",
    answer:
      "The inn is approximately 100 feet from beach access and has a private path leading toward the beach.",
  },
  {
    question: "5. What wildlife can visitors see near Oceanside?",
    answer:
      "The Three Arch Rocks area is home to seabirds, puffins, seals, and sea lions. Wildlife sightings depend on natural conditions.",
  },
  {
    question: "6. Is Three Arch Inn suitable for a romantic getaway?",
    answer:
      "Its coastal setting, ocean views, and comfortable accommodations make it an appealing option for couples seeking a peaceful Oregon Coast getaway.",
  },
  {
    question: "7. How do I book an ocean-view room?",
    answer:
      "Visit the Three Arch Inn website and use the Check Availability or Book Now option to explore available rooms.",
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
  children: React.ReactNode;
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
  title: "Ocean View Hotel in Oceanside, Oregon | Three Arch Inn",
  description,
  keywords: [
    "ocean view hotel Oceanside Oregon",
    "ocean view rooms Oceanside",
    "Oceanside Oregon hotel",
    "Oregon Coast ocean view accommodation",
  ],
  alternates: { canonical: path },
  openGraph: {
    title: "Ocean View Hotel in Oceanside, Oregon | Three Arch Inn",
    description,
    type: "website",
  },
};

export default function OceanViewHotelPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative flex min-h-[78vh] items-end">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-ocean-view.jpg"
            alt="Pacific Ocean and Three Arch Rocks off the coast of Oceanside, Oregon"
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
            Ocean View Hotel in Oceanside, Oregon: Experience the Beauty of the
            Pacific at Three Arch Inn
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-card/85 md:text-lg">
            Imagine waking up to the beauty of the Pacific Ocean, enjoying the
            fresh coastal atmosphere, and spending your days exploring one of
            Oregon&apos;s most scenic beach communities.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              If you are searching for an ocean view hotel in Oceanside,
              Oregon, Three Arch Inn offers a welcoming coastal accommodation
              experience where beautiful surroundings and comfortable living
              come together.
            </p>
            <p>
              Located at 1505 Pacific Ave in Oceanside, Three Arch Inn provides
              guests with an opportunity to enjoy the natural beauty of the
              Oregon Coast. With ocean-view accommodations, thoughtfully
              updated interiors, convenient beach access, and a peaceful coastal
              setting, the inn is an excellent option for travelers looking to
              enjoy a relaxing seaside getaway.
            </p>
            <p>
              Whether you are planning a romantic escape, a family vacation, or
              a weekend away from your regular routine, Three Arch Inn provides
              a comfortable place to experience the coastline.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/featured-ocean-view.jpg"
              alt="Ocean view from a living room at Three Arch Inn"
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
              alt="Rock formations along the Oceanside, Oregon coastline"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Enjoy the Beauty of Ocean Views in Oceanside, Oregon
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a charming coastal community known for its dramatic
                shoreline, offshore rock formations, and beautiful Pacific
                Ocean scenery.
              </p>
              <p>
                The area&apos;s natural landscape creates a memorable setting
                throughout the year. Depending on the weather and season,
                visitors may experience peaceful morning skies, rolling waves,
                coastal mist, dramatic sunsets, and changing ocean colors.
              </p>
              <p>
                Staying in accommodation with ocean views allows you to
                appreciate these surroundings throughout your visit.
              </p>
              <p>
                At Three Arch Inn, selected accommodations feature ocean-view
                windows, while some rooms offer private balconies. These
                features provide opportunities to enjoy the coastal landscape
                from the comfort of your accommodation.
              </p>
              <p>
                The surrounding environment is particularly appealing to
                travelers who enjoy scenic photography, peaceful mornings,
                beach walks, and the natural atmosphere of the Pacific
                Northwest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading className="mb-5">
              Stay at Three Arch Inn: Comfortable Coastal Accommodation
            </SectionHeading>
            <p className="leading-relaxed text-muted-foreground">
              Three Arch Inn offers six unique accommodations designed to
              provide a comfortable experience for different types of
              travelers.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The property combines recently updated rooms with a welcoming
              atmosphere and practical features. Depending on your selected
              room, you can enjoy a king bed, loft-style layout, full kitchen,
              private balcony, or patio.
            </p>
          </div>
          <h3 className="mb-8 text-center font-serif text-2xl font-light text-foreground md:text-3xl">
            Explore the Ocean-View Accommodation Options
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
            Guests should review individual room details to confirm the
            specific views, layout, and features available with their preferred
            accommodation.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Wake Up to a Beautiful Oregon Coast Morning
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                One of the best parts of a coastal vacation is having time to
                enjoy the morning without rushing.
              </p>
              <p>
                Guests can start their day by enjoying the peaceful atmosphere
                of Oceanside and the surrounding Pacific coastline.
              </p>
              <p>
                Take advantage of the nearby beach access for a morning walk.
                Listen to the waves, appreciate the fresh ocean air, and enjoy
                the distinctive scenery of the Oregon Coast.
              </p>
              <p>
                For guests who prefer visiting a local cafe, Current Cafe is
                another breakfast option in the area. It is open from 8:00 AM
                to 3:00 PM.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/breakfast.jpg"
              alt="Homemade breakfast at Three Arch Inn"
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
              src="/images/hero-beach.jpg"
              alt="Oceanside Beach and the Pacific coastline"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Convenient Beach Access for a Complete Coastal Experience
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Three Arch Inn is approximately 100 feet from beach access,
                with a private path leading directly toward the beach.
              </p>
              <p>
                This convenient location makes it easier for guests to enjoy
                the shoreline during different parts of the day.
              </p>
              <p>
                You can take a peaceful morning walk, explore the beach, watch
                the changing tides, or photograph the dramatic coastal scenery.
              </p>
              <p>
                The shoreline around Oceanside is also known for its natural
                rock formations and tide pools. When conditions allow, visitors
                can discover marine life and appreciate the unique coastal
                ecosystem.
              </p>
              <p>
                Always observe posted beach safety information and changing
                ocean conditions when exploring the shoreline.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Discover the Famous Three Arch Rocks
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                The Three Arch Rocks National Wildlife Refuge is one of the
                defining natural features of Oceanside.
              </p>
              <p>
                These impressive offshore rock formations provide habitat for
                a variety of seabirds and marine wildlife, including puffins,
                seals, and sea lions.
              </p>
              <p>
                The formations create a distinctive coastal backdrop that makes
                Oceanside especially attractive to nature enthusiasts and
                photographers.
              </p>
              <p>
                Guests staying at Three Arch Inn can bring binoculars or borrow
                binoculars from the property to observe wildlife from suitable
                viewing locations.
              </p>
              <p>
                Wildlife activity changes throughout the year, so sightings
                cannot be guaranteed. Nevertheless, observing the natural
                environment is one of the memorable experiences of visiting
                this part of the Oregon Coast.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/coastal-rocks.jpg"
              alt="Three Arch Rocks offshore from Oceanside, Oregon"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading className="mb-10 text-center">
            Explore Attractions Near Your Ocean View Accommodation
          </SectionHeading>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-muted-foreground">
            Three Arch Inn provides a convenient base for exploring the
            surrounding region.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="relative min-h-64 overflow-hidden rounded-sm">
              <Image
                src="/images/hero-coast.jpg"
                alt="Cape Meares coastal scenery on the Oregon Coast"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-6 leading-relaxed text-card">
                <strong>Cape Meares Lighthouse:</strong> Visit this well-known
                coastal landmark and enjoy scenic surroundings, ocean views,
                and opportunities for photography.
              </p>
            </article>
            <article className="relative min-h-64 overflow-hidden rounded-sm">
              <Image
                src="/images/inn-exterior.jpg"
                alt="Three Arch Inn in Oceanside, Oregon"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-6 leading-relaxed text-card">
                <strong>Tillamook Creamery:</strong> Discover one of the
                area&apos;s popular visitor attractions, learn about dairy
                production, and enjoy local cheese and ice cream.
              </p>
            </article>
            <article className="rounded-sm border border-border bg-card p-6">
              <p className="leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Tillamook:</strong> Located
                approximately nine miles from Oceanside, Tillamook offers
                additional dining, shopping, and takeout choices for visitors.
              </p>
            </article>
            <article className="rounded-sm border border-border bg-card p-6">
              <p className="leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Oceanside Beach:</strong>{" "}
                Spend time enjoying the shoreline, exploring tide pools when
                conditions permit, and taking in the dramatic views of the
                Pacific.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Dining Options During Your Ocean View Stay
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a small coastal community with limited dining
                availability, so it is helpful to plan meals before heading
                out.
              </p>
              <p>
                Guests can explore nearby dining options and enjoy breakfast at
                Current Cafe during their stay.
              </p>
              <p>
                Current Cafe is another daytime dining option, operating from
                8:00 AM to 3:00 PM.
              </p>
              <p>
                For guests looking for lunch and dinner choices, Tillamook is
                approximately nine miles away and provides a wider selection
                of restaurants and takeout options.
              </p>
              <p>
                Planning ahead is particularly useful if you are visiting
                during quieter seasons or on days when local dining businesses
                have limited operating hours.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/experience-coast.jpg"
              alt="Oregon Coast near Oceanside"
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
              alt="Full kitchen in a Three Arch Inn apartment"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Why Choose Three Arch Inn for Your Oregon Coast Stay?
            </SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Three Arch Inn offers several features that make it an appealing
              accommodation choice:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              <li>Six individually designed rooms and apartments.</li>
              <li>Selected accommodations with ocean-view windows.</li>
              <li>Private balconies and patios in selected rooms.</li>
              <li>Recently renovated interiors.</li>
              <li>Convenient beach access approximately 100 feet away.</li>
              <li>Designated pet-friendly accommodation options.</li>
              <li>Full kitchens in selected apartment-style rooms.</li>
              <li>
                Access to beautiful coastal scenery and wildlife viewing
                opportunities.
              </li>
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              These features make the inn suitable for couples, families, pet
              owners, and travelers who want to enjoy an authentic Oceanside
              experience.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <SectionHeading className="mb-5">
              Frequently Asked Questions
            </SectionHeading>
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
            src="/images/hero-ocean-view.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-card">
          <h2 className="mb-6 font-serif text-4xl font-light leading-tight md:text-5xl">
            Book Your Ocean View Stay in Oceanside, Oregon
          </h2>
          <p className="mb-8 leading-relaxed text-card/80">
            Your Oregon Coast vacation deserves a setting where you can relax,
            appreciate the scenery, and enjoy comfortable accommodation.
          </p>
          <p className="mb-8 leading-relaxed text-card/80">
            At Three Arch Inn, you can experience the charm of Oceanside while
            staying close to the beach and some of the region&apos;s most
            memorable attractions.
          </p>
          <p className="mb-8 leading-relaxed text-card/80">
            Explore our accommodations, check availability, and choose the
            room that best matches your travel plans.
          </p>
          <p className="mb-8 font-serif text-2xl italic text-card">
            Experience the beauty of the Pacific Coast at Three Arch Inn.
          </p>
          <address className="mb-8 space-y-2 text-sm not-italic text-card/80">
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
