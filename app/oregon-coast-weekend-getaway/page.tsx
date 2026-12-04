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

const path = "/oregon-coast-weekend-getaway";

const description =
  "Plan an Oregon Coast weekend getaway at Three Arch Inn in Oceanside. Enjoy comfortable rooms, beach access, ocean views, and a relaxed 48-hour coastal itinerary.";

const roomOptions = [
  {
    name: "One King Bedroom Apartment",
    description:
      "A spacious 600-square-foot apartment featuring a full kitchen and private balcony.",
    image: "/images/rooms/room6-living1.png",
    alt: "Living area in the One King Bedroom Apartment",
  },
  {
    name: "King Loft Studio – Room 1",
    description:
      "A 355-square-foot loft studio with full kitchen, private balcony, and queen sofa sleeper. Sleeps up to five.",
    image: "/images/rooms/room1-living.webp",
    alt: "King Loft Studio Room 1 living space",
  },
  {
    name: "King Standard Room – Room 2",
    description:
      "A 320-square-foot pet-friendly room with king bed, ocean-view window, and twin pull-out chair. Sleeps up to four.",
    image: "/images/rooms/room2-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 2",
  },
  {
    name: "King Standard Room – Room 3",
    description:
      "A 285-square-foot pet-friendly room with king bed, ocean-view window, and twin pull-out chair. Sleeps up to three.",
    image: "/images/rooms/room3-ocean-view.png",
    alt: "Ocean-view window in King Standard Room 3",
  },
  {
    name: "King Loft Studio – Room 4",
    description:
      "A 285-square-foot loft studio with private balcony and queen sofa sleeper. Sleeps up to four.",
    image: "/images/rooms/room4-living.webp",
    alt: "King Loft Studio Room 4 living space",
  },
  {
    name: "Two Queen Bedroom Apartment – Room 5",
    description:
      "A 500-square-foot pet-friendly apartment with two queen beds, full kitchen, and private patio. Sleeps up to four.",
    image: "/images/rooms/room5-bedroom.webp",
    alt: "Two queen beds in the Two Queen Bedroom Apartment",
  },
  {
    name: "One King Bedroom Apartment – Room 6",
    description:
      "A 600-square-foot pet-friendly apartment with king bed, full kitchen, private balcony, and two queen sofa sleepers. Accommodates a maximum of six guests.",
    image: "/images/rooms/room6-bedroom.webp",
    alt: "Bedroom in the One King Bedroom Apartment",
  },
];

const dayOne = [
  {
    title: "Morning: Arrive and Settle Into Three Arch Inn",
    paragraphs: [
      "Begin your weekend by arriving in Oceanside and checking into Three Arch Inn.",
      "Check-in begins after 3:00 PM. If you arrive earlier, plan your activities around the area and contact the property if you need assistance with your arrival arrangements.",
      "Once settled into your room, take some time to appreciate the coastal atmosphere and explore the property.",
    ],
  },
  {
    title: "Afternoon: Enjoy Oceanside Beach",
    paragraphs: [
      "Head toward the beach using the private access path from the inn.",
      "The beach is approximately 100 feet from the property, making it convenient to enjoy a shoreline walk and take in the Pacific Ocean views.",
      "Spend time photographing the coastline, watching the waves, and exploring suitable tide-pool areas when conditions allow.",
    ],
  },
  {
    title: "Late Afternoon: Explore Three Arch Rocks",
    paragraphs: [
      "Take time to appreciate the spectacular views of Three Arch Rocks National Wildlife Refuge.",
      "The offshore formations are home to seabirds, puffins, seals, and sea lions. Bring binoculars or borrow binoculars from Three Arch Inn to enjoy wildlife watching.",
    ],
  },
  {
    title: "Evening: Plan Dinner in Tillamook",
    paragraphs: [
      "Oceanside has limited evening dining options. For dinner, consider driving approximately nine miles to Tillamook, where you can explore additional restaurant and takeout choices.",
      "After your meal, return to Three Arch Inn and enjoy a peaceful evening in your coastal accommodation.",
    ],
  },
];

