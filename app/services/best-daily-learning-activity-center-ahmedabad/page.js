import { services } from "@/data/services";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const service = services.find(s => s.slug === "best-daily-learning-activity-center-ahmedabad");

import { generatePageMeta } from "@/lib/seo";

export const metadata = generatePageMeta({
  title: service?.metaTitle || "Child Development Services",
  description: service?.metaDescription || "",
  path: `/services/${service?.slug}`
});

export default function ServicePage() {
  if (!service) return <div>Service not found</div>;
  return <ServicePageTemplate service={service} />;
}
