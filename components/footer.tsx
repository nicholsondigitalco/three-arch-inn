export function Footer() {
  return (
    <footer className="bg-foreground text-card py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-light mb-2">Three Arch Inn</h3>
            <p className="text-sm text-card/60 mb-4">Oceanside, Oregon</p>
            <p className="text-sm text-card/60 leading-relaxed">
              A cozy coastal retreat where the Pacific meets home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-4 text-card/80">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Rooms", href: "#rooms" },
                { label: "Experience", href: "#experience" },
                { label: "Location", href: "#location" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-card/60 hover:text-card transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-4 text-card/80">
              Contact
            </h4>
            <address className="text-sm text-card/60 not-italic space-y-2">
              <p>1505 Pacific Ave</p>
              <p>Oceanside, Oregon 97134</p>
              <p className="pt-2">
                <a href="tel:+18884068795" className="hover:text-card transition-colors">
                  1 888-406-8795
                </a>
              </p>
              <p>
                <a href="mailto:info@threearchinn.com" className="hover:text-card transition-colors">
                  info@threearchinn.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-card/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-card/40">
            &copy; {new Date().getFullYear()} Three Arch Inn. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-card/40">
            <a href="#" className="hover:text-card/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-card/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
