import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { name: "AI Office Automation", href: "/services/office-automation" },
    { name: "Microsoft Office Support", href: "/services/microsoft-office" },
    { name: "Zoho & Microsoft Tools", href: "/services/zoho-microsoft" },
    { name: "Data Conversion", href: "/services/data-conversion" },
    { name: "AI Training", href: "/services/ai-training" },
    { name: "Custom Dashboards", href: "/services/custom-dashboard" }
  ],
  company: [
    { name: "About Prakash", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Pricing Plans", href: "/pricing" },
    { name: "Contact Us", href: "/contact" },
    { name: "FAQ", href: "/faq" }
  ],
  legal: [
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" }
  ]
};

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-primary">HABU</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Smart AI Services for Every Local Business
            </p>
            <div className="mt-6 space-y-3">
              <a href="tel:7877609190" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-phone">
                <Phone className="h-4 w-4" />
                7877609190
              </a>
              <a href="mailto:Prakashswami21566@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-email">
                <Mail className="h-4 w-4" />
                Prakashswami21566@gmail.com
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Serving businesses across India</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} HABU.COM.IN - AI Services by Prakash. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
