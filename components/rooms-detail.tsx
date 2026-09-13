"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Users, PawPrint, Maximize, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Room {
  id: string;
  name: string;
  roomNumber: string;
  sqFt: string;
  sleeps: number;
  petsAllowed: boolean;
  features: string[];
  description: string;
  photos: string[];
}

const rooms: Room[] = [
  {
    id: "room-1",
    name: "King Loft Studio",
    roomNumber: "Room 1",
    sqFt: "355 Sq. Feet",
    sleeps: 5,
    petsAllowed: false,
    features: ["Unique Loft Layout", "Full Kitchen", "Private Balcony", "Queen Sofa Sleeper"],
    description: "Our distinctive corner loft studio features a unique multi-level layout with a king bed, queen sofa sleeper, full kitchen for preparing meals, and your own private balcony to enjoy the coastal air. Sleeps up to 5 guests.",
    photos: [
      "/images/rooms/room1-living.webp",
      "/images/rooms/room1-kitchen-spiral.webp",
      "/images/rooms/room1-kitchen.webp",
      "/images/rooms/room1-loft-dresser.webp",
      "/images/rooms/room1-bedroom.png",
    ],
  },
  {
    id: "room-2",
    name: "King Standard Room",
    roomNumber: "Room 2",
    sqFt: "320 Sq. Feet",
    sleeps: 4,
    petsAllowed: true,
    features: ["King Bed", "Ocean-View Window", "Twin Pull-Out Chair", "Pet-Friendly"],
    description: "A comfortable king room with stunning ocean views through a large window. Features a plush king bed and a chair with twin pull-out bed for additional guests. This pet-friendly room welcomes your furry companions.",
    photos: [
      "/images/rooms/room2-bedroom.png",
      "/images/rooms/room2-ocean-view.png",
    ],
  },
  {
    id: "room-3",
    name: "King Standard Room",
    roomNumber: "Room 3",
    sqFt: "285 Sq. Feet",
    sleeps: 3,
    petsAllowed: true,
    features: ["King Bed", "Ocean-View Window", "Twin Pull-Out Chair", "Pet-Friendly"],
    description: "A cozy retreat featuring a comfortable king bed, ocean-view window, and a chair with twin pull-out bed, perfect for unwinding after a day exploring the coast. Pets are welcome in this inviting room.",
    photos: [
      "/images/rooms/room3-bedroom.png",
      "/images/rooms/room3-ocean-view.png",
    ],
  },
  {
    id: "room-4",
    name: "King Loft Studio",
    roomNumber: "Room 4",
    sqFt: "285 Sq. Feet",
    sleeps: 4,
    petsAllowed: false,
    features: ["Unique Loft Layout", "Private Balcony", "Queen Sofa Sleeper"],
    description: "Experience our charming loft studio with a unique two-level layout. Enjoy a king bed, queen sofa sleeper, and private balcony with views. Perfect for couples or small families.",
    photos: [
      "/images/rooms/room4-living.webp",
      "/images/rooms/room4-kitchen.webp",
      "/images/rooms/room4-bedroom.png",
    ],
  },
  {
    id: "room-5",
    name: "Two Queen Bedroom Apartment",
    roomNumber: "Room 5",
    sqFt: "500 Sq. Feet",
    sleeps: 4,
    petsAllowed: true,
    features: ["2 Queen Beds", "Full Kitchen", "Private Patio", "Pet-Friendly"],
    description: "Our spacious apartment features two comfortable queen beds, a fully equipped kitchen for home-cooked meals, and a private patio. This pet-friendly apartment is ideal for families or groups traveling together.",
    photos: [
      "/images/rooms/room5-living.webp",
      "/images/rooms/room5-bedroom.webp",
    ],
  },
  {
    id: "room-6",
    name: "One King Bedroom Apartment",
    roomNumber: "Room 6",
    sqFt: "600 Sq. Feet",
    sleeps: 8,
    petsAllowed: true,
    features: ["King Bed", "Full Kitchen", "Private Balcony", "2 Queen Sofa Sleepers"],
    description: "Our largest and most luxurious accommodation at 600 square feet. Features a king bed, two queen sofa sleepers (one in the bedroom and one in the living room), full kitchen, and a private balcony. Pet-friendly and perfect for extended stays.",
    photos: [
      "/images/rooms/room6-living2.png",
      "/images/rooms/room6-bedroom.webp",
      "/images/rooms/room6-living1.png",
    ],
  },
];

function RoomPhotoGallery({ photos, roomName }: { photos: string[]; roomName: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Placeholder when no photos are available
  if (photos.length === 0) {
    return (
      <div className="aspect-[4/3] bg-secondary/50 rounded-sm flex items-center justify-center border border-border">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm text-muted-foreground">Photos coming soon</p>
        </div>
      </div>
    );
  }

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="relative aspect-[4/3] rounded-sm overflow-hidden group">
      <Image
        src={photos[currentIndex]}
        alt={`${roomName} - Photo ${currentIndex + 1}`}
        fill
        className="object-cover"
      />
      {photos.length > 1 && (
        <>
          <button
            onClick={prevPhoto}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={nextPhoto}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-xs text-foreground">
            {currentIndex + 1} / {photos.length}
          </div>
        </>
      )}
    </div>
  );
}

export function RoomsDetail() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Our Accommodations
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6">
            Rooms & <span className="italic">Suites</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each of our six uniquely designed rooms offers comfort, character, and stunning 
            views of the Oregon Coast. Find your perfect coastal retreat.
          </p>
        </div>

        {/* Room Listings */}
        <div className="space-y-16 md:space-y-24">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              id={room.id}
              className={`grid md:grid-cols-2 gap-8 md:gap-12 items-start ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Photo Gallery */}
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <RoomPhotoGallery photos={room.photos} roomName={room.name} />
              </div>

              {/* Room Info */}
              <div className={`space-y-6 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div>
                  <p className="text-sm tracking-widest uppercase text-muted-foreground mb-2">
                    {room.roomNumber}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
                    {room.name}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {room.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-6 py-4 border-y border-border">
                  <div className="flex items-center gap-2">
                    <Maximize className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">{room.sqFt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">Sleeps {room.sleeps}</span>
                  </div>
                  {room.petsAllowed && (
                    <div className="flex items-center gap-2">
                      <PawPrint className="w-5 h-5 text-accent" />
                      <span className="text-sm text-accent">Pet-Friendly</span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">Room Features</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {room.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <Button
                    id="rk-book-now"
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center py-12 bg-secondary/30 rounded-sm">
          <h3 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
            Ready to book your stay?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Check availability and secure your coastal getaway at Three Arch Inn.
          </p>
          <Button
            id="rk-book-now"
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            View All Availability
          </Button>
        </div>
      </div>
    </section>
  );
}
