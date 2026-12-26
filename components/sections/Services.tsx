import ServiceCard from "@/components/ServiceCard";

const services = [
  { group: "Marketing and creative", name: "Social Media Management", description: "Hire us to plan, create, and manage your brand’s social channels.", slug: "social-media-management" },
  { group: "Marketing and creative", name: "Performance Marketing", description: "Hire us to plan and optimise paid campaigns against your business goals.", slug: "performance-marketing" },
  { group: "Marketing and creative", name: "Branding & Creative Direction", description: "Hire us to build a clear visual identity and consistent creative direction.", slug: "branding-creative-direction" },
  { group: "Marketing and creative", name: "Media Production", description: "Hire us to produce photos and video for campaigns and digital channels.", slug: "media-production" },
  { group: "Digital development", name: "Website Design & Development", description: "Hire us to design and build a responsive, conversion-focused website.", slug: "website-development" },
  { group: "Digital development", name: "App Development", description: "Hire us to create customer or staff apps around real workflows.", slug: "app-development" },
  { group: "Digital development", name: "Custom Systems & CRM Development", description: "Hire us to build custom CRMs, dashboards, and internal systems.", slug: "custom-systems-crm" },
  { group: "Outdoor and print", name: "Outdoor Advertising & Billboards", description: "Hire us to plan, design, and coordinate outdoor advertising campaigns.", slug: "outdoor-advertising" },
  { group: "Outdoor and print", name: "Printing & Production", description: "Hire us to produce consistent printed brand materials and campaign assets.", slug: "printing-production" },
  { group: "Events", name: "Event Production & Coverage", description: "Hire us to produce event moments and capture photo and video coverage.", slug: "event-production-coverage" },
  { group: "Events", name: "Event Ushers", description: "Hire us to welcome guests, support registration, and guide attendees.", slug: "event-production-coverage", hash: "ushers" },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-black/[0.06] bg-gray-50 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-700 md:text-sm">Services</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-black md:text-5xl">
          Strategy, creative, development, and on-site delivery
        </h2>
        <ul className="service-grid mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.name}>
              <ServiceCard
                lang="en"
                href={`/services/${service.slug}${service.hash ? `#${service.hash}` : ""}`}
                group={service.group}
                title={service.name}
                description={service.description}
                cta="View Service"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
