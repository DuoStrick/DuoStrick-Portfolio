import type { Metadata } from "next";
import { NEWSLETTER_ON } from "../../components/site/Newsletter";
import { JsonLd, TextLink } from "../../components/ui";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | DuoStrick" },
  description:
    "How DuoStrick handles your data — what AV Player's ads and analytics collect, why Mediqora collects nothing, advertising, and children's privacy.",
  alternates: { canonical: "https://duostrick.vercel.app/privacy-policy" },
  /* Legal pages should not appear in search results */
  robots: { index: false, follow: true },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://duostrick.vercel.app/privacy-policy/#breadcrumb",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://duostrick.vercel.app" },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://duostrick.vercel.app/privacy-policy" },
  ],
};

export default function PrivacyPolicy() {
  const updated = "December 8, 2026";

  return (
    <div className="wrap" style={{ maxWidth: 880, paddingBlock: "8.5rem 6rem" }}>
      <JsonLd data={breadcrumbSchema} />
      <h1 className="display-1">Privacy policy</h1>
      <p className="small mt-4 mb-12" style={{ color: "var(--muted)" }}>Last updated: {updated}</p>

      <div className="prose" style={{ maxWidth: "none" }}>
        <p>
          DuoStrick (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy. This Privacy
          Policy explains how we collect, use, and protect your information when you use our mobile games,
          applications, and website.
        </p>

        <p>
          Our apps do not all handle data the same way. Sections 1&ndash;3 describe our website and those
          apps that include advertising or analytics. Some apps, such as Mediqora, collect nothing at all;
          others, such as AV Player, include advertising and analytics SDKs that do collect data. Where an
          app has its own terms below, those terms describe that app and take precedence over the general
          sections.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We may collect non-personal information through analytics and advertising partners (such as Google AdSense /
          AdMob) to improve our services. This data does not personally identify you. We do not collect names, email
          addresses, or account credentials within the apps themselves.
        </p>

        {NEWSLETTER_ON && (
          <p>
            If you sign up for our emails about new games, your address is stored by Buttondown, the service that sends
            them. We use it only for those emails, and every email has a link to leave.
          </p>
        )}

        <h2>2. Advertising &amp; Analytics</h2>
        <p>
          Our website uses Google AdSense (publisher ID: pub-9375048870304177). These services may use cookies or
          similar technologies to serve advertisements based on your past visits to our website or other websites.
          You can opt out of personalised advertising via{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google&rsquo;s Ads Settings
          </a>.
        </p>

        <h2>3. Third-Party Services</h2>
        <p>
          Our apps are distributed via Google Play. By using the apps, you also agree to{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&rsquo;s Privacy Policy
          </a>. We do not share your personal data with any other third parties.
        </p>

        <h2>4. App-Specific Terms &mdash; Mediqora: Video &amp; Music Player</h2>
        <p>
          <strong>Mediqora collects no data and transmits no data.</strong> The app does not request the
          Android internet permission, so it is technically unable to send anything anywhere. Nothing you
          watch, search for, or listen to can leave your device. Sections 1 and 2 above &mdash; analytics
          and advertising &mdash; do not apply to Mediqora in any form.
        </p>

        <h3>What Mediqora does</h3>
        <p>
          Mediqora finds the video and audio files already on your device, organises them into a library
          (including detecting TV series, seasons and episodes from filenames), remembers where you stopped
          in each file, and plays them. All of this happens on your device.
        </p>

        <h3>What Mediqora does not do</h3>
        <ul>
          <li>It does not send any data anywhere, and has no internet permission with which to do so.</li>
          <li>It does not collect or share personal information.</li>
          <li>It does not use advertising, analytics, crash reporting, or tracking of any kind.</li>
          <li>It does not use advertising identifiers or any other identifiers.</li>
          <li>It does not ask you to create an account or sign in.</li>
          <li>It does not request your microphone, camera, location, contacts, calendar, or phone.</li>
        </ul>

        <h3>Permissions and why we ask for them</h3>
        <ul>
          <li>
            <strong>Videos and audio (media access)</strong> &mdash; to find and index the media files on your
            device so they can appear in your library. On Android 12 and earlier this is granted through the
            older storage permission, used for the same purpose only.
          </li>
          <li>
            <strong>Notifications</strong> &mdash; to show playback controls in the notification shade while
            media plays in the background.
          </li>
          <li>
            <strong>Media playback service</strong> &mdash; to keep audio playing when Mediqora is not on screen.
          </li>
          <li>
            <strong>Keep device awake</strong> &mdash; to prevent the device from sleeping during playback.
          </li>
        </ul>
        <p>
          You can revoke these permissions at any time in Android Settings. Without media access the app
          cannot build a library, but it will not fail or ask you repeatedly.
        </p>

        <h3>Information stored on your device</h3>
        <p>
          To work as a library, Mediqora keeps the following in its private app storage, which other apps on
          your device cannot read:
        </p>
        <ul>
          <li>
            An index of your media files: file names, folder locations, durations, file sizes, formats, and
            tags embedded in the files themselves, such as title, artist and album.
          </li>
          <li>The series, season and episode groupings it detected, and any corrections you make.</li>
          <li>
            Playback progress and history &mdash; where each file was stopped, how many times it was played,
            and when.
          </li>
          <li>Your favourites, the collections you create, and your play queue.</li>
          <li>Search terms you have typed inside the app.</li>
          <li>The folders you chose to give the app access to through Android&rsquo;s folder picker.</li>
          <li>Your settings, such as theme, autoplay and video fit.</li>
          <li>Whether you have completed onboarding and whether the app has already asked you for a rating.</li>
        </ul>
        <p>
          None of this is transmitted, backed up to the cloud, or transferred to another device. Mediqora has
          Android app backup switched off.
        </p>

        <h3>How to delete this information</h3>
        <ul>
          <li>Uninstalling Mediqora permanently deletes everything listed above.</li>
          <li>Inside the app you can remove favourites, collections, queue items and recent searches at any time.</li>
          <li>
            Mediqora can also delete a media file from your device if you ask it to. On current Android
            versions this shows the system&rsquo;s own confirmation dialog first.
          </li>
        </ul>

        <h3>Features that use other software on your device</h3>
        <p>
          Two features hand off to software that is not part of Mediqora. We do not control these services and
          cannot see what happens inside them.
        </p>
        <ul>
          <li>
            <strong>Voice search.</strong> Tapping the microphone icon in Search opens your device&rsquo;s own
            speech-recognition service, which on many devices is provided by Google. Mediqora does not record
            audio and has no microphone permission; it only receives the text the service recognises. That
            service&rsquo;s privacy policy governs the recording and recognition step.
          </li>
          <li>
            <strong>Rate this app.</strong> Occasionally, after you finish watching something, Mediqora may ask
            once whether you would like to rate it. This uses Google Play&rsquo;s In-App Review feature,
            provided by the Google Play Store app on your device. Mediqora cannot see whether you rated, or
            what you wrote. Google&rsquo;s privacy policy governs that step.
          </li>
        </ul>

        <h3>Children and security</h3>
        <p>
          Mediqora is a general-audience utility and is not directed at children under 13. It collects no
          personal information from anyone, of any age. Because it transmits nothing and stores nothing
          outside your device, the primary safeguard is Android&rsquo;s private app storage, which isolates
          Mediqora&rsquo;s data from other apps. We recommend keeping your device screen lock enabled.
        </p>

        <h2>5. App-Specific Terms &mdash; AV Player: Video &amp; MP3 Player</h2>
        <p>
          <strong>AV Player plays your media on your device, but it does include advertising and analytics
          software that collects some data.</strong> The app shows ads through Google AdMob and uses Google
          Firebase (Analytics, Crashlytics and Performance Monitoring) to understand how the app is used and
          to fix crashes. Those SDKs collect the data described below. AV Player itself never sends the names,
          paths or contents of your media files anywhere.
        </p>

        <h3>What AV Player does</h3>
        <p>
          AV Player finds the video and audio files already on your device, organises them into a library by
          folder, remembers where you stopped in each file, and plays them. Building the library and playing
          your files happens on your device.
        </p>

        <h3>What AV Player does not do</h3>
        <ul>
          <li>It does not upload, share or send your media files, or their names, folder paths or contents.</li>
          <li>It does not ask you to create an account or sign in, and does not collect your name or email address.</li>
          <li>It does not request your microphone, camera, location, contacts, calendar, or phone.</li>
          <li>
            It never shows ads over a video or song while it plays. Ads from Google AdMob appear as a banner
            and occasional sponsored cards on the library screens and, for some users, a full-screen ad between
            videos (when leaving the player or moving to the next video).
          </li>
        </ul>

        <h3>Permissions and why we ask for them</h3>
        <ul>
          <li>
            <strong>Videos and audio (media access)</strong> &mdash; to find the media files on your device so
            they can appear in your library. On Android 12 and earlier this is granted through the older storage
            permission, used for the same purpose only.
          </li>
          <li>
            <strong>Notifications</strong> &mdash; to show playback controls in the notification shade and on the
            lock screen while media plays in the background.
          </li>
          <li>
            <strong>Media playback service</strong> &mdash; a foreground service that keeps audio playing when
            AV Player is not on screen.
          </li>
          <li>
            <strong>Keep device awake</strong> &mdash; to prevent the device from sleeping during playback.
          </li>
          <li>
            <strong>Internet and network state</strong> &mdash; used by the advertising and analytics SDKs to load
            ads and send the data described below. Your media plays without a connection.
          </li>
          <li>
            <strong>Advertising ID</strong> &mdash; used by Google AdMob for advertising, measurement and fraud
            prevention. You can reset or delete it in your device&rsquo;s Android settings.
          </li>
        </ul>
        <p>
          You can revoke the media and notification permissions at any time in Android Settings. Without media
          access the app cannot build a library.
        </p>

        <h3>Information stored on your device</h3>
        <p>AV Player keeps the following in its private app storage, which other apps on your device cannot read:</p>
        <ul>
          <li>Your library view of the media on your device, built from Android&rsquo;s media index.</li>
          <li>Playback positions and your watching and listening history (used for Continue Watching and Continue Listening).</li>
          <li>Your favourites, playlists and play queue.</li>
          <li>Your settings, such as theme, equalizer and volume booster.</li>
        </ul>
        <p>
          We do not receive this information. If you have Android&rsquo;s own device backup switched on, Android
          may include AV Player&rsquo;s app data in your backup to your Google account, under your control.
        </p>

        <h3>What the third-party SDKs collect</h3>
        <ul>
          <li>
            <strong>Google AdMob (Google Mobile Ads SDK).</strong> According to Google&rsquo;s disclosure, the Ads
            SDK collects and shares your IP address (which can indicate approximate location), app interactions
            such as ad views and taps, diagnostics including crash logs, and device identifiers such as the
            advertising ID and app set ID. It uses this data for advertising, analytics and fraud prevention.
            The data is encrypted in transit using TLS.
          </li>
          <li>
            <strong>Firebase Analytics.</strong> Collects app interactions such as screen views and feature use,
            an app-instance ID, and device metadata such as device model, Android version and app version.
          </li>
          <li>
            <strong>Firebase Crashlytics.</strong> When the app crashes, sends a crash report containing the stack
            trace and device metadata, so we can find and fix the problem.
          </li>
          <li>
            <strong>Firebase Performance Monitoring.</strong> Collects performance traces such as app start time and
            screen rendering, together with device metadata.
          </li>
        </ul>
        <p>
          These SDKs are provided by Google, and Google&rsquo;s policies govern how it processes the data they
          collect: see{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&rsquo;s Privacy Policy
          </a>,{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            how Google uses information from apps that use its services
          </a>{" "}
          and the{" "}
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
            Firebase privacy information
          </a>. Where AV Player&rsquo;s terms here differ from Sections 1 and 3, these terms apply to AV Player.
        </p>

        <h3>Your advertising consent choices</h3>
        <p>
          Where the law requires it, including in the European Economic Area and the United Kingdom, AV Player
          shows a consent form from Google&rsquo;s User Messaging Platform before personalised ads are shown. You
          can change your choice at any time in AV Player under Settings &rarr; Privacy options (shown where consent is required). You can also
          reset or delete your advertising ID, or opt out of personalised ads, in your device&rsquo;s Android
          settings.
        </p>

        <h3>How to delete this information</h3>
        <ul>
          <li>Uninstalling AV Player permanently deletes everything it stores on your device.</li>
          <li>
            Inside the app you can remove favourites and playlists at any time. Files you move to the
            Bin are kept for 30 days so you can restore them, then removed.
          </li>
          <li>
            Data already collected by the Google SDKs is retained and deleted under Google&rsquo;s policies. You
            can also email us at <a href="mailto:support@tradeslook.com">support@tradeslook.com</a> with any
            privacy request.
          </li>
        </ul>

        <h3>Children</h3>
        <p>
          AV Player is a general-audience app and is not directed at children under 13.
        </p>

        <h2>6. Children&rsquo;s Privacy</h2>
        <p>
          Our services do not knowingly collect personal information from children under 13. If you are a parent or
          guardian and believe your child has provided us with personal information, please contact us at{" "}
          <a href="mailto:support@tradeslook.com">support@tradeslook.com</a> so we can delete it.
        </p>

        <h2>7. Data Retention</h2>
        <p>
          We do not store personal user data on our own servers. Any usage data collected by third-party analytics
          services is subject to their own retention policies.
        </p>

        <h2>8. Your Rights</h2>
        <p>
          Depending on your jurisdiction, you may have the right to access, correct, or delete personal data we hold
          about you. To make such a request, please email{" "}
          <a href="mailto:support@tradeslook.com">support@tradeslook.com</a>.
        </p>

        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will post the updated policy on this page with a
          revised &ldquo;last updated&rdquo; date.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          If you have any questions or concerns about this policy, please contact us at{" "}
          <a href="mailto:support@tradeslook.com">support@tradeslook.com</a>.
        </p>
      </div>

      <div className="hairline mt-12 pt-6">
        <TextLink href="/" brand>Back to DuoStrick</TextLink>
      </div>
    </div>
  );
}
