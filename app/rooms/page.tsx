import type { Metadata } from "next";
import { RoomsDetail } from "@/components/rooms-detail";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Rooms | Three Arch Inn - Oceanside, Oregon",
  description:
    "Explore our six uniquely designed rooms at Three Arch Inn. From cozy king rooms to spacious apartment suites with full kitchens and ocean views.",
};

export default function RoomsPage() {
  return (
    <>
      <Script id="reservation-key-config" strategy="beforeInteractive">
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
      <Header />
      <main className="pt-20">
        <RoomsDetail />
      </main>
      <Footer />
    </>
  );
}
