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

const path = "/pet-friendly-hotel-oceanside-oregon";

const description =
  "Bring your pet to Three Arch Inn in Oceanside, Oregon. Find designated pet-friendly rooms, convenient beach access, and a welcoming Oregon Coast stay.";

const rooms = [
  {
    name: "King Standard Room – Room 2",
    description:
      "This 320-square-foot room features a king bed, ocean-view window, and twin pull-out chair. It accommodates up to four guests and is designated pet-friendly.",
    image: "/images/rooms/room2-bedroom.png",
    alt: "King bed in pet-friendly King Standard Room 2",
  },
  {
    name: "King Standard Room – Room 3",
    description:
      "This 285-square-foot room features a king bed, ocean-view window, and twin pull-out chair. It accommodates up to three guests and welcomes pets.",
    image: "/images/rooms/room3-bedroom.png",
    alt: "King bed in pet-friendly King Standard Room 3",
  },
  {
    name: "Two Queen Bedroom Apartment – Room 5",
    description:
      "This 500-square-foot apartment features two queen beds, a full kitchen, and a private patio. It accommodates up to four guests and is pet-friendly.",
    image: "/images/rooms/room5-bedroom.webp",
    alt: "Two queen beds in the pet-friendly Two Queen Bedroom Apartment",
  },
  {
    name: "One King Bedroom Apartment – Room 6",
    description:
      "This spacious 600-square-foot apartment includes a king bed, full kitchen, private balcony, and two queen sofa sleepers. It accommodates a maximum of six guests and welcomes pets.",
    image: "/images/rooms/room6-bedroom.webp",
    alt: "Bedroom in the pet-friendly One King Bedroom Apartment",
  },
];

const nearbyAttractions = [
  {
    title: "Cape Meares Lighthouse",
    text: "Visit this scenic coastal landmark and enjoy beautiful views of the surrounding coastline. Check current visitor access and pet restrictions before visiting with your companion.",
    image: "/images/hero-coast.jpg",
    alt: "Scenic coastline near Cape Meares Lighthouse",
  },
  {
    title: "Tillamook Creamery",
    text: "Explore one of the area's well-known attractions, discover local dairy products, and enjoy cheese and ice cream.",
    image: "/images/inn-exterior.jpg",
    alt: "Three Arch Inn in Oceanside, Oregon",
  },
  {
    title: "Tillamook",
    text: "Located approximately nine miles from Oceanside, Tillamook offers additional dining, shopping, and takeout options.",
    image: "/images/experience-coast.jpg",
    alt: "Oregon Coast landscape near Tillamook County",
  },
  {
    title: "Oceanside Beach",
    text: "Spend time appreciating the coastal scenery and enjoy a relaxing beach visit while following local pet regulations.",
    image: "/images/hero-beach.jpg",
    alt: "Oceanside Beach on the Oregon Coast",
  },
];

const packingList = [
  "Your pet's regular food and treats.",
  "Food and water bowls.",
  "A comfortable pet bed or blanket.",
  "A leash and waste bags.",
  "Towels for cleaning sandy paws.",
  "Any required medications and identification.",
  "A familiar toy to help your pet settle in.",
];

const features = [
  "Designated pet-friendly rooms.",
  "Selected accommodations with ocean-view windows.",
  "Private patios and balconies in selected rooms.",
  "Full kitchens in selected apartments.",
  "Comfortable room layouts.",
  "Recently updated interiors.",
  "Convenient beach access.",
  "Homemade breakfast with local ingredients.",
  "Access to nearby Oregon Coast attractions.",
];

