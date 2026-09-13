import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Welcome to
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
              Your Coastal <span className="italic">Sanctuary</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nestled in the heart of Oceanside, Oregon, Three Arch Inn offers an 
                intimate escape where the rugged beauty of the Pacific Northwest meets 
                thoughtful hospitality.
              </p>
              <p>
                Our carefully curated rooms provide a warm haven after days spent 
                exploring tide pools, hiking coastal trails, or simply watching the 
                ever-changing moods of the sea. Each morning begins with a homemade 
                breakfast crafted from local ingredients, served with views that 
                never grow old.
              </p>
              <p>
                Named for the iconic Three Arch Rocks National Wildlife Refuge visible 
                from our shores, we invite you to slow down, breathe deeply, and 
                reconnect with what matters most.
              </p>
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src="/images/suite-living-room.webp"
                  alt="Suite living room with ocean views at Three Arch Inn"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden mt-8">
                <Image
                  src="/images/coastal-rocks.jpg"
                  alt="Dramatic coastal rock formations along the Oregon Coast"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-accent/30 rounded-sm -z-10" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-border max-w-3xl mx-auto">
          {[
            { number: "6", label: "Unique Rooms" },
            { number: "100ft", label: "To Beach Access" },
            { number: "4.5", label: "Guest Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl md:text-4xl text-foreground mb-2">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
