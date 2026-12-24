import { pageMeta } from "../../lib/meta";
import Link from "next/link";
import AppCard from "../../components/AppCard";
import PageHead from "../../components/site/PageHead";
import { JsonLd } from "../../components/ui";
import { appListSchema, softwareApplicationSchema, SITE } from "../../lib/appSchema";
import { TOOL_APPS } from "../../lib/catalog";

export const metadata = pageMeta({
  title: "Android apps that work offline",
  description: "Mediqora and AV Player for your videos and music, Docqora for PDFs, ReceiptVault for receipts and warranties. Free Android apps that work offline.",
  path: "/apps",
});

export default function AppsIndexPage() {
  return (
    <>
      <JsonLd data={[...TOOL_APPS.map(softwareApplicationSchema), appListSchema(TOOL_APPS, `${SITE}/apps/#apps`), { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Apps", item: `${SITE}/apps` }] }]} />
      <PageHead title="Android apps" lead={<>Between games we also make small tools for your phone. They work offline and are free to download. Looking for the games? <Link href="/games" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>They&apos;re over here.</Link></>} />
      <div className="wrap grid md:grid-cols-2 gap-5" style={{ paddingBottom: "6rem" }}>{TOOL_APPS.map((a) => <AppCard key={a.id} app={a} />)}</div>
    </>
  );
}
