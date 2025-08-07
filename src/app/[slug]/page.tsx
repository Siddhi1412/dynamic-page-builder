import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import pages from "@/data/pages.json";

// Dynamically load components
const components: Record<string, any> = {
  text: dynamic(() => import("@/components/TextSection")),
  image: dynamic(() => import("@/components/ImageSection")),
  stats: dynamic(() => import("@/components/StatsSection")),
  card: dynamic(() => import("@/components/CardSection")),
  cta: dynamic(() => import("@/components/CTASection")),
};

export default async function Page({ params }: { params: { slug: string } }) {
  const content = pages[params.slug];

  if (!content) {
    notFound(); // 404 if slug not found
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-12">
      {content.map((block: any, index: number) => {
        const Component = components[block.type];
        if (!Component) return null;
        return <Component key={index} {...block.props} />;
      })}
    </main>
  );
}
