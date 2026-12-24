---
name: "Bunny Queens"
storeTitle: "Bunny Queens: Sudoku Puzzle"
packageName: "com.duostrick.buddypuzzle"
group: games
updated: "2026-12-25"
---

Effective date: 20 November 2026

Last updated: 25 December 2026

## Introduction
- This policy explains what information the Bunny Puzzle mobile game collects, how it is used and shared, how long it is kept, and how users can control or delete it.
- It applies to the Bunny Puzzle app on Google Play.

## Information We Collect

### About the game
- Bunny Puzzle is a logic puzzle game. You do not need an account, sign-in, email address, phone number, or real name to play. Optional online features (event leaderboards, the Daily Challenge board, Invite a Buddy and sending feedback) are described below.
- The app shows a banner ad, full-screen ads between levels and optional rewarded video ads using Google AdMob, as described in the Advertising (Google AdMob) subsection. It offers one optional in-app purchase, Remove ads, sold and processed by Google Play. We never see your payment details: the game only stores on your device whether Remove ads was bought, and asks Google Play to confirm the purchase when the app starts.
- The app does not access GPS location, contacts, camera, microphone, photos, files, or other apps on your device. When you share an invite, Android's share screen opens and you choose the app and the person; the app does not see who you send it to.
- The app uses the Android Internet permission for its online features. It uses the Notifications permission only if you allow notifications.

### Advertising (Google AdMob)
- The app uses the Google Mobile Ads SDK (Google AdMob) to show ads. Rewarded video ads are always optional: you tap a button to watch one and receive an extra life, a free helper (Hint, Bunny or Sweep), or bonus coins.
- The game also shows a banner ad in its own strip below the game board, on the gameplay screen only. After some level wins (from level 6, at most once every three wins and a few minutes apart) the game may show a full-screen ad between levels; some of these breaks are instead an optional offer to watch a video for a free Hint. There are no ads when the app starts, during a puzzle, after a lost puzzle, or on the home screen and menus. Buying Remove ads turns off the banner and the full-screen ads; optional rewarded videos stay available. The maximum ad content rating is “T” (Teen).
- Google, as the ad provider, may collect your device’s Advertising ID; IP address and an approximate location derived from it; device and app information, including device model, operating system version, app version, and language; ad interactions, such as ads shown, taps, and video completion; and diagnostic information about ad performance.
- Google uses this data to show ads, measure them, limit how often the same ad is shown, and detect fraud, and, where the law and your choices allow, to show personalized ads. The app includes the Android `AD_ID` permission because the ads SDK needs it. We do not receive the Advertising ID or any of this ad data on our server. For rewarded ads, the app only learns whether the video was completed, so it can give the reward on your device. [Google’s explanation of how Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites).
- The app uses Google’s User Messaging Platform (UMP). Where required by law (in the European Economic Area, UK, and Switzerland), the app shows Google’s consent message before personalized ads, and you can choose to allow or decline personalized ads. When this applies, a “Privacy choices” button appears in the game’s Settings so you can change your choice at any time.
- On any Android phone, you can reset or delete your Advertising ID, or opt out of personalized ads, in your phone’s Settings → Google → Ads (or Settings → Privacy → Ads). Non-personalized ads may still use limited data, such as approximate location and device information, to show and measure ads and protect against fraud.

### Information stored on your device
- Game progress and settings are saved locally on your device. These include levels completed, stars, coins, helpers, streaks, your invite code, sound and music settings, the reminder setting, and the "Share anonymous usage stats" setting.
- There is no cloud save. This information is not sent to us. Uninstalling the app or clearing its data deletes it.

