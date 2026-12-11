export const dynamicParams = false;

export function generateStaticParams() {
  return [{ collection: "foundations" }, { collection: "ui" }];
}

export { DocumentLayout as default } from "@/pages/document";
