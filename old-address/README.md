# What duostrick.vercel.app still serves

The site lives on duostrick.com. Vercel only publishes this folder (see `vercel.json`) and redirects every other address there.
These files must stay readable here, without a redirect:

| File | Why |
|---|---|
| `.well-known/assetlinks.json` | Installed copies of Arrowello up to today check it, so that shared links open the game |
| `app-ads.txt` | AdMob, for any app page that still names the old address |
| `googlef09f87cc6a0a7b63.html` | Proves to Google that the old address is ours, needed for the move |

`/arrowello/…` goes straight to Google Play, as before: installed games share those links.
