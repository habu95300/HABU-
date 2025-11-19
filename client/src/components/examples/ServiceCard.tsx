import ServiceCard from '../ServiceCard'
import { Cog } from 'lucide-react'

export default function ServiceCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <ServiceCard
        icon={Cog}
        title="AI Office Automation"
        description="Complete office work automation with AI"
        features={[
          "Document writing aur reports",
          "Email drafting automatically",
          "File organization smart way me",
          "Office workflow automation"
        ]}
        href="/services/office-automation"
      />
    </div>
  )
}