const dayTwo = [
  {
    title: "Morning: Start Your Day With Breakfast at Current Cafe",
    paragraphs: [
      "Begin Day Two with a hearty breakfast at Current Cafe before starting your day's journey.",
      "Current Cafe opens at 8:00 AM and operates until 3:00 PM. It is a convenient morning option in the Oceanside area.",
      "Dining options in Oceanside are limited, and Current Cafe may be the only local option open in the morning. Other dining choices are approximately nine miles away in Tillamook.",
    ],
  },
  {
    title: "Late Morning: Visit Cape Meares Lighthouse",
    paragraphs: [
      "After breakfast, consider visiting Cape Meares Lighthouse.",
      "This scenic coastal landmark offers an opportunity to explore the surrounding natural landscape, enjoy Pacific Ocean views, and take memorable photographs.",
      "Check current access information and local visitor guidelines before traveling.",
    ],
  },
  {
    title: "Afternoon: Discover Tillamook Creamery",
    paragraphs: [
      "Continue your journey toward Tillamook and visit Tillamook Creamery.",
      "It is one of the region's popular visitor attractions, offering an opportunity to learn about local dairy production and enjoy well-known cheese and ice cream products.",
      "You can also explore other attractions and shopping opportunities in Tillamook.",
    ],
  },
  {
    title: "Late Afternoon: Return to Oceanside",
    paragraphs: [
      "After exploring the surrounding region, return to Oceanside and enjoy your remaining time along the coast.",
      "Depending on your departure schedule, you may have time for another beach walk or a final opportunity to appreciate the ocean views.",
    ],
  },
];

const activities = [
  {
    title: "Beach Walking:",
    text: "Enjoy peaceful walks along the shoreline and appreciate the natural beauty of the Pacific Ocean.",
  },
  {
    title: "Wildlife Watching:",
    text: "Observe the surrounding coastal wildlife and offshore rock formations.",
  },
  {
    title: "Tide-Pool Exploration:",
    text: "Explore suitable tide-pool areas during appropriate low tides while respecting marine life.",
  },
  {
    title: "Coastal Photography:",
    text: "Capture the changing skies, ocean waves, dramatic rocks, and scenic landscape.",
  },
  {
    title: "Kayaking:",
    text: "Guests interested in kayaking can arrange a rental through an outside rental company. Reservations must be made in advance so the company can coordinate delivery and pickup of kayaks for the group. This is not a walk-in rental service in Oceanside.",
  },
];

const reasons = [
  "Comfortable accommodations with six unique room configurations.",
  "Selected rooms with ocean-view windows.",
  "Private balconies and patios in selected rooms.",
  "Convenient beach access approximately 100 feet away.",
  "Recently renovated interiors.",
  "Designated pet-friendly rooms.",
  "Full kitchens in selected apartments.",
  "Convenient access to Oceanside and Tillamook attractions.",
];

