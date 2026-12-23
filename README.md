# Lumo Leap

`docs/` is the whole game. It runs from any web host and works offline once opened.

## Put it on GitHub Pages
1. On github.com, create a new **public** repository called `lumo-leap`.
2. Choose **uploading an existing file**. Drag in everything inside this folder, including the `docs` folder, then press **Commit changes**.
3. Open **Settings > Pages**. Source: **Deploy from a branch**. Branch: `main`, folder: `/docs`. Press **Save**.
4. After a minute or two the game is at `https://YOUR-USERNAME.github.io/lumo-leap/`.

## Install it on an iPhone
Open that address in Safari, tap **Share**, then **Add to Home Screen**. Open it once from the icon while online; after that it also works offline.

## Turn it into an App Store app (later)
Needs a Mac with Xcode, Node.js 24 or newer, and a paid Apple Developer membership to publish.

    npm install
    npm run ios:add
    npm run ios:sync
    npm run ios:open

In Xcode, choose your team under **Signing & Capabilities**, set the app icon from `docs/icons/icon-1024.png`, plug in your iPhone and press Run. Before publishing, change `appId` in `capacitor.config.json` to a name you own (do this before `ios:add`).

## Updating
Replace the files in `docs/`. Always include the new `sw.js`, because it tells phones that a new version exists.

Built with three.js (MIT). Fonts: Lilita One and Nunito (SIL Open Font License). Licences are beside the files.
