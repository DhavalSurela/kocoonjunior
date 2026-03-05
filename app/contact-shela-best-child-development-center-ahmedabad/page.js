import { generatePageMeta } from "@/lib/seo";
import { branches } from "@/data/branches";
import BranchPageTemplate from "@/components/BranchPageTemplate";

const branch = branches.find(b => b.slug === "contact-shela-best-child-development-center-ahmedabad");

export const metadata = generatePageMeta({
  title: "Contact Shela Branch | Kocoon Junior",
  description: "Visit our Shela center in Ahmedabad for expert child development therapies including speech therapy, ABA, and special education.",
  path: "/contact-shela-best-child-development-center-ahmedabad"
});

export default function ShelaContactPage() {
    if (!branch) return <div>Branch not found</div>;
    return <BranchPageTemplate currentBranch={branch} />;
}
