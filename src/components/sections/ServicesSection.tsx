import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/content/site";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      tabIndex={-1}
      className="bg-surface py-16 focus:outline-none"
    >
      <SectionHeading
        id="services-heading"
        eyebrow="Our Services"
        title="Care for every stage of life."
        className="container-x"
      />
      <Carousel label="Our services" className="mt-8" slideClassName="basis-[84%] max-w-[22rem]">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} total={services.length} />
        ))}
      </Carousel>
    </section>
  );
}
