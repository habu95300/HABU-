import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="text-2xl font-bold text-primary">HABU</span>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-semibold leading-6 transition-colors hover:text-primary ${
                location === item.href ? "text-primary" : "text-foreground"
              }`}
              data-testid={`link-${item.name.toLowerCase()}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-3">
          <Button variant="ghost" size="sm" asChild data-testid="button-call">
            <a href="tel:7877609190">
              <Phone className="mr-2 h-4 w-4" />
              7877609190
            </a>
          </Button>
          <Button size="sm" asChild data-testid="button-get-quote">
            <a href="https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20AI%20services">
              Get Quote
            </a>
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden" data-testid="mobile-menu">
          <div className="fixed inset-0 z-50 bg-background">
            <div className="flex items-center justify-between p-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-2xl font-bold text-primary">HABU</span>
              </Link>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="button-close-menu"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            <div className="mt-6 flow-root px-4">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-accent ${
                      location === item.href ? "text-primary" : "text-foreground"
                    }`}
                    data-testid={`link-mobile-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="mt-6 flex flex-col gap-3">
                  <Button variant="outline" asChild data-testid="button-mobile-call">
                    <a href="tel:7877609190">
                      <Phone className="mr-2 h-4 w-4" />
                      7877609190
                    </a>
                  </Button>
                  <Button asChild data-testid="button-mobile-quote">
                    <a href="https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20AI%20services">
                      Get Quote
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
