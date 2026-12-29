import { notFound } from "next/navigation";
import { commercialMetadata, CommercialPage } from "../commercial-page";
import { commercialServices } from "../content";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return commercialServices.map(({ slug }) => ({ service: slug }));
}

async function getService({ params }: Props) {
  const { service } = await params;
  return commercialServices.find(({ slug }) => slug === service) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return commercialMetadata(await getService(props));
}

export default async function ServicePage(props: Props) {
  return <CommercialPage service={await getService(props)} />;
}
