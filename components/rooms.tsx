"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, PawPrint, Maximize, Bath, Tv, UtensilsCrossed, Eye } from "lucide-react";

const rooms = [
  {
    name: "King Loft Studio",
    roomNumber: "Room 1",
    sqFt: "355 Sq. Feet",
    sleeps: 5,
    petsAllowed: false,
    features: ["Unique Loft Layout", "Full Kitchen", "Private Balcony", "Queen Sofa Sleeper"],
  },
  {
    name: "King Standard Room",
    roomNumber: "Room 2",
    sqFt: "320 Sq. Feet",
    sleeps: 4,
    petsAllowed: true,
    features: ["King Bed", "Ocean-View Window", "Twin Pull-Out Chair", "Pet-Friendly"],
  },
  {
    name: "King Standard Room",
    roomNumber: "Room 3",
    sqFt: "285 Sq. Feet",
    sleeps: 3,
    petsAllowed: true,
    features: ["King Bed", "Ocean-View Window", "Twin Pull-Out Chair", "Pet-Friendly"],
  },
  {
    name: "King Loft Studio",
    roomNumber: "Room 4",
    sqFt: "285 Sq. Feet",
    sleeps: 4,
    petsAllowed: false,
    features: ["Unique Loft Layout", "Private Balcony", "Queen Sofa Sleeper"],
  },
  {
    name: "Two Queen Bedroom Apartment",
    roomNumber: "Room 5",
    sqFt: "500 Sq. Feet",
    sleeps: 4,
    petsAllowed: true,
    features: ["2 Queen Beds", "Full Kitchen", "Private Patio", "Pet-Friendly"],
  },
  {
    name: "One King Bedroom Apartment",
    roomNumber: "Room 6",
    sqFt: "600 Sq. Feet",
    sleeps: 8,
    petsAllowed: true,
    features: ["King Bed", "Full Kitchen", "Private Balcony", "2 Queen Sofa Sleepers"],
  },
];

const featureIcons: Record<string, typeof Users> = {
  "Unique Loft Layout": Maximize,
  "Full Kitchen": UtensilsCrossed,
  "Private Patio": Eye,
  "Private Balcony": Eye,
  
  "King Bed": Bath,
  "2 Queen Beds": Bath,
  "Ocean-View Window": Eye,
  "Sofa Sleeper": Bath,
  "Pet-Friendly": PawPrint,
  
  "Fold-Out Futon": Bath,
};

export function Rooms() {
  return (
    <section id="rooms" className="py-24 md:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Accommodations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">
            Rest & <span className="italic">Rejuvenate</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each of our six rooms has been thoughtfully designed to provide comfort 
            and connection to the stunning coastal landscape just beyond your window.
          </p>
        </div>

        {/* Featured Room Image */}
        <div className="relative aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden mb-16">
          <Image
            src="/images/featured-ocean-view.jpg"
            alt="One King Apartment Suite with stunning ocean view"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-foreground/70 via-foreground/30 sm:via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-auto md:bottom-12 md:left-12 text-card">
            <p className="text-xs sm:text-sm tracking-widest uppercase mb-2 text-card/70">Featured</p>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light mb-2">One King Bedroom Apartment</h3>
            <p className="text-card/80 max-w-md text-sm sm:text-base">
              600 sq. ft. of comfort with full kitchen and private balcony
            </p>
          </div>
        </div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Link
              key={room.roomNumber}
              href="/rooms"
              className="bg-card rounded-sm p-6 border border-border hover:border-accent/50 transition-colors block cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs tracking-widest uppercase text-muted-foreground">{room.roomNumber}</p>
                {room.petsAllowed && (
                  <span className="inline-flex items-center gap-1 text-xs text-accent">
                    <PawPrint className="w-3 h-3" />
                    Pet-Friendly
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">{room.name}</h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5">
                  <Maximize className="w-4 h-4" />
                  {room.sqFt}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  Sleeps {room.sleeps}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {room.features.map((feature) => {
                  const Icon = featureIcons[feature] || Tv;
                  return (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded"
                    >
                      <Icon className="w-3 h-3" />
                      {feature}
                    </span>
                  );
                })}
              </div>
              <div className="pt-4 border-t border-border">
                <span className="text-primary hover:text-primary/80 w-full text-sm font-medium text-center block">
                  View Room Details
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            id="rk-book-now"
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            Check Availability
          </Button>
        </div>
      </div>
    </section>
  );
}
