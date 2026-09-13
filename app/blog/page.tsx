import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BlogList } from "@/components/blog-list";
import Script from "next/script";

export const metadata = {
  title: "Blog | Three Arch Inn",
  description: "Explore travel tips, local guides, and stories from the Oregon Coast at Three Arch Inn in Oceanside, Oregon.",
};

export default function BlogPage() {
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
      <main className="pt-24 pb-20 min-h-screen bg-background">
        <div className="max-w-5xl mx-auto px-6">
          {/* Page Header */}
          <div className="text-center mb-16">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Stories & Guides
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
              From the Coast
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Travel tips, local discoveries, and stories from the stunning Oregon Coast. 
              Plan your perfect getaway to Oceanside.
            </p>
          </div>

          <BlogList />
        </div>
      </main>
      <Footer />
    </>
  );
}
