import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Users, Zap } from "lucide-react";
import prakashImage from "@assets/generated_images/Prakash_professional_photo_ad65f2de.png";

const skills = [
  "AI & Automation",
  "Microsoft Office Expert",
  "Zoho Specialist",
  "Data Analysis",
  "Dashboard Design",
  "Business Consulting"
];

const stats = [
  { icon: Users, label: "Happy Clients", value: "100+" },
  { icon: Award, label: "Projects Completed", value: "200+" },
  { icon: GraduationCap, label: "Training Sessions", value: "50+" },
  { icon: Zap, label: "Years Experience", value: "5+" }
];

export default function AboutSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src={prakashImage}
                alt="Prakash - AI Professional"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 max-w-xs">
              <Card className="bg-background shadow-xl">
                <CardContent className="p-6">
                  <p className="font-semibold text-foreground">Prakash</p>
                  <p className="text-sm text-muted-foreground">AI-trained Professional</p>
                  <p className="mt-2 text-xs text-muted-foreground">Age: 26</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Prakash
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              My name is Prakash, Age 26. I am an AI-trained professional who helps local companies and
              offices use AI for smarter, faster, and more accurate work.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              I provide complete AI support for office work, data management, document creation, software
              automation, and AI-powered business growth.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm" data-testid={`badge-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild data-testid="button-about-contact">
                <a href="/contact">Contact Me</a>
              </Button>
              <Button variant="outline" asChild data-testid="button-about-whatsapp">
                <a href="https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20want%20to%20know%20more%20about%20you">
                  WhatsApp Me
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
