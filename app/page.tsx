"use client";

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Rooms } from "@/components/rooms";
import { Experience } from "@/components/experience";
import { Location } from "@/components/location";
import { Footer } from "@/components/footer";
import Script from "next/script";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Experience />
      <Location />
      <Footer />
      
      {/* ReservationKey Booking Widget */}
      <Script
        id="reservation-key-config"
        strategy="afterInteractive"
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
      <Script
        src="https://v2.reservationkey.com/p/embed.js"
        strategy="afterInteractive"
      />
    </main>
  );
}
