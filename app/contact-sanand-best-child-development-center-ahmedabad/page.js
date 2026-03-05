import { generatePageMeta } from "@/lib/seo";
import { branches } from "@/data/branches";
import BranchPageTemplate from "@/components/BranchPageTemplate";

const branch = branches.find(b => b.slug === "contact-sanand-best-child-development-center-ahmedabad");

export const metadata = generatePageMeta({
  title: "Contact Sanand Branch | Kocoon Junior",
  description: "Visit our Sanand center in Ahmedabad for expert child development therapies including speech therapy, ABA, and special education.",
  path: "/contact-sanand-best-child-development-center-ahmedabad"
});

export default function SanandContactPage() {
    if (!branch) return <div>Branch not found</div>;
    return <BranchPageTemplate currentBranch={branch} />;
}
