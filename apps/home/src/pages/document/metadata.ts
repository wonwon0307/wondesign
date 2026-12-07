import type { Metadata } from "next";

import { getPageData } from "@/entities/document";
import { capitalize } from "@/shared/lib/capitalize";

interface Props {
  params: Promise<{ collection: string; slug: string[] }>;
}

export async function generateMetadata({
  params,
}: Readonly<Props>): Promise<Metadata> {
  const { collection, slug } = await params;

  const path = `/${collection}/${slug.join("/")}`;
  const data = getPageData(path);

  if (!data?.meta) {
    return {
      title: `${capitalize(collection)} | WonDesign`,
      description: `WonDesign ${capitalize(collection)} Documentation`,
    };
  }

  const { meta } = data;

  const title = meta.metaTitle ?? meta.title;

  return {
    title: `${title} | ${capitalize(collection)} | WonDesign`,
    description: meta.description,
  };
}
