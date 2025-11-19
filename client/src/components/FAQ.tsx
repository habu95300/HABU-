import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "AI services me kitna time lagta hai?",
    answer: "Simple tasks jaise data entry ya document formatting 1-2 days me ho jata hai. Complex projects jaise dashboard setup ya complete automation 1-2 weeks tak le sakte hain. Hum har project ki timeline pehle batate hain."
  },
  {
    question: "Kya aap training bhi dete ho?",
    answer: "Haan bilkul! Humari Standard aur Premium plans me monthly training sessions included hain. Hum aapko aur aapki team ko AI tools use karna sikhate hain taaki aap khud bhi kaam kar sako. Training Hindi/English dono me available hai."
  },
  {
    question: "Payment kaise karna hai?",
    answer: "Payment flexible hai – bank transfer, UPI, ya cash. Monthly plans ke liye advance payment hota hai. One-time projects ke liye 50% advance aur 50% completion par. GST invoice bhi provide karte hain."
  },
  {
    question: "Kya data safe rahega?",
    answer: "100% safe! Hum aapka koi bhi data share nahi karte. Sab kuch confidential rehta hai. Projects complete hone ke baad aapka data delete kar dete hain agar aap chahte ho. Security hamari priority hai."
  },
  {
    question: "Emergency me support milega?",
    answer: "Standard aur Premium plan me 24/7 WhatsApp support hai. Basic plan me 9 AM - 6 PM support milta hai. Emergency situations me hum turant help karte hain – no waiting time for urgent issues."
  },
  {
    question: "Revision ya changes free hain?",
    answer: "Basic plan me 2 free revisions included hain. Standard aur Premium me unlimited revisions milte hain. Agar project ke baad major changes chahiye to nominal charges lag sakte hain – hum pehle discuss karenge."
  },
  {
    question: "Kaunse businesses ke saath work karte ho?",
    answer: "Retail shops, coaching centres, trading companies, offices, schools, small businesses – sabke saath kaam karte hain. Business size matter nahi karta, hum har type ki requirement handle kar sakte hain."
  },
  {
    question: "Demo ya sample dekh sakte hain?",
    answer: "Haan! Free consultation me hum similar projects ke samples dikhate hain. Aap apni requirement batao, hum exactly aise sample ya demo banakar dikhayenge. Call karo 7877609190 par demo ke liye."
  }
];

export default function FAQ() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Common questions jo clients poochte hain – shayad aapka answer bhi yahan mil jaye
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a href="/contact" className="font-semibold text-primary hover:underline">
              Contact us
            </a>
            {" "}ya direct call karo{" "}
            <a href="tel:7877609190" className="font-semibold text-primary hover:underline">
              7877609190
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
