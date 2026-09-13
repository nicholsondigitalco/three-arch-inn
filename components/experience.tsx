import Image from "next/image";
import { Sparkles, Waves, Binoculars, Sun } from "lucide-react";

const experiences = [
  {
    icon: Sparkles,
    title: "Newly Renovated Rooms",
    description:
      "Our recently updated rooms feature modern coastal design with premium linens, stunning views, and thoughtful amenities.",
  },
  {
    icon: Waves,
    title: "Beach Access",
    description:
      "A private path leads directly to the beach, perfect for morning walks or watching spectacular sunsets.",
  },
  {
    icon: Binoculars,
    title: "Wildlife Watching",
    description:
      "Three Arch Rocks is home to puffins, seals, and sea lions. Bring binoculars or borrow ours.",
  },
  {
    icon: Sun,
    title: "Local Adventures",
    description:
      "From Cape Meares Lighthouse to Tillamook Creamery, we'll help you discover the best of the coast.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src="/images/experience-living.webp"
                  alt="Loft living room with ocean views at Three Arch Inn"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square relative rounded-sm overflow-hidden bg-accent/10 flex items-center justify-center">
                <div className="text-center p-6">
                  <Sparkles className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Newly Renovated</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square relative rounded-sm overflow-hidden bg-primary/10 flex items-center justify-center">
                <div className="text-center p-6">
                  <Waves className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Steps from the ocean</p>
                </div>
              </div>
              <div className="aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src="/images/experience-coast.jpg"
                  alt="Stunning aerial view of the Oregon Coast"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              The Experience
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
              More Than a <span className="italic">Place to Stay</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              At Three Arch Inn, we believe the best travel experiences happen when 
              you feel genuinely cared for. From the moment you arrive, our focus 
              is on creating moments of peace, discovery, and connection.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {experiences.map((exp) => (
                <div key={exp.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <exp.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
