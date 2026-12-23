# Wriggle Grove

An original 3D snake game for tablets, phones and computers. No adverts, purchases, accounts or online players.

**Play:** https://andyxwarren.github.io/wriggle-grove/

Steer a garden snake around an orchard island, eat fruit and smaller snakes, then tip over Grumblebug the beetle. Coins unlock new snakes. Progress is saved only on the device you play on.

## Add it to an iPad

Open the link in Safari, tap Share, then Add to Home Screen. After the first visit it also works offline.

## How it is made

- `index.html`: the whole game, written with [Three.js](https://threejs.org) (MIT licence, in `lib/`)
- `props.json`: scenery from Kenney's Nature Kit and Food Kit, recoloured (CC0, see `KENNEY-LICENCE.txt`)
- `sw.js`: keeps a copy on the device for offline play. Change the version in `NAME` whenever a file changes.
- `fonts/`: Lilita One and Nunito (SIL Open Font License)
