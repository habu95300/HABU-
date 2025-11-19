import FAQ from "@/components/FAQ";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-accent/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Sabse common questions jo clients poochte hain – answers yahan milenge
            </p>
          </div>
        </div>
      </section>

      <FAQ />

      <section className="bg-accent/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Still have questions?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Don't hesitate to reach out – hum help karne ke liye hamesha available hain
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild data-testid="button-faq-contact">
                <a href="/contact">Contact Us</a>
              </Button>
              <Button variant="outline" asChild data-testid="button-faq-whatsapp">
                <a href="https://wa.me/7877609190?text=Hello%20Prakash%2C%20I%20have%20a%20question">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
