// Cafe names, coordinates, streets and hours: © OpenStreetMap contributors (ODbL),
// exported 28 Dec 2026. https://www.openstreetmap.org/copyright
//
// Checked against Google Maps on 29 Dec 2026.
// Some positions and Facebook pages: Overture Maps Foundation, https://overturemaps.org
// Cafes that were not on OpenStreetMap are in moreCafes.js.
//
// To add a cafe, copy one entry and change the values.
//   id       any unique text
//   lat/lng  right-click the spot on openstreetmap.org and pick "Show address"
//   address  street, or null if you don't know it yet
//   hours    optional
//   googlePlaceId    optional. Opens the cafe's own Google Maps page
//   googleMaps       optional. Or in Google Maps, tap Share and paste the link here
//   status           optional. 'closed', 'temporary' or 'unconfirmed' shows a notice on the card
//   facebook optional. Without it, the button searches Facebook for the cafe
//   photo    optional. Put the picture in public/photos and write '/photos/my-cafe.jpg'

const fb = (page) => `https://www.facebook.com/${page}`

export const cafes = [
  // Downtown, Divisoria and Cogon
  { id: 'xp-cafe', name: 'XP Cafe', lat: 8.474924, lng: 124.644301, address: 'M. Clemente Fernandez Street', facebook: fb('xpcafeph'), googlePlaceId: 'ChIJgWymF63z_zIRHJCsWLAxcOk' },
  { id: 'cafe-pilar', name: 'Cafè Pilar', lat: 8.480405, lng: 124.644291, address: 'Yacapin Street', facebook: fb('330358357400675'), googlePlaceId: 'ChIJIcaayNny_zIR9_zKinMmHck' },
  { id: 'awin', name: 'Awin Cafe', lat: 8.475521, lng: 124.651649, address: 'Hayes Street', facebook: fb('110767745461995'), googlePlaceId: 'ChIJf-b8xNHy_zIRS20CGRC8L5o' },
  { id: 'lone-wolf', name: 'The Lone Wolf Café', lat: 8.474816, lng: 124.64977, address: '8th Street, Nazareth', facebook: fb('thelonewolfcafecdo'), googlePlaceId: 'ChIJlWCPPcXz_zIR57Be6pE_IuM' },

  // Nazareth
  { id: 'fukuro', name: 'Fukuro Coffee and Tart', lat: 8.469474, lng: 124.646257, address: '15th Street, Nazareth', hours: 'Daily, 8 AM to 10:30 PM', facebook: fb('fukuro.cdo'), googlePlaceId: 'ChIJ08kLvnaN_zIR-VZYox-G4co' },
  { id: 'burrow', name: 'The Burrow CDO', lat: 8.469415, lng: 124.645978, address: '15th Street, Nazareth', hours: 'Daily, 1 PM to 11 PM', facebook: fb('1059927817193537'), googlePlaceId: 'ChIJ2V7pfFKN_zIReyqJa_6oxfw' },
  { id: 'fltr', name: 'FLTR. Coffee', lat: 8.468228, lng: 124.646231, address: '14th Street', facebook: fb('fltrcoffeeclub'), googlePlaceId: 'ChIJ2fTUC67z_zIRmBkNhAO_qNA' },
  { id: '8thspresso', name: '8thspresso Cafe', lat: 8.471488, lng: 124.647592, address: '8th Street', facebook: fb('122101160258015981'), googlePlaceId: 'ChIJm9FPyGvz_zIRjH1MGhiacLM' },

  // Centrio, Limketkai and Lapasan
  { id: 'bos-centrio', name: "Bo's Coffee", lat: 8.484609, lng: 124.65088, address: 'Centrio Mall, Capt. Vicente Roa Street', googlePlaceId: 'ChIJqXFA69zy_zIRif3e3ARC0Ys' },
  { id: 'cbtl-centrio', name: 'The Coffee Bean & Tea Leaf', lat: 8.484941, lng: 124.651494, address: 'Centrio Mall, Capt. Vicente Roa Street', facebook: fb('542602759088415'), googlePlaceId: 'ChIJE3LIxNzy_zIRUXpbTLZWY48' },
  { id: 'starbucks-recto', name: 'Starbucks', lat: 8.484869, lng: 124.654195, address: 'SM CDO Downtown Premier, C. M. Recto Avenue', facebook: fb('107548135067210'), googlePlaceId: 'ChIJiVnFG8Py_zIRMnPW1g6PuO4' },
  { id: 'cbtl-recto', name: 'The Coffee Bean & Tea Leaf', lat: 8.484799, lng: 124.654309, address: 'SM CDO Downtown Premier, C. M. Recto Avenue', googlePlaceId: 'ChIJoW2nAADz_zIRhwOfLfr_-bY' },
  { id: 'starbucks-rosario', name: 'Starbucks', lat: 8.4822, lng: 124.657303, address: 'Rosario Crescent', facebook: fb('1353123944781168'), googlePlaceId: 'ChIJ6c_2AsTy_zIR3gLBxBfX6Ec' },
  { id: 'cbtl-limketkai', name: 'The Coffee Bean & Tea Leaf', lat: 8.4842, lng: 124.657209, address: 'Limketkai Avenue', facebook: fb('1510676669256740'), googlePlaceId: 'ChIJx4pfxMPy_zIRc8vS62_LZf0' },
  { id: 'coffee-project', name: 'Coffee Project', lat: 8.479175, lng: 124.655698, address: 'Limketkai Avenue', status: 'temporary', facebook: fb('1282238788298757'), googlePlaceId: 'ChIJxWYhEnLz_zIRZA-bEhlWDNA' },
  { id: 'dunkin-lapasan', name: "Dunkin' Donuts", lat: 8.489126, lng: 124.658408, address: 'Santo Niño Street', facebook: fb('138724310218956'), googlePlaceId: 'ChIJw3lPgeny_zIRlwGTCmlpSLM' },

  // Carmen, Kauswagan and Bulua
  { id: 'kenko', name: 'Kenko Naicha Tea Lounge', lat: 8.484973, lng: 124.63754, address: 'Mayor P. N. Roa Street', facebook: fb('103416243535333'), googlePlaceId: 'ChIJlVrhMyHz_zIRNF-oK8iMqm4' },
  { id: 'elbs', name: 'Elbs Cafe', lat: 8.493048, lng: 124.638668, address: 'Saint Ignatius Street', facebook: fb('656152157570550'), googlePlaceId: 'ChIJo494awDz_zIRTLrpd9ADhJE' },
  { id: 'mariah', name: 'Mariah Cafe', lat: 8.497121, lng: 124.640285, address: 'Kauswagan', facebook: fb('people/Mariah-Cafe/100089821032170/'), status: 'temporary', googlePlaceId: 'ChIJMdA6N0vz_zIRnEXa2S7c46I' },
  { id: 'dunkin-bulua', name: "Dunkin' Donuts", lat: 8.503335, lng: 124.62137, address: 'Mayor P. N. Roa Street', googlePlaceId: 'ChIJ2UVAEgDz_zIRs8FT0SOr5B4' },

  // Uptown and Balulang
  { id: 'h-proper', name: 'H Proper Coffee Roasters', lat: 8.454401, lng: 124.62353, address: 'Masterson Avenue', hours: 'Daily, 6:30 AM to 11:30 PM', facebook: fb('HProperCoffeeRoasters'), googlePlaceId: 'ChIJ8bTtpiyN_zIRLjJ47ybPqYI' },
  { id: 'permiro', name: 'Permiro Coffee Roasters', lat: 8.454458, lng: 124.622518, address: 'Commerce Street', facebook: fb('permirocoffeeroasters'), googlePlaceId: 'ChIJk1rz7USN_zIR6bcGEGy1CF4' },
  { id: 'milestone', name: 'Milestone Coffee + Kitchen', lat: 8.454405, lng: 124.621733, address: 'Beacon Avenue, Pueblo de Oro Business Park', facebook: fb('milestonecoffee.ph'), googlePlaceId: 'ChIJQWim4d-N_zIRVq0yUcWnEWs' },
  { id: 'brew-master', name: 'Brew Master Cafe', lat: 8.445771, lng: 124.632539, address: 'B45 L28 Villa Angela, Balulang', facebook: fb('bmastercafe'), googlePlaceId: 'ChIJvXuvtzGN_zIRA5xYEbP5d7c' },

  // Cugman and Malasag
  { id: 'ylos', name: "Ylo's Cafe", lat: 8.472807, lng: 124.698236, address: 'C. M. Recto Avenue, Cugman', hours: 'Daily, 10:30 AM to midnight', googlePlaceId: 'ChIJZTMHFADt_zIRBttK-pwKIf8' },
  { id: 'elysee', name: 'Elyseé Café', lat: 8.4556, lng: 124.693167, address: 'Malasag Road', facebook: fb('103351452235327'), googlePlaceId: 'ChIJFRCfujGT_zIRQHcJmnm2XFY' },
  { id: 'teatiw', name: 'TeaTiw Milk Tea', lat: 8.462998, lng: 124.705973, address: 'Block 7 Lot 25 Santan Street', hours: 'Daily, 8 AM to 9 PM', facebook: fb('teatiw.cdo'), googlePlaceId: 'ChIJm1e5hsuT_zIR6FAdq6C2kKk' },

  // More places found on OpenStreetMap
  { id: 'dunkin-divisoria', name: "Dunkin' Donuts", lat: 8.4771, lng: 124.645286, address: 'R. N. Abejuela Street, Divisoria', facebook: fb('173781239359226'), googlePlaceId: 'ChIJH5jNIdfy_zIRSL4EgjidooU' },
  { id: 'yuris-velez', name: "Yuri's Coffee Roaster", lat: 8.479502, lng: 124.647786, address: 'Domingo Velez Street', facebook: fb('110731154082148'), googlePlaceId: 'ChIJTZbZbvXz_zIRL58Xi8bPkOg' },
  { id: 'linamnam', name: 'L/namnam Café', lat: 8.47954, lng: 124.653813, address: 'President Quirino Street', facebook: fb('102471608938761'), googlePlaceId: 'ChIJEVr7CiDz_zIRm-S_mosvBfI' },
  { id: 'jco-uptown', name: 'J.CO Donuts & Coffee', lat: 8.457126, lng: 124.624067, address: 'SM City CDO Uptown', googlePlaceId: 'ChIJD6iGSwCN_zIRD2_NpGMh6fg' },
  { id: 'el-reva', name: 'El Reva Suite and Coffee Shop', lat: 8.491887, lng: 124.653505, address: 'Corrales Extension', facebook: fb('121387861265645'), googlePlaceId: 'ChIJfdNlsOjy_zIR7113QKS1jFg' },
  { id: 'bluetail', name: 'Bluetail Cafe', lat: 8.415104, lng: 124.645223, address: 'Convention Center Access Road, Baungon side', facebook: fb('101941112429326'), googlePlaceId: 'ChIJJbctIGGN_zIRW-emOHxK4fA' },

  // Marked permanently closed on Google Maps
  { id: 'brew-berry', name: 'Brew Berry Cafe', lat: 8.476864, lng: 124.643975, address: 'Don Apolinar Velez Street', status: 'closed', googlePlaceId: 'ChIJKRSbVNby_zIRm_ev9oBYo-Y' },
  { id: 'likha', name: 'Likha Cafe', lat: 8.468521, lng: 124.647219, address: '15th Street', status: 'closed', googlePlaceId: 'ChIJ9WiSgFGN_zIRXQzV0tRhwwM' },
  { id: 'espressini', name: 'Espressini Cafe', lat: 8.483176, lng: 124.651372, address: 'General Antonio Luna Street', status: 'closed', googlePlaceId: 'ChIJwxcjYdvy_zIRt4SLL1GhytI' },
  { id: 'figaro', name: 'Figaro', lat: 8.482856, lng: 124.656184, address: 'Rosario Crescent', status: 'closed', googlePlaceId: 'ChIJhcJjiMPy_zIRrxQYU6GOpZs' },
  { id: 'cafe-kelso', name: 'Cafe Kelso', lat: 8.490588, lng: 124.6401, address: 'R. N. Pelaez Boulevard', status: 'closed', googlePlaceId: 'ChIJ72wbIxPz_zIRT3fylYW5hBU' },
  { id: 'torogan', name: 'Torogan Kape', lat: 8.493437, lng: 124.631613, address: 'Tejero Street', status: 'closed', googlePlaceId: 'ChIJ55yLKC3z_zIRJHIY5nouByc' },
  { id: 'librewry', name: 'The Librewry Cafe', lat: 8.477624, lng: 124.64528, address: 'Pabayo Street', status: 'closed', googlePlaceId: 'ChIJlwopVtby_zIRJyLXGCCNovA' },
  { id: 'vienna', name: 'Vienna Kaffehaus', lat: 8.477107, lng: 124.644004, address: 'Don Apolinar Velez Street', status: 'closed', googlePlaceId: 'ChIJ7VrQpNny_zIRK5lPE5La7jY' },
  { id: 'roadhouse', name: 'Roadhouse Cafe Restaurant', lat: 8.45638, lng: 124.623399, address: 'SM City CDO Uptown', status: 'closed', googlePlaceId: 'ChIJudkFlsGM_zIR96iUPMMJX90' },
  { id: 'cafe-leone', name: 'Café Leone', lat: 8.480775, lng: 124.648404, address: 'Ramon Chavez Street', status: 'closed', googlePlaceId: 'ChIJt1OJnN3z_zIR0u6BIx0W0Tw' },
]
