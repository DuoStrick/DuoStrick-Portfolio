import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "../../../../components/site/PolicyPage";
import { extraText, getPolicy } from "../../../../lib/privacy";
import { SITE_URL } from "../../../../lib/studio";

/* Google Play asks for this page for every app with an account. Only ReceiptVault has one. */
export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: "receiptvault" }];
export const metadata: Metadata = { title: "Delete your ReceiptVault account", description: "How to ask us to delete your ReceiptVault account and its data, and what is removed.", alternates: { canonical: `${SITE_URL}/apps/receiptvault/delete-account` }, robots: { index: false, follow: true } };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, p = getPolicy(slug, "apps"); if (!p) notFound();
  return <PolicyPage policy={p} title="Delete your account" content={extraText(`${slug}-delete-account`)} />;
}
