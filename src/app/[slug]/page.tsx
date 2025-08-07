import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import pages from "@/data/pages.json";
import { Metadata } from "next";

// Dynamic import of components
const components: Record<string, any> = {
  text: dynamic(() => import("@/components/TextSection")),
  image: dynamic(() => import("@/components/ImageSection")),
  stats: dynamic(() => import("@/components/StatsSection")),
  card: dynamic(() => import("@/components/CardSection")),
  cta: dynamic(() => import("@/components/CTASection")),
};

// Define the props structure for the page
interface PageProps {
  params: {
    slug: string;
  };
}

// Optional: Generate metadata for each dynamic page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const content = pages[params.slug];
  if (!content) notFound();

  return {
    title: `Dynamic Page - ${params.slug}`,
  };
}

// Page component
export default function Page({ params }: PageProps) {
  const content = pages[params.slug];

  if (!content) {
    notFound(); // Show 404 page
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
