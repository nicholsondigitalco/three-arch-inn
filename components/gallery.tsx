"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const galleryImages = [
  // Hero images
  {
    src: "/images/hero-coast.jpg",
    alt: "Sweeping aerial view of the Oregon Coast with forested hills and sandy beaches",
    caption: "The stunning Oregon Coast near Oceanside",
  },
  {
    src: "/images/hero-building.jpg",
    alt: "Three Arch Inn building exterior in Oceanside, Oregon",
    caption: "Three Arch Inn - Our Oceanside property",
  },
  {
    src: "/images/hero-beach.jpg",
    alt: "Haystack Rock on the Oregon Coast with misty atmospheric conditions",
    caption: "Iconic coastal rock formations nearby",
  },
  {
    src: "/images/featured-ocean-view.jpg",
    alt: "Living room with panoramic ocean view at Three Arch Inn",
    caption: "Stunning views from our suites",
  },
  // About section images
  {
    src: "/images/suite-living-room.webp",
    alt: "Suite living room with ocean views at Three Arch Inn",
    caption: "Spacious loft suite with panoramic views",
  },
  {
    src: "/images/coastal-rocks.jpg",
    alt: "Dramatic coastal rock formations along the Oregon Coast",
    caption: "Dramatic Oregon Coast scenery",
  },
  // Experience section images
  {
    src: "/images/experience-living.webp",
    alt: "Loft living room with ocean views at Three Arch Inn",
    caption: "Relax in our cozy living spaces",
  },
  {
    src: "/images/experience-coast.jpg",
    alt: "Stunning aerial view of the Oregon Coast",
    caption: "Explore the beautiful Oregon coastline",
  },
  // Room 1 - Deluxe Corner King Loft Suite
  {
    src: "/images/rooms/room1-living.webp",
    alt: "Room 1 living room with ocean views",
    caption: "Room 1 - Deluxe Corner King Loft Suite",
  },
  {
    src: "/images/rooms/room1-kitchen-spiral.webp",
    alt: "Room 1 kitchen with spiral staircase",
    caption: "Room 1 - Full kitchen with spiral staircase to loft",
  },
  {
    src: "/images/rooms/room1-kitchen.webp",
    alt: "Room 1 full kitchen",
    caption: "Room 1 - Fully equipped kitchen",
  },
  {
    src: "/images/rooms/room1-loft-dresser.webp",
    alt: "Room 1 loft area with dresser",
    caption: "Room 1 - Loft area with ocean view",
  },
  {
    src: "/images/rooms/room1-bedroom.png",
    alt: "Room 1 loft bedroom",
    caption: "Room 1 - Cozy loft bedroom",
  },
  // Room 2 - King Room
  {
    src: "/images/rooms/room2-bedroom.png",
    alt: "Room 2 king bedroom with ocean view",
    caption: "Room 2 - King Room with coastal decor",
  },
  {
    src: "/images/rooms/room2-ocean-view.png",
    alt: "Room 2 view of Three Arch Rocks",
    caption: "Room 2 - Views of Three Arch Rocks",
  },
  // Room 3 - King Room
  {
    src: "/images/rooms/room3-bedroom.png",
    alt: "Room 3 king bedroom",
    caption: "Room 3 - King Room with sofa",
  },
  {
    src: "/images/rooms/room3-ocean-view.png",
    alt: "Room 3 ocean view",
    caption: "Room 3 - Stunning ocean views",
  },
  // Room 4 - King Loft Suite
  {
    src: "/images/rooms/room4-living.webp",
    alt: "Room 4 living room with high ceilings",
    caption: "Room 4 - King Loft Suite living area",
  },
  {
    src: "/images/rooms/room4-kitchen.webp",
    alt: "Room 4 kitchen with spiral staircase",
    caption: "Room 4 - Kitchen with loft access",
  },
  {
    src: "/images/rooms/room4-bedroom.png",
    alt: "Room 4 bedroom",
    caption: "Room 4 - Comfortable king bedroom",
  },
  // Room 5 - Two Queen Apartment Suite
  {
    src: "/images/rooms/room5-living.webp",
    alt: "Room 5 living area with ocean views",
    caption: "Room 5 - Two Queen Apartment Suite",
  },
  {
    src: "/images/rooms/room5-bedroom.webp",
    alt: "Room 5 bedroom with two queen beds",
    caption: "Room 5 - Spacious two queen bedroom",
  },
  // Room 6 - One King Apartment Suite
  {
    src: "/images/rooms/room6-living2.png",
    alt: "Room 6 living room with patio access",
    caption: "Room 6 - One King Apartment Suite",
  },
  {
    src: "/images/rooms/room6-bedroom.webp",
    alt: "Room 6 king bedroom",
    caption: "Room 6 - King bedroom with ocean view",
  },
  {
    src: "/images/rooms/room6-living1.png",
    alt: "Room 6 living and dining area",
    caption: "Room 6 - Living and dining area",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground hover:text-foreground/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <h1 className="font-serif text-lg">Three Arch Inn</h1>
          <Button id="rk-book-now" size="sm" className="bg-primary text-primary-foreground">
            Book Now
          </Button>
        </div>
      </header>

      {/* Gallery Content */}
      <section className="pt-32 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Explore Our Property
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground leading-tight">
              Photo <span className="italic">Gallery</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Take a visual tour of Three Arch Inn and the breathtaking Oregon Coast 
              that surrounds our cozy retreat.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                onClick={() => setSelectedImage(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-muted cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-card text-sm">{image.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-card/80 hover:text-card transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div
            className="relative max-w-5xl max-h-[80vh] w-full mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                fill
                className="object-contain"
              />
            </div>
            <p className="text-center text-card/80 mt-4 text-sm">
              {galleryImages[selectedImage].caption}
            </p>
          </div>

          {/* Navigation */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1
              );
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-card/80 hover:text-card transition-colors p-2"
            aria-label="Previous image"
          >
            <ArrowLeft className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev === galleryImages.length - 1 ? 0 : (prev ?? 0) + 1
              );
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-card/80 hover:text-card transition-colors p-2"
            aria-label="Next image"
          >
            <ArrowLeft className="w-8 h-8 rotate-180" />
          </button>
        </div>
      )}

      {/* Booking Widget Script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.ReservationKeyConfig = {
              idAccount: 89449,
              idReservationPage: 120499,
              embedMode: "auto",
              drawerWidth: "full",
              searchView: "availability",
              triggerSelector: "#rk-book-now"
            };
          `,
        }}
      />
      <script src="https://v2.reservationkey.com/p/embed.js" async />
    </>
  );
}
