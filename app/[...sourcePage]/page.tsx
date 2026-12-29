import { notFound } from "next/navigation";
import { sourceMetadata, SourcePageView } from "../source-pages/render";
import { sourcePages } from "../source-pages/routes";

type Props = { params: Promise<{ sourcePage: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sourcePages.map(({ path }) => ({ sourcePage: path.slice(1).split("/") }));
}

async function findPage({ params }: Props) {
  const { sourcePage } = await params;
  return sourcePages.find(({ path }) => path === "/" + sourcePage.join("/")) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return sourceMetadata(await findPage(props));
}

export default async function MigratedPage(props: Props) {
  return <SourcePageView page={await findPage(props)} />;
}
