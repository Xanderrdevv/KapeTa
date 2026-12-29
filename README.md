# KapeTa

A mobile-friendly map of cafes in Cagayan de Oro. Frontend only: no database, no login.

Built with React (Vite), Leaflet and OpenStreetMap. Everything used is free and needs no API key.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

To try it on your phone, connect the phone to the same Wi-Fi, run `npm run dev -- --host`, and open the "Network" link.

## Where things are

| File | What it does |
|---|---|
| `src/data/cafes.js` | The list of cafes. Add or edit cafes here |
| `src/data/moreCafes.js` | More cafes, with approximate pins or no pin yet |
| `src/data/sampleReviews.js` | Sample ratings (not real reviews) |
| `src/components/CafeMap.jsx` | The map and coffee pins |
| `src/components/CafeCard.jsx` | The card that opens when you tap a pin |
| `src/components/CafeList.jsx` | The searchable list of all cafes |
| `src/components/CafePhoto.jsx` | The cafe photo, or a drawing if there is none |
| `src/components/Reviews.jsx` | The review section |
| `src/index.css` | All styles and colors |

## Add a photo

1. Put the picture in `public/photos`, for example `public/photos/fukuro.jpg`.
2. In `cafes.js`, add `photo: '/photos/fukuro.jpg'` to that cafe.

Use photos you took yourself, or ask the cafe for permission.

## Cafe data

- `cafes.js`: cafes with a pin on the map.
- `moreCafes.js`: cafes that were not on OpenStreetMap. Some have an approximate pin, the rest only show in the list. The file explains how to fix or add a pin.

KapeTa lists cafe spots even if they closed. Set `status` to `'closed'`, `'temporary'` or `'unconfirmed'` to show a notice. Closed cafes get a grey pin.

Get coordinates from OpenStreetMap, not Google Maps. Google's terms don't allow copying its coordinates into another map.

## Credits

Map and cafe data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the ODbL. Keep the credit on the map visible.

Exact pins for many cafes and their Facebook pages come from the [Overture Maps Foundation](https://overturemaps.org) December 2026 places data ([CDLA Permissive 2.0](https://cdla.dev/permissive-2-0/) and Apache 2.0).

OpenStreetMap's free map images are meant for light use. A class project is fine. If the app gets many users, switch to another map image provider in `CafeMap.jsx`.
