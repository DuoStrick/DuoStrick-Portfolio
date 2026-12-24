import { pageMeta } from "../../lib/meta";
import Image from "next/image";
import Link from "next/link";
import PageHead from "../../components/site/PageHead";
import { FaqList, JsonLd } from "../../components/ui";
import { appHref, getAllApps } from "../../data/apps";
import { SUPPORT_EMAIL } from "../../lib/studio";

export const metadata = pageMeta({
  title: "Support: help for our games and apps",
  description: "Answers for Bunny Queens, Arrowello, Bambloo, ZigSnack, 2048 Offline, our browser games, AV Player, Mediqora, Docqora and ReceiptVault, and how to reach us.",
  path: "/support",
});

const faqItems = [
  {
    q: "A browser game doesn't start or has no sound. What can I do?",
    a: "Reload the page first. Browsers keep sound off until you tap or click once, so press anything in the game and check its sound button. If it still doesn't work, tell us your device and browser and we'll look into it.",
  },
  {
    q: "Is my progress in a browser game saved?",
    a: "Yes, in the browser you play in. It stays on that device, so clearing the browser's data or using a private window removes it.",
  },
  {
    q: "How do gesture controls work in AV Player?",
    a: "Swipe up or down on the left half of the screen to adjust brightness. Swipe up or down on the right half to adjust volume. Double-tap the left or right side to skip 10 seconds back or forward. Pinch to zoom. To seek further, drag the progress bar. These gestures work in both portrait and landscape modes.",
  },
  {
    q: "Why won't AV Player play my video file?",
    a: "AV Player supports MP4, MKV, WEBM, AVI, MOV, 3GP, M4V, TS, and FLV video formats, and MP3, FLAC, WAV, AAC, OGG, OPUS, and M4A audio formats. WMV is not supported. If your file doesn't play, try converting it to MP4 or MKV. Make sure the app has permission to access your storage in your Android settings.",
  },
  {
    q: "How do I reach a high tile in 2048 Offline?",
    a: "Use the snake pattern strategy: keep your highest tile in one corner and build descending values in rows that snake back and forth. Swipe mostly left and down (or right and up — pick a corner and commit). Merge small tiles before they pile up, and never move your highest tile out of its corner.",
  },
  {
    q: "Does 2048 Offline require an internet connection?",
    a: "No. 2048 Offline works completely without an internet connection. You can play offline anywhere. The global leaderboard syncs when you next connect to Wi-Fi or mobile data.",
  },
  {
    q: "How do I enable Picture-in-Picture (PiP) in AV Player?",
    a: "While a video is playing, press your device's Home button, or tap the PiP button in the player's bottom bar. The video will shrink to a floating window you can position anywhere on your screen. Android 8.0 (Oreo) or higher is required for PiP.",
  },
  {
    q: "Why isn't Mediqora grouping my episodes into a series?",
    a: "Mediqora builds series from the information in your filenames, so it needs that information to be present. Keep the season/episode pattern in the name (for example Show.Name.S03E04.1080p.mkv) and keep episodes of the same show together in one folder. Renaming a file down to something like 04.mkv removes the only signal the parser has. After adding files, open the app so it can rescan.",
  },
  {
    q: "What is Up Next in Mediqora?",
    a: "Once Mediqora has grouped a series, Up Next shows the next unwatched episode on the home screen so you can resume a show in one tap. Because progress is tracked per episode, finishing one episode automatically moves Up Next to the following one. You can also turn on autoplay so the next episode — or the next file in the folder — starts on its own.",
  },
  {
    q: "Does Mediqora need an internet connection or an account?",
    a: "Neither. Mediqora does not request the internet permission at all, so nothing you watch, search or listen to is able to leave your device. There is no account to create, no ads, no analytics and no tracking. Your library, watch history and favorites stay on your phone.",
  },
  {
    q: "How do I add media from an SD card in Mediqora?",
    a: "Use Add folder and pick the location with Android's own folder picker — it works for an SD card or any other location your device exposes. Mediqora only asks for access to the videos and music on your device; it does not ask for contacts, location, camera or microphone.",
  },
  {
    q: "How do I solve a Bunny Queens level when I'm stuck?",
    a: "Remember the rules: one bunny per row, per column and per colour region, and bunnies never touch, not even diagonally. Start with the smallest region, and if one region's open squares all sit in one row, no other region can use that row. Still stuck? Tap Hint — it explains the next logical step instead of just placing a bunny.",
  },
  {
    q: "Does Docqora upload my PDFs?",
    a: "No. Docqora does not request the internet permission, so it cannot upload anything. Compressing, merging, splitting, protecting and converting all happen on your phone.",
  },
  {
    q: "When does ReceiptVault remind me about a warranty?",
    a: "30, 14, 7 and 1 day before a warranty, AMC or policy expires — even when the app is closed. Tapping a reminder opens that receipt so you can start a claim straight away.",
  },
  {
    q: "I found a bug — how do I report it?",
    a: "Please email support@tradeslook.com with the following details: your device model, Android version, app version (found in Settings → About), and a description of what happened. Screenshots or a screen recording are very helpful. We respond to all reports.",
  },
  {
    q: "Can I get back a file I deleted in AV Player?",
    a: "Yes, if you moved it to the Bin. Open Settings → Bin: deleted files stay there for 30 days and you can restore them at any time in that window. Files you delete permanently cannot be recovered.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://duostrick.vercel.app/support/#faq",
  mainEntity: faqItems.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",    item: "https://duostrick.vercel.app" },
    { "@type": "ListItem", position: 2, name: "Support", item: "https://duostrick.vercel.app/support" },
  ],
};

export default function Support() {
  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbSchema]} />
      <PageHead title="How can we help?" lead={<>Pick your game or app, or look through the answers below. Not there? Write to <a href={`mailto:${SUPPORT_EMAIL}`} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>{SUPPORT_EMAIL}</a>.</>} />
      <section className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{getAllApps().map((app) => (
          <Link key={app.id} href={`${appHref(app)}#faq`} className="card flex items-center gap-4 p-4"><Image src={app.iconUrl} alt="" width={48} height={48} className="rounded-[13px]" /><span style={{ fontWeight: 700, lineHeight: 1.25 }}>{app.shortName}</span></Link>
        ))}</div>
        <p className="body" style={{ marginTop: "1.4rem" }}>For a browser game, open <Link href="/games" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>its page</Link>: every one has a short how-to.</p>
      </section>
      <section className="section"><div className="wrap split">
        <div><h2 className="display-2">Quick answers</h2><p className="lead" style={{ marginTop: "0.9rem" }}>Reporting a bug? Tell us the device, the Android or browser version, and what happened just before.</p><a href={`mailto:${SUPPORT_EMAIL}`} className="btn btn-sun" style={{ marginTop: "1.4rem" }}>Write to us</a></div>
        <FaqList items={faqItems} openFirst />
      </div></section>
    </>
  );
}
