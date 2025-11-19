import AboutSection from "@/components/AboutSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Target, Heart } from "lucide-react";

const values = [
  {
    icon: Briefcase,
    title: "Professional Excellence",
    description: "Har project me 100% dedication aur quality guarantee. Aapka business hamara priority hai."
  },
  {
    icon: Target,
    title: "Result-Oriented Approach",
    description: "Sirf service nahi, results dete hain. Measurable improvements in your business efficiency."
  },
  {
    icon: Heart,
    title: "Client Satisfaction",
    description: "Long-term relationships banate hain. After-sales support aur continuous improvement hamara commitment hai."
  }
];

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="bg-accent/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              About Prakash
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Your trusted AI partner for business growth
            </p>
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="bg-accent/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Kya cheez humko alag banati hai – hamari values aur commitment
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
