import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    business: "Kumar Electronics, Delhi",
    content: "Prakash ne hamare store ka poora data Excel me organize kar diya. Pehle 2-3 din lagta tha, ab 10 minute me ho jata hai. Bahut helpful aur affordable service!",
    rating: 5,
    initials: "RK"
  },
  {
    name: "Priya Sharma",
    business: "Sharma Coaching Centre",
    content: "Humari coaching centre ke liye custom dashboard banaya – attendance, fees, results sab ek jagah. Students aur parents bahut khush hain. Highly recommended!",
    rating: 5,
    initials: "PS"
  },
  {
    name: "Amit Patel",
    business: "Patel Trading Company",
    content: "Zoho Books aur WhatsApp automation setup kiya Prakash ne. Ab invoices automatically generate hote hain aur clients ko messages bhi. Time aur money dono bacha!",
    rating: 5,
    initials: "AP"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-accent/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real feedback from real businesses – dekho kya kehte hain hamare satisfied clients
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background" data-testid={`testimonial-${index}`}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.business}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
