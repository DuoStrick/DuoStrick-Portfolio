import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "../../../../components/site/PolicyPage";
import { getPolicies, getPolicy } from "../../../../lib/privacy";
import { SITE_URL } from "../../../../lib/studio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPolicies().filter((p) => p.group === "games").map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPolicy((await params).slug, "games");
  return p ? { title: `${p.name} privacy policy`, description: `What ${p.storeTitle} by DuoStrick stores, sends and shares, and the choices you have.`, alternates: { canonical: `${SITE_URL}/games/${p.id}/privacy` }, robots: { index: false, follow: true } } : {};
}

export default async function Page({ params }: Props) {
  const p = getPolicy((await params).slug, "games"); if (!p) notFound();
  return <PolicyPage policy={p} title="Privacy policy" content={p.content} />;
}
