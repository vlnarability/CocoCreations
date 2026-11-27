# Coco's Creations

A static portfolio and directory for games. The site is designed to be hosted on GitHub Pages while individual games can remain hosted on Vercel. I’ll add Steam links whenever a game gets a Steam release.

## Current collections

- Games are listed in `js/games.js`.
- Writing projects are listed in `js/books.js` and link to their Google Docs.
- Projects without a public play URL are shown as in development; they do not get a dead link.

## Notes

- The website is independent of Vercel. It links to your deployed games; it does not host or bundle them.
- This is a static site: no build step, package manager, server, database, or API key is required.
- The `featured` field is reserved for future layout enhancements; it is not currently used by the page.
- The site loads Google Fonts when internet access is available and falls back to system sans-serif fonts otherwise.

## Add a game

1. Create a folder under `assets/games/`, for example `assets/games/my-game/`.
2. Add a cover image and (optionally) a small icon to that folder.
3. Open `js/games.js` and add an object to the `window.GAMES` array:

```js
{
  title: "My Game",
  description: "A short description of the game.",
  icon: "assets/games/my-game/icon.png",
  image: "assets/games/my-game/cover.png",
  categories: ["Puzzle", "Strategy"],
  status: "Playable",
  playUrl: "https://my-game.vercel.app",
  steamUrl: "",
  featured: false
}
```

When the game is on Steam, fill in `steamUrl` with its Steam store URL. Leave it empty until then. If you do not have an icon or image yet, use `symbol` for a simple text/emoji mark or omit the property.

## Add a writing project

Add an object to `js/books.js` with `title`, `description`, `symbol`, `status`, and `url`. The `url` should be the shareable Google Docs link. Make sure the document's Google Drive sharing permissions allow the intended visitors to open it. The website does not make a private document public automatically.
