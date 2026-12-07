import { RootRedirect } from "@/components/site/root-redirect";
import { getAllProductSlugs } from "@/data/products";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export default async function Redirect({ params }: PageProps) {
  const { slug } = await params;
  return <RootRedirect path={`/products/${slug}`} />;
}
