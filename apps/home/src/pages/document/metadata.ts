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
  const collectionText = collection === "ui" ? "UI" : capitalize(collection);

  if (!data?.meta) {
    return {
      title: `${collectionText} | WonDesign`,
      description: `WonDesign ${collectionText} Documentation`,
    };
  }

  const { meta } = data;

  const title = meta.metaTitle ?? meta.title;

  return {
    title: `${title} | ${collectionText} | WonDesign`,
    description: meta.description,
  };
}