### Analytics
- The app uses Google Firebase Analytics to understand how the game is played and improve it, such as learning which levels are completed, where players get stuck, and whether the app crashes or has errors.
- Firebase Analytics may collect in-game events, such as level starts and finishes; a Firebase-generated app instance identifier; device and app information, including device model, operating system version, app version, and language; and an approximate country-level region derived by Firebase from the IP address.
- Analytics is used only to understand and improve the game, not for advertising. The app tells Firebase Analytics that ad storage, ad user data, and ad personalization are denied, so analytics data is not used for ads. Analytics is not linked to your name or email address. The app does not collect your name or email address.
- You can switch analytics off at any time in the game under Settings → “Share anonymous usage stats.” When it is off, analytics data is not collected.
- Crash reports: from version 2.1.2, if the game crashes, Google Firebase Crashlytics sends us a report the next time the game starts. It contains technical details of the crash, your device model, Android version, app version and a random installation ID. It contains no name, email address or other personal details, and we use it only to find and fix problems. Crash reports are off whenever “Share anonymous usage stats” is off, or if you declined analytics in the consent message.

### Remote settings
- The app downloads game settings from Google Firebase Remote Config, including numbers such as difficulty tuning, the minimum supported app version, and ad timing settings (for example, the level from which the banner shows and how many rewarded ads are allowed per day).
- Remote Config uses the Firebase app instance identifier. No personal information is collected for this feature.

### Anonymous player ID and leaderboards
- On first launch, the app creates a random anonymous player ID using Google Firebase Authentication. It is not linked to an email address, phone number, Google account, or real name. It is used only for the online leaderboards described below.
- When you take part in an event leaderboard or Daily Challenge board, the app sends the following information to our server. The server runs on Cloudflare Workers with a Cloudflare D1 database, provided by Cloudflare, Inc. as our service provider. Cloudflare may process this data in its data centres in different countries. The server checks your anonymous Firebase sign-in before it accepts any request.
  - Your anonymous player ID.
  - The display name you choose. A rude-word filter checks the name before it is shown.
  - Your chosen in-game avatar and frame.
  - Points, scores, and Daily Challenge solve times.
  - Preset reactions you send to other players. There is no free-text chat.
  - Reports of other players’ names and players you have blocked.
  - The time of your last activity, used to show “online now.”
- Other players in the same leaderboard group can see your display name, avatar, frame, points, and rank.
- Do not use your real name or other personal information as your display name.
- Event leaderboard groups and their members are deleted automatically 7 days after the group ends. Reactions are deleted after 7 days. Daily Challenge boards are deleted after the following 15-day round ends.

### Invite a Buddy
- From level 11 you can invite friends with your personal invite code or link. When a friend who joined with your code finishes level 10, you both get an in-game gift.
- For this, our server stores: your anonymous player ID, your invite code, your display name, which players joined with your code, their display names, whether they have reached level 10, and when this happened. A limit on gifts per month and checks on new players are used to prevent abuse.
- Your friends can see the display name of the player who invited them, and you can see the display names of friends who joined with your code.
- If you install the game from an invite link on Google Play, the app reads the invite code from the link using the Google Play Install Referrer API, so you are connected to your friend. You can also type a code yourself.
- Invites that are not completed within 30 days are deleted automatically. Your invite code and completed invites are kept until you ask us to delete them.

### Feedback
- You can send us feedback from the game's Settings. The app sends the topic you pick, the message you write, your current level, the app version, the game language, your anonymous player ID, and the time.
- Only the Bunny Puzzle team reads feedback. Please do not include personal information in your message. We do not reply in the app.
- Feedback is deleted automatically after 120 days.

### Reminder notifications
- If you allow notifications, the app schedules a local daily reminder on your device, at most once per day and only on days you have not played yet.
- These reminders are not sent from a server, and no data is collected for them. You can turn them off in the game’s Settings or in your phone’s settings.

## How We Use Information

We use information only to:
- Run the game and its leaderboards.
- Keep leaderboards fair, including by applying limits on points to prevent cheating.
- Moderate display names and handle reports and blocks.
- Fix bugs and improve the game.
- Set game settings.
- Show ads that keep the game free through Google AdMob.
- Run Invite a Buddy, give its gifts, and prevent abuse of it.
- Read your feedback to fix problems and improve the game.

We do not sell personal data or use our own data for advertising or profiling. Google AdMob may use the data described above to show and personalize ads as explained in the Advertising section.

