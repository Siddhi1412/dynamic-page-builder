import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import pages from "@/data/pages.json";
import { Metadata } from "next";

type PageProps = {
  params: {
    slug: string;
  };
};

const components: Record<string, any> = {
  text: dynamic(() => import("@/components/TextSection")),
  image: dynamic(() => import("@/components/ImageSection")),
  stats: dynamic(() => import("@/components/StatsSection")),
  card: dynamic(() => import("@/components/CardSection")),
  cta: dynamic(() => import("@/components/CTASection")),
};

export default function Page({ params }: PageProps) {
  const content = pages[params.slug as keyof typeof pages];

  if (!content) {
    notFound();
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
