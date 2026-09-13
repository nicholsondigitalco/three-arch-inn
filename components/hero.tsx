"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const heroImages = [
  {
    src: "/images/hero-coast.jpg",
    alt: "Sweeping aerial view of the Oregon Coast with forested hills and sandy beaches",
  },
  {
    src: "/images/hero-building.jpg",
    alt: "Three Arch Inn building exterior in Oceanside, Oregon",
  },
  {
    src: "/images/hero-beach.jpg",
    alt: "Haystack Rock on the Oregon Coast with misty atmospheric conditions",
  },
  {
    src: "/images/featured-ocean-view.jpg",
    alt: "Living room with panoramic ocean view at Three Arch Inn",
  },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end">
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            className={`object-cover transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            priority={index === 0}
          />
        ))}
        <div className="absolute inset-0 bg-foreground/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20 md:pb-32">
        <Image
          src="/images/logo-white.png"
          alt="Three Arch Inn"
          width={240}
          height={120}
          className="mb-6 w-[160px] md:w-[200px] lg:w-[240px] h-auto"
          priority
        />
        <p className="text-lg md:text-xl text-card/80 max-w-xl mb-8 leading-relaxed">
          A coastal retreat where the rhythm of the Pacific meets the warmth of home. 
          Wake to breathtaking views of Three Arch Rocks on Oregon&apos;s most scenic shore.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            id="rk-book-now"
            size="lg"
            className="bg-card text-foreground hover:bg-card/90 px-8 text-base"
          >
            Check Availability
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-card/50 text-card bg-transparent hover:bg-card/10 px-8 text-base"
            asChild
          >
            <a href="#rooms">Explore Rooms</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center">
          <div className="w-px h-10 bg-card/40" />
          <svg 
            width="12" 
            height="8" 
            viewBox="0 0 12 8" 
            fill="none" 
            className="text-card/40 -mt-px"
          >
            <path 
              d="M1 1L6 6L11 1" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