const faqs = [
  {
    question: "1. Are there pet-friendly hotels in Oceanside, Oregon?",
    answer:
      "Yes. Three Arch Inn offers designated pet-friendly accommodations for guests visiting Oceanside with their pets.",
  },
  {
    question: "2. Does Three Arch Inn allow dogs?",
    answer:
      "The property identifies selected rooms as pet-friendly. Contact the inn to confirm the current pet policy and any applicable restrictions.",
  },
  {
    question: "3. Which rooms at Three Arch Inn are pet-friendly?",
    answer:
      "The King Standard Rooms 2 and 3, Two Queen Bedroom Apartment, and One King Bedroom Apartment are identified as pet-friendly.",
  },
  {
    question: "4. Is Three Arch Inn close to the beach?",
    answer:
      "Yes. The property is approximately 100 feet from beach access, with a private path leading toward the shoreline.",
  },
  {
    question: "5. Can I take my dog to Oceanside Beach?",
    answer:
      "Pet access depends on applicable local regulations and restrictions. Check current beach rules, follow leash requirements, and respect protected wildlife areas.",
  },
  {
    question: "6. Are there pet-friendly restaurants in Oceanside?",
    answer:
      "Dining availability in Oceanside is limited. Current Cafe operates from 8:00 AM to 3:00 PM. Tillamook offers additional dining and takeout choices. Contact individual businesses to confirm their pet policies.",
  },
  {
    question: "7. How can I book a pet-friendly room at Three Arch Inn?",
    answer:
      "Visit the official Three Arch Inn website or call 1-888-406-8795 to discuss pet-friendly accommodation availability before booking.",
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
  title: "Pet-Friendly Hotel in Oceanside, Oregon | Three Arch Inn",
  description,
  keywords: [
    "pet-friendly hotel Oceanside Oregon",
    "dog-friendly accommodation Oceanside Oregon",
    "pet-friendly Oregon Coast hotel",
    "Oceanside Oregon pet-friendly rooms",
  ],
  alternates: { canonical: path },
  openGraph: {
    title: "Pet-Friendly Hotel in Oceanside, Oregon | Three Arch Inn",
    description,
    type: "website",
  },
};

export default function PetFriendlyHotelPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative flex min-h-[78vh] items-end">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-beach.jpg"
            alt="Oceanside Beach and the Oregon Coast"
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
            Pet-Friendly Hotel in Oceanside, Oregon: Bring Your Pet Along to
            Three Arch Inn
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-card/85 md:text-lg">
            A coastal vacation is even more enjoyable when you can bring your
            four-legged companion along.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              If you are searching for a pet-friendly hotel in Oceanside,
              Oregon, Three Arch Inn offers designated pet-friendly
              accommodations in a beautiful coastal setting.
            </p>
            <p>
              Located at 1505 Pacific Ave, Oceanside, Oregon 97134, Three Arch
              Inn provides a welcoming accommodation experience for travelers
              who want to explore the Oregon Coast without leaving their pets
              behind.
            </p>
            <p>
              With selected pet-friendly rooms, comfortable apartment-style
              accommodations, convenient beach access, and beautiful Pacific
              Ocean scenery, the inn offers an appealing option for guests
              planning a coastal getaway with their pets.
            </p>
            <p>
              Whether you are planning a weekend escape, a family vacation, or
              a longer coastal stay, Oceanside provides an opportunity to enjoy
              a quieter destination surrounded by natural beauty.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/inn-exterior.jpg"
              alt="Three Arch Inn in Oceanside, Oregon"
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
              alt="Coastal rock formations near Oceanside, Oregon"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Enjoy a Pet-Friendly Coastal Vacation in Oceanside
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Oceanside is a charming coastal community in Tillamook County,
                known for its sandy shoreline, ocean views, offshore rock
                formations, and relaxed atmosphere.
              </p>
              <p>
                For travelers visiting with pets, the area offers opportunities
                to enjoy the outdoors and spend quality time together.
              </p>
              <p>
                You can explore suitable beach areas, enjoy coastal walks,
                photograph the scenery, and appreciate the fresh Pacific Ocean
                air.
              </p>
              <p>
                Before visiting any beach or public area with your pet, check
                local leash requirements, wildlife protection rules, and
                seasonal restrictions.
              </p>
              <p>
                Staying at accommodation with a suitable pet-friendly room can
                make your vacation more comfortable and convenient.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionHeading className="mb-5">
              Stay at Three Arch Inn With Your Pet
            </SectionHeading>
            <p className="leading-relaxed text-muted-foreground">
              Three Arch Inn offers designated pet-friendly accommodations,
              allowing guests to plan a coastal visit with their pets.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The property features six unique accommodations, with selected
              rooms specifically identified as pet-friendly.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Depending on the accommodation you choose, you can enjoy a king
              bed, additional sleeping arrangements, a private patio, or a full
              kitchen.
            </p>
          </div>
          <h3 className="mb-8 text-center font-serif text-2xl font-light text-foreground md:text-3xl">
            Explore Pet-Friendly Rooms
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="p-6">
                  <h4 className="mb-3 font-serif text-xl font-light text-foreground">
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
            These different layouts allow guests to select an accommodation
            based on their group size and travel preferences.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-muted-foreground">
            Contact Three Arch Inn before booking to confirm pet availability,
            applicable pet fees, and the property&apos;s current pet policies.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Enjoy Beautiful Beach Access During Your Stay
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                One of the highlights of staying at Three Arch Inn is its
                proximity to the beach.
              </p>
              <p>
                The property is approximately 100 feet from beach access, with
                a private path leading toward the shoreline.
              </p>
              <p>
                This makes it convenient to enjoy the surrounding coastal
                environment during your stay.
              </p>
              <p>
                If you are traveling with your dog, spending time outdoors can
                be a memorable part of your Oceanside vacation. Enjoy a peaceful
                walk, appreciate the ocean views, and discover the beauty of
                the Oregon coastline.
              </p>
              <p>
                Remember to follow local leash rules, clean up after your pet,
                and respect wildlife and other beach visitors.
              </p>
              <p>
                Beach conditions can change, so keep your pet away from
                hazardous waves, unstable rocks, and areas where wildlife may
                be present.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/hero-beach.jpg"
              alt="Oceanside Beach along the Oregon Coast"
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
              src="/images/experience-coast.jpg"
              alt="Coastal scenery near Oceanside, Oregon"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Why Oceanside Is a Wonderful Destination for Pet Owners
            </SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Oceanside offers a different experience from crowded urban
              destinations.
            </p>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Its coastal scenery and relaxed environment make it an appealing
              place for travelers who enjoy outdoor experiences.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Some reasons to consider Oceanside for a pet-friendly vacation
              include:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              <li>Beautiful coastal scenery and Pacific Ocean views.</li>
              <li>Opportunities for outdoor walks in permitted areas.</li>
              <li>Convenient beach access near Three Arch Inn.</li>
              <li>A peaceful setting away from busy city environments.</li>
              <li>Nearby attractions throughout Tillamook County.</li>
              <li>Access to additional dining and shopping in Tillamook.</li>
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A little planning can help make the experience comfortable for
              both you and your pet.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Explore the Natural Beauty of Three Arch Rocks
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                One of Oceanside&apos;s most recognizable attractions is Three
                Arch Rocks National Wildlife Refuge.
              </p>
              <p>
                The offshore rock formations are an important habitat for
                seabirds and marine wildlife, including puffins, seals, and sea
                lions.
              </p>
              <p>
                Guests can enjoy observing the natural landscape from suitable
                viewing areas. Three Arch Inn also provides binoculars that
                guests can borrow for wildlife watching.
              </p>
              <p>
                Although pets may not be permitted in all wildlife viewing or
                protected areas, visitors can still appreciate the beautiful
                scenery from appropriate public locations.
              </p>
              <p>
                Always follow posted rules and keep pets away from sensitive
                wildlife habitats.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/coastal-rocks.jpg"
              alt="Offshore rock formations near the Three Arch Rocks refuge"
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
            Discover More of the Oregon Coast
          </SectionHeading>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-muted-foreground">
            Staying in Oceanside gives you an opportunity to explore several
            attractions throughout the surrounding region.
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
                  <strong>{attraction.title}</strong>{" "}
                  {attraction.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
            These destinations can add variety to your vacation and allow you
            to explore more of the region.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 relative aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
            <Image
              src="/images/breakfast.jpg"
              alt="Homemade breakfast at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              Dining Options for Guests Traveling With Pets
            </SectionHeading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>Meal planning is especially useful when traveling with pets.</p>
              <p>
                Guests can explore nearby dining options and enjoy breakfast at
                Current Cafe during their stay.
              </p>
              <p>
                Current Cafe is another daytime option in Oceanside, operating
                from 8:00 AM to 3:00 PM.
              </p>
              <p>
                For lunch and dinner, guests can explore restaurants and takeout
                options in Tillamook, approximately nine miles away.
              </p>
              <p>
                Dining options in Oceanside are limited, and visitors should
                not assume that restaurants in the community will be open for
                evening meals.
              </p>
              <p>
                If you plan to travel with your pet to a restaurant or cafe,
                confirm its current pet policy before visiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading className="mb-6">
              Prepare for a Comfortable Stay With Your Pet
            </SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              A little preparation can make your trip more enjoyable.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Consider bringing:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              {packingList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              It is also helpful to check your pet&apos;s travel requirements
              before leaving home.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Confirm your accommodation arrangements in advance and
              communicate any special needs to the property.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/rooms/room5-living.webp"
              alt="Comfortable living space in a Three Arch Inn apartment"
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
              src="/images/rooms/room1-kitchen.webp"
              alt="Kitchen in an apartment at Three Arch Inn"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading className="mb-6">
              What Makes Three Arch Inn a Good Accommodation Choice?
            </SectionHeading>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Three Arch Inn combines a welcoming coastal environment with
              different accommodation options.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Guests can enjoy:
            </p>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              The variety of accommodation options makes the inn suitable for
              couples, families, and guests traveling with their pets.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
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
            Book Your Pet-Friendly Stay at Three Arch Inn
          </h2>
          <div className="space-y-4 leading-relaxed text-card/80">
            <p>
              You do not have to leave your beloved companion behind to enjoy a
              relaxing Oregon Coast vacation.
            </p>
            <p>
              At Three Arch Inn, selected pet-friendly accommodations provide
              a comfortable place to stay while you explore Oceanside and the
              surrounding coastline.
            </p>
            <p>
              Enjoy beautiful scenery, convenient beach access, thoughtfully
              designed rooms, and a welcoming coastal atmosphere.
            </p>
            <p>
              Explore the available accommodations and contact the property to
              confirm pet policies before making your reservation.
            </p>
            <p className="font-serif text-2xl italic text-card">
              Plan your next pet-friendly Oregon Coast getaway at Three Arch
              Inn.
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
