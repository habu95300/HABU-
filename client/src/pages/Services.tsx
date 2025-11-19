import ServicesGrid from "@/components/ServicesGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, CheckCircle, HeadphonesIcon } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Quick turnaround time – urgent projects bhi handle karte hain"
  },
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description: "100% accuracy guarantee with unlimited revisions (Standard/Premium plans)"
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Direct access to Prakash – no middlemen, no call centers"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <section className="bg-accent/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Our AI Services
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Complete AI solutions for every business need – simple, affordable aur effective
            </p>
          </div>
        </div>
      </section>

      <ServicesGrid />

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Choose Our Services?
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
