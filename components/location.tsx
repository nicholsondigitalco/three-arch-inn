import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Location() {
  return (
    <section id="location" className="py-24 md:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map Placeholder */}
          <div className="aspect-square lg:aspect-auto relative rounded-sm overflow-hidden bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2809.0894044584744!2d-123.96844492392584!3d45.45683553191829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5494ab4c13d4d0c7%3A0x9b0e4f9d3e0d0e0f!2s1505%20Pacific%20Ave%2C%20Oceanside%2C%20OR%2097134!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map of Oceanside, Oregon"
              className="grayscale opacity-80"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Find Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
              Plan Your <span className="italic">Visit</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Located in the charming village of Oceanside, just 90 minutes from Portland. 
              We&apos;re happy to provide directions and recommendations for your coastal journey.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Address</h3>
                  <p className="text-sm text-muted-foreground">
                    1505 Pacific Ave<br />
                    Oceanside, Oregon 97134
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Phone</h3>
                  <p className="text-sm text-muted-foreground">
                    <a href="tel:+18884068795" className="hover:text-foreground transition-colors">
                      1 888-406-8795
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Email</h3>
                  <p className="text-sm text-muted-foreground">
                    <a href="mailto:info@threearchinn.com" className="hover:text-foreground transition-colors">
                      info@threearchinn.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Hours & Check-in</h3>
                  <p className="text-sm text-muted-foreground">
                    Respond to messages: 8am - 8pm<br />
                    Staff on property: 11am - 3pm<br />
                    Check-in: after 3pm / Check-out: by noon
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                id="rk-book-now"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
              >
                Book Your Stay
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border hover:bg-card px-8"
                asChild
              >
                <a href="mailto:info@threearchinn.com">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
