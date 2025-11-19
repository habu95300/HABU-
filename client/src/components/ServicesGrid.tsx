import ServiceCard from "./ServiceCard";
import { Bot, FileSpreadsheet, Cloud, FileStack, GraduationCap, LayoutDashboard, Palette, Database } from "lucide-react";
import officeAutomationImg from "@assets/generated_images/Office_automation_service_5b84b45d.png";
import excelImg from "@assets/generated_images/Excel_AI_service_d223561c.png";
import zohoImg from "@assets/generated_images/Zoho_tools_setup_60d78a27.png";
import dataConversionImg from "@assets/generated_images/Data_conversion_service_f8727a65.png";
import trainingImg from "@assets/generated_images/AI_training_service_a21b4ae8.png";
import dashboardImg from "@assets/generated_images/Custom_dashboard_service_49a92693.png";
import contentImg from "@assets/generated_images/Content_creation_service_1506c224.png";
import processingImg from "@assets/generated_images/Data_processing_service_80ac2a05.png";

const services = [
  {
    icon: Bot,
    title: "AI Office Work Automation",
    description: "Document writing, Reports, Email drafting, File organization ka complete solution",
    features: [
      "Automatic document aur report generation",
      "Email drafting with AI intelligence",
      "Smart file organization system",
      "Complete office workflow automation"
    ],
    href: "/services/office-automation",
    image: officeAutomationImg
  },
  {
    icon: FileSpreadsheet,
    title: "Microsoft Office AI Support",
    description: "Excel, PowerPoint, Word me AI-powered help aur automation",
    features: [
      "Smart Excel sheets aur dashboards",
      "Auto-generated charts aur graphs",
      "Professional PowerPoint presentations",
      "Advanced Word formatting aur templates"
    ],
    href: "/services/microsoft-office",
    image: excelImg
  },
  {
    icon: Cloud,
    title: "Zoho & Microsoft Tools Setup",
    description: "Complete business tools setup aur integration service",
    features: [
      "Zoho Books, CRM, People setup",
      "Microsoft Teams configuration",
      "OneDrive automation setup",
      "AI-based file management system"
    ],
    href: "/services/zoho-microsoft",
    image: zohoImg
  },
  {
    icon: FileStack,
    title: "Data Conversion Services",
    description: "Kisi bhi format se data convert karo – fast aur accurate",
    features: [
      "Image se Text extraction",
      "Photo se Excel data entry",
      "PDF to Word conversion",
      "Video/Audio se Notes generation"
    ],
    href: "/services/data-conversion",
    image: dataConversionImg
  },
  {
    icon: GraduationCap,
    title: "AI Training for Businesses",
    description: "Local businesses ke liye practical AI training sessions",
    features: [
      "Basic AI tools ka training",
      "Office productivity AI",
      "WhatsApp aur Email automation",
      "Complete staff training programs"
    ],
    href: "/services/ai-training",
    image: trainingImg
  },
  {
    icon: LayoutDashboard,
    title: "Custom AI Dashboard Setup",
    description: "Apne business ke liye customized dashboard aur analytics",
    features: [
      "Office aur School dashboards",
      "Sales aur CRM tracking",
      "Accounting dashboards",
      "Real-time analytics aur reports"
    ],
    href: "/services/custom-dashboard",
    image: dashboardImg
  },
  {
    icon: Palette,
    title: "Content Creation Using AI",
    description: "Professional graphics aur content AI se banao",
    features: [
      "Social media posters aur creatives",
      "Business brochures aur flyers",
      "Product descriptions generation",
      "Marketing content creation"
    ],
    href: "/services/content-creation",
    image: contentImg
  },
  {
    icon: Database,
    title: "Smart Data Processing",
    description: "Raw data ko organized aur useful format me convert karo",
    features: [
      "Raw data se Excel sheets",
      "Data cleaning aur formatting",
      "Smart data analysis",
      "Automated report generation"
    ],
    href: "/services/data-processing",
    image: processingImg
  }
];

export default function ServicesGrid() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our AI Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Har tarah ke business ke liye complete AI solutions – simple, fast aur affordable
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
