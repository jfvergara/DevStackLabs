import { RootRedirect } from "@/components/site/root-redirect";
import { legalSlugs } from "@/data/legal";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export default async function Redirect({ params }: PageProps) {
  const { slug } = await params;
  return <RootRedirect path={`/products/${slug}/privacidad`} />;
}
