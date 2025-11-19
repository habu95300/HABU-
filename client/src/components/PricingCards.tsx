import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "₹2,999",
    period: "/month",
    description: "Small businesses aur startups ke liye perfect",
    features: [
      "5 hours AI support monthly",
      "Basic office automation",
      "Email aur document help",
      "WhatsApp support (9 AM - 6 PM)",
      "2 revisions included"
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Standard",
    price: "₹5,999",
    period: "/month",
    description: "Growing businesses ke liye best choice",
    features: [
      "15 hours AI support monthly",
      "Advanced automation setup",
      "Excel, Zoho, Microsoft tools",
      "Priority WhatsApp support (24/7)",
      "Unlimited revisions",
      "Monthly training session",
      "Custom dashboard setup"
    ],
    cta: "Most Popular",
    popular: true
  },
  {
    name: "Premium",
    price: "₹9,999",
    period: "/month",
    description: "Complete AI transformation ke liye",
    features: [
      "30 hours AI support monthly",
      "Full office AI automation",
      "All services included",
      "Dedicated support (24/7)",
      "Unlimited revisions aur updates",
      "Weekly training sessions",
      "Custom integrations",
      "On-site visit (if needed)"
    ],
    cta: "Go Premium",
    popular: false
  }
];

export default function PricingCards() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple & Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose karo apne business ke liye best plan – no hidden charges, full transparency
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`flex flex-col ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}
            >
              <CardHeader>
                {plan.popular && (
                  <Badge className="mb-3 w-fit bg-primary" data-testid={`badge-popular-${plan.name.toLowerCase()}`}>
                    <Star className="mr-1 h-3 w-3 fill-current" />
                    Most Popular
                  </Badge>
                )}
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                  data-testid={`button-pricing-${plan.name.toLowerCase()}`}
                >
                  <a href={`https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20${plan.name}%20plan`}>
                    {plan.cta}
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Card className="mx-auto mt-12 max-w-4xl bg-accent/50">
          <CardHeader>
            <CardTitle>Custom Enterprise Plan</CardTitle>
            <CardDescription>
              Large businesses aur special requirements ke liye custom solution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Apni specific needs batao aur hum aapke liye ek custom plan banayenge – unlimited possibilities with dedicated support.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" asChild data-testid="button-contact-custom">
              <a href="/contact">Contact for Custom Plan</a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
