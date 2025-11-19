import PricingCards from "@/components/PricingCards";
import FAQ from "@/components/FAQ";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, CreditCard, RefreshCcw } from "lucide-react";

const guarantees = [
  {
    icon: Shield,
    title: "Money-Back Guarantee",
    description: "Agar aap satisfied nahi hain, 100% refund – no questions asked"
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Monthly, quarterly, ya yearly payment options available"
  },
  {
    icon: RefreshCcw,
    title: "Cancel Anytime",
    description: "No long-term contracts – cancel kar sakte hain anytime without penalty"
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen">
      <section className="bg-accent/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Pricing Plans
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose the perfect plan for your business – transparent pricing with no hidden charges
            </p>
          </div>
        </div>
      </section>

      <PricingCards />

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Guarantees
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {guarantees.map((guarantee, index) => (
              <Card key={index} className="text-center bg-accent/30">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <guarantee.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{guarantee.title}</h3>
                  <p className="text-sm text-muted-foreground">{guarantee.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  );
}