const faqs = [
  {
    question: "1. Is Oceanside, Oregon, a good destination for a weekend getaway?",
    answer:
      "Yes. Oceanside offers beautiful coastal scenery, beach access, wildlife viewing opportunities, and convenient access to nearby attractions.",
  },
  {
    question: "2. Where should I stay for an Oregon Coast weekend getaway?",
    answer:
      "Three Arch Inn in Oceanside offers six unique accommodations, selected ocean-view rooms, convenient beach access, and a relaxing coastal atmosphere.",
  },
  {
    question: "3. Is two days enough to explore Oceanside?",
    answer:
      "Two days provide enough time to enjoy Oceanside Beach, view Three Arch Rocks, visit nearby attractions, and explore Tillamook.",
  },
  {
    question: "4. What can I do in Oceanside on the first day?",
    answer:
      "You can explore the beach, enjoy coastal photography, observe wildlife, and appreciate the scenery around Three Arch Rocks.",
  },
  {
    question: "5. Where can I have breakfast in Oceanside?",
    answer:
      "Current Cafe opens at 8:00 AM and operates until 3:00 PM.",
  },
  {
    question: "6. Are there dinner restaurants in Oceanside?",
    answer:
      "Evening dining options in Oceanside are limited. Tillamook, approximately nine miles away, offers additional restaurants and takeout options.",
  },
  {
    question: "7. Can I arrange kayaking during my Oregon Coast getaway?",
    answer:
      "Yes, through an outside rental company with advance arrangements. The company must coordinate kayak delivery and pickup with your group.",
  },
  {
    question: "8. Is Three Arch Inn suitable for a family weekend?",
    answer:
      "Yes. The property offers different room layouts, including loft studios and apartments with additional sleeping arrangements.",
  },
  {
    question: "9. How far is Three Arch Inn from Portland?",
    answer:
      "Three Arch Inn is approximately 90 minutes from Portland, depending on traffic and road conditions.",
  },
  {
    question: "10. How can I reserve my weekend stay?",
    answer:
      "Visit the official Three Arch Inn website and use the Book Now or Check Availability option to explore available rooms.",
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

function ItineraryDay({
  title,
  items,
}: {
  title: string;
  items: { title: string; paragraphs: string[] }[];
}) {
  return (
    <div>
      <h3 className="mb-8 font-serif text-2xl font-light text-foreground md:text-3xl">
        {title}
      </h3>
      <div className="space-y-8">
        {items.map((item) => (
          <article key={item.title} className="border-l border-accent/40 pl-6">
            <h4 className="mb-3 font-serif text-xl font-light text-foreground md:text-2xl">
              {item.title}
            </h4>
            <div className="space-y-3 leading-relaxed text-muted-foreground">
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Oregon Coast Weekend Getaway | Three Arch Inn",
  description,
  keywords: [
    "Oregon Coast weekend getaway",
    "Oceanside Oregon weekend trip",
    "weekend getaway on the Oregon Coast",
    "Three Arch Inn weekend stay",
  ],
  alternates: { canonical: path },
  openGraph: {
    title: "Oregon Coast Weekend Getaway | Three Arch Inn",
    description,
    type: "website",
  },
};

export default function OregonCoastWeekendGetawayPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative flex min-h-[78vh] items-end">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-coast.jpg"
            alt="Oregon Coast shoreline near Oceanside"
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
            Oregon Coast Weekend Getaway: Plan a Relaxing Coastal Escape at
            Three Arch Inn
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-card/85 md:text-lg">
            Sometimes the best vacation is a short trip away from everyday
            responsibilities. A weekend along the Oregon Coast offers the
            perfect opportunity to slow down, enjoy beautiful ocean scenery,
            explore charming coastal communities, and spend quality time with
            the people who matter most.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              If you are planning an Oregon Coast weekend getaway, Oceanside is
              an excellent destination for travelers who appreciate natural
              beauty and a peaceful coastal atmosphere.
            </p>
            <p>
              Located in Oceanside, Oregon, Three Arch Inn offers a welcoming
              place to stay while exploring the surrounding coastline. With
              six unique accommodations, selected ocean-view rooms, convenient
              beach access, and thoughtfully updated interiors, the inn
              provides a comfortable base for a memorable weekend vacation.
            </p>
            <p>
              Whether you are planning a romantic getaway, a family weekend, or
              a relaxing solo trip, Three Arch Inn makes it easier to experience
              the beauty of the Pacific Northwest.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/featured-ocean-view.jpg"
              alt="Pacific Ocean view from Three Arch Inn"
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
              Why Choose Oceanside for an Oregon Coast Weekend Getaway?
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a charming coastal community in Tillamook County,
                known for its dramatic shoreline, beautiful ocean views, and
                iconic offshore rock formations.
              </p>
              <p>
                The destination offers a more relaxed alternative to busy
                tourist areas. Visitors can enjoy beach walks, explore tide
                pools when conditions permit, observe coastal wildlife, and
                spend time appreciating the natural surroundings.
              </p>
              <p>
                One of the most recognizable landmarks in the area is Three
                Arch Rocks National Wildlife Refuge, which provides a
                distinctive backdrop to the coastal landscape.
              </p>
              <p>
                Oceanside is also conveniently located approximately nine miles
                from Tillamook, making it possible to explore additional
                attractions, restaurants, and shopping opportunities during
                your stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading className="mb-5">
              Stay at Three Arch Inn for Your Weekend Vacation
            </SectionHeading>
            <p className="leading-relaxed text-muted-foreground">
              Choosing the right accommodation is an important part of planning
              a successful weekend getaway.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Three Arch Inn offers six unique accommodations designed for
              different types of travelers.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The recently updated rooms combine modern coastal design with
              comfortable features. Depending on your selected room, you can
              enjoy a king bed, loft-style layout, full kitchen, private
              balcony, or private patio.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Selected rooms also offer ocean-view windows and designated
              pet-friendly accommodation.
            </p>
          </div>
          <h3 className="mb-8 text-center font-serif text-2xl font-light text-foreground md:text-3xl">
            Accommodation Options for Your Weekend Stay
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
            Review the individual room details to select the accommodation that
            best matches your weekend plans.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading>Your 48-Hour Oregon Coast Weekend Itinerary</SectionHeading>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A two-day trip is enough to experience several of Oceanside&apos;s
              highlights without trying to fit too much into your schedule.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Here is a suggested itinerary for making the most of your
              weekend.
            </p>
          </div>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <ItineraryDay
              title="Day One: Discover the Beauty of Oceanside"
              items={dayOne}
            />
            <ItineraryDay
              title="Day Two: Breakfast, Coastal Attractions, and Local Exploration"
              items={dayTwo}
            />
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center leading-relaxed text-muted-foreground">
            This relaxed itinerary allows you to experience Oceanside without
            rushing between destinations.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Outdoor Activities to Enjoy During Your Weekend
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                An Oregon Coast weekend getaway offers more than beautiful
                accommodation.
              </p>
              <p>
                Visitors can enjoy several outdoor experiences depending on
                the weather, tides, and seasonal conditions.
              </p>
            </div>
            <ul className="mt-6 list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground">
              {activities.map((activity) => (
                <li key={activity.title}>
                  <strong className="text-foreground">
                    {activity.title}
                  </strong>{" "}
                  {activity.text}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Always check weather, tide, and safety conditions before
              participating in outdoor activities.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/hero-beach.jpg"
              alt="Oceanside Beach on the Oregon Coast"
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
              src="/images/breakfast.jpg"
              alt="Breakfast and dining in Oceanside"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Dining During Your Weekend Getaway
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>Food planning is an important part of a comfortable weekend trip.</p>
              <p>
                Current Cafe provides a breakfast and daytime option, operating
                from 8:00 AM to 3:00 PM.
              </p>
              <p>
                For lunch and dinner, Tillamook is approximately nine miles
                away and offers a wider selection of dining and takeout choices.
              </p>
              <p>
                Because Oceanside has limited dining availability, it is best
                to plan evening meals before your trip rather than assuming
                that local restaurants will be open.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">Why Stay at Three Arch Inn?</SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Three Arch Inn offers several features that make it an appealing
              option for an Oregon Coast weekend getaway:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              The property&apos;s combination of coastal scenery and practical
              accommodation options makes it suitable for couples, families,
              and groups.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/rooms/room6-living2.png"
              alt="Comfortable living area in an apartment at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <SectionHeading>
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
            Plan Your Oregon Coast Weekend Getaway Today
          </h2>
          <div className="space-y-4 leading-relaxed text-card/80">
            <p>
              A weekend in Oceanside can provide the perfect balance of
              relaxation, natural beauty, and local exploration.
            </p>
            <p>
              Whether you want to enjoy quiet mornings, walk along the beach,
              discover Three Arch Rocks, or explore nearby attractions, Three
              Arch Inn offers a welcoming place to stay.
            </p>
            <p>
              Explore our rooms, check availability, and start planning your
              next coastal getaway.
            </p>
            <p className="font-serif text-2xl italic text-card">
              Make your next weekend memorable at Three Arch Inn in Oceanside,
              Oregon.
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
