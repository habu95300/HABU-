import { Button } from "@/components/ui/button";
import { ArrowRight, PhoneCall } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_banner_AI_office_ec9f7af9.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="AI Office Workspace"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Smart AI Services for Every Local Business
          </h1>
          <p className="mt-4 text-xl text-foreground/80 font-medium">
            By Prakash (26)
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Hum aapke office ka AI partner – fast, affordable aur reliable. Office automation se lekar
            data management tak, complete AI support for smart business growth.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" asChild data-testid="button-hero-quote">
              <a href="https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20AI%20services">
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-hero-call" className="backdrop-blur-sm bg-background/80">
              <a href="tel:7877609190">
                <PhoneCall className="mr-2 h-5 w-5" />
                Book Free Call
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary"></div>
              <span>26 Years Experience in AI</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary"></div>
              <span>100+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary"></div>
              <span>24/7 Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
