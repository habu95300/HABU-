import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    title: "Phone",
    detail: "7877609190",
    action: "Call Now",
    href: "tel:7877609190",
    description: "Direct call for instant support"
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "7877609190",
    action: "Chat on WhatsApp",
    href: "https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20AI%20services",
    description: "Quick responses on WhatsApp"
  },
  {
    icon: Mail,
    title: "Email",
    detail: "Prakashswami21566@gmail.com",
    action: "Send Email",
    href: "mailto:Prakashswami21566@gmail.com",
    description: "For detailed inquiries"
  },
  {
    icon: MapPin,
    title: "Service Area",
    detail: "All India",
    action: "Remote Service Available",
    href: "#",
    description: "Serving businesses nationwide"
  }
];

export default function Contact() {
  return (
    <div className="min-h-screen">
      <section className="bg-accent/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Koi bhi sawal ho ya project discuss karna ho – hum available hain
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-4 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover-elevate transition-all">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <method.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                  <p className="text-sm font-medium text-foreground mb-3">{method.detail}</p>
                  {method.href !== "#" && (
                    <a
                      href={method.href}
                      className="text-sm text-primary hover:underline"
                      data-testid={`link-contact-${method.title.toLowerCase()}`}
                    >
                      {method.action}
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />

      <section className="bg-accent/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Response Time
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              WhatsApp messages: <span className="font-semibold text-foreground">Within 1 hour</span> (during business hours)
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              Email inquiries: <span className="font-semibold text-foreground">Within 24 hours</span>
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              Emergency support: <span className="font-semibold text-foreground">Call directly</span> for immediate assistance
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
