import { Check } from "lucide-react";

const benefits = [
  {
    title: "Local Business Expert",
    description: "Indian businesses ki zaroorat samajhte hain – practical aur affordable solutions"
  },
  {
    title: "Fast & Reliable Service",
    description: "Quick turnaround time with 100% accuracy guarantee – apka time valuable hai"
  },
  {
    title: "Personal Support",
    description: "Direct contact with Prakash – no call centers, seedha baat expert se"
  },
  {
    title: "Affordable Pricing",
    description: "Budget-friendly packages for small businesses – expensive tools ki zaroorat nahi"
  },
  {
    title: "Complete Training",
    description: "Sirf service nahi, aapko bhi seekhate hain – long-term solution"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="bg-accent/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Choose HABU AI Services?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Kyunki hum aapke business ko samajhte hain aur practical solutions dete hain
            </p>
          </div>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
