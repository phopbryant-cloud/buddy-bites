Buddy Bites
===========
A meal-planning game. Plain files, no build step. Hosted free on GitHub Pages
and installable on an iPad or phone home screen.

index.html             The whole app in one file.
manifest.webmanifest   Name, colors and icons for the home-screen app.
sw.js                  Saves the app on the device so it opens offline.
icons/                 Home-screen icons (PNG).

Shipping an update
------------------
1. Make the change.
2. In sw.js, bump the number in CACHE (buddy-bites-v1 -> buddy-bites-v2 ...).
   Without this the home-screen app keeps showing the old copy.
3. Commit and push to the main branch. It is live in about a minute.
   Close and reopen the home-screen app twice to see it.

Do not change the address
-------------------------
Everything she saves lives in the browser on the device, not in this repo.
It is tied to the site address. Renaming the repo, changing the branch or
folder, or adding a custom domain makes the home-screen app start empty.
Before any change like that: Grown-ups tab -> Settings -> Save a backup file,
then Restore from a backup at the new address.

All paths are relative (./icons/..., ./sw.js) because the site lives in a
folder: https://phopbryant-cloud.github.io/<repo-name>/
