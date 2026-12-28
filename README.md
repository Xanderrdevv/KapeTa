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
| `src/data/sampleReviews.js` | Sample ratings (not real reviews) |
| `src/components/CafeMap.jsx` | The map and coffee pins |
| `src/components/CafeCard.jsx` | The card that opens when you tap a pin |
| `src/components/CafePhoto.jsx` | The cafe photo, or a drawing if there is none |
| `src/components/Reviews.jsx` | The review section |
| `src/index.css` | All styles and colors |

## Add a photo

1. Put the picture in `public/photos`, for example `public/photos/fukuro.jpg`.
2. In `cafes.js`, add `photo: '/photos/fukuro.jpg'` to that cafe.

Use photos you took yourself, or ask the cafe for permission.

## Cafes still to add

These were found on other websites but have no coordinates yet. Check that each one is still open.

- Cafe Doppio, Tiano-Macahambus Street
- The Coffee Space, 4C's Bricks Building, Golden Glow Commercial, Pueblo de Oro
- Hatag Cafe and Roastery, Xavier Heights Subdivision
- Bowerbird Coffee, 62 Justo Ramonal Street
- Missy Bon Bon Breadshop, Rosario Limketkai Avenue
- Bean Park Cafe, 147 Fernandez Street
- Hey Brew CDO, Corrales-Fernandez Street
- Candy's Cafe and Restaurant, Claro M. Recto Avenue
- The Bike Coffee, Dandelion Street
- MaiChurros Cafe, 48 Don Apolinar Velez Street
- Mau Cha milk tea+cafe, Corrales-T. Chavez Street
- Caffé La Tea, Hayes Street
- MJN Farm and Cafe, Zone 6
- Brew Avenue Cafe, Zone 4 Sarat, Agusan
- Cafe Perhaps, Graé, Crumbcoat Cafe (address needed)

## Credits

Map and cafe data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the ODbL. Keep the credit on the map visible.

OpenStreetMap's free map images are meant for light use. A class project is fine. If the app gets many users, switch to another map image provider in `CafeMap.jsx`.