## Third-Party Services
- **Google Firebase:** The app uses Firebase Analytics, Crashlytics (crash reports), Remote Config, and Authentication (anonymous sign-in) to provide the features described in this policy. Google Firebase privacy information.
- **Cloudflare:** Our server for leaderboards, the Daily Challenge board, Invite a Buddy and feedback runs on Cloudflare Workers and Cloudflare D1. Cloudflare's privacy policy: https://www.cloudflare.com/privacypolicy/
- **Google Play Install Referrer API:** tells the app which invite link it was installed from, as described under Invite a Buddy.
- **Google Play services:** The app uses the Google Play In-App Review API to show Google’s rating card and the Google Play In-App Updates API to tell you when a new version is available. Google Play handles these services under [Google’s Privacy Policy](https://policies.google.com/privacy). We do not receive your review or Google account details. The optional Remove ads purchase is processed by Google Play Billing; Google handles the payment, and we only learn whether the purchase is owned.
- **Google AdMob (Google Mobile Ads SDK and User Messaging Platform):** Google provides the ads and consent features described in the Advertising section. [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites).

## Sharing of Information
- Information is shared with Google (Firebase, Google Play, and Google AdMob) and Cloudflare as service providers for the features described in this policy.
- Leaderboard information is visible to other players as described above. Other players in the same leaderboard group can see your display name, avatar, frame, points, and rank. With Invite a Buddy, you and your invited friends can see each other's display names.
- We may disclose information if required by law.
- We do not sell or rent data to anyone.

## Data Security
- Data sent between the app and our servers is encrypted in transit using HTTPS.
- The game does not access the database directly. Only our server can, after checking your anonymous sign-in.
- No method of transferring or storing information is 100% secure.

## Data Retention
- **Device data:** Kept on your device until you uninstall the app or clear its data.
- **Event leaderboard groups and members:** Deleted automatically 7 days after the group ends.
- **Reactions:** Deleted after 7 days.
- **Daily Challenge boards:** Deleted after the following 15-day round ends.
- Feedback: Deleted automatically after 120 days.
- Invites not completed within 30 days: Deleted automatically.
- Invite code and completed invites: Kept until you ask us to delete them.
- **Analytics data:** Kept according to Google Firebase Analytics retention settings.
- Crash reports: Kept by Firebase Crashlytics for 90 days, then deleted.
- **Advertising data:** Kept by Google according to Google’s policies; we do not store it.
- You can request earlier deletion of leaderboard data as described below.

## How to Delete Your Data
- To request deletion of your online data, including your anonymous ID, display name, scores, reactions, reports, blocks, invite code, invites and feedback, email privacy@duostrick.com with the subject "Bunny Puzzle – Delete my data" and the display name you used in the game. We delete the requested data from our server.
- You can stop analytics at any time in the game under Settings → “Share anonymous usage stats.”
- Ad data is controlled by Google. You can reset or delete your Advertising ID in your phone’s settings and change your consent using “Privacy choices” in the game’s Settings when that option is shown.
- Uninstalling the app or clearing its data in Android settings deletes information stored on your device.
- You can also email to ask what data we hold about you or to request a correction.

## Your Privacy Rights
- If you are in the EU or UK, California, or India, you can email privacy@duostrick.com to exercise applicable rights to access, correct, or delete your information under the GDPR, CCPA/CPRA, or DPDP Act.
- California and other US-state residents can opt out of personalized ads using their phone’s ad settings (opt out of ads personalization or delete the Advertising ID).

## Children's Privacy
- Bunny Puzzle is meant for users aged 13 and over and is not directed at children under 13. Ads are limited to content rated Teen (T).
- We do not knowingly collect personal information from children under 13. If a parent believes their child has provided information, such as a leaderboard display name, they can email privacy@duostrick.com, and we will delete it.

## Changes to This Policy
- We may update this policy. Changes will be posted on this page with a new “Last updated” date.
- Significant changes may also be mentioned in the app or its Google Play listing.

## Contact Us
- For questions about this privacy policy or your data, email privacy@duostrick.com.
