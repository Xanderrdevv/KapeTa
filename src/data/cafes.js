// Cafe names, coordinates, streets and hours: © OpenStreetMap contributors (ODbL),
// exported 28 Dec 2026. https://www.openstreetmap.org/copyright
//
// To add a cafe, copy one entry and change the values.
//   id       any unique text
//   lat/lng  right-click the spot on openstreetmap.org and pick "Show address"
//   address  street, or null if you don't know it yet
//   hours    optional
//   facebook optional. Without it, the button searches Facebook for the cafe
//   photo    optional. Put the picture in public/photos and write '/photos/my-cafe.jpg'

const fb = (page) => `https://www.facebook.com/${page}`

export const cafes = [
  // Downtown, Divisoria and Cogon
  { id: 'uncle-brew', name: 'Uncle Brew Cafe', lat: 8.475892, lng: 124.643402, address: 'Justo Gaerlan Street' },
  { id: 'xp-cafe', name: 'XP Cafe', lat: 8.474924, lng: 124.644301, address: 'M. Clemente Fernandez Street' },
  { id: 'apostrophe', name: 'Apostrophe: Food, Drinks and Coffee', lat: 8.476998, lng: 124.645756, address: null },
  { id: 'brew-berry', name: 'Brew Berry Cafe', lat: 8.476864, lng: 124.643975, address: 'Don Apolinar Velez Street' },
  { id: 'cafe-pilar', name: 'Cafè Pilar', lat: 8.480317, lng: 124.644696, address: 'Yacapin Street', hours: 'Mon to Sat, 8 AM to 8 PM' },
  { id: 'dunkin-divisoria', name: "Dunkin' Donuts", lat: 8.476263, lng: 124.643978, address: null },
  { id: 'awin', name: 'Awin Cafe', lat: 8.475521, lng: 124.651649, address: null },
  { id: 'lone-wolf', name: 'The Lone Wolf Café', lat: 8.474816, lng: 124.64977, address: null, hours: 'Daily, 10:30 AM to 10 PM', facebook: fb('thelonewolfcafecdo') },

  // Nazareth
  { id: 'fukuro', name: 'Fukuro Coffee and Tart', lat: 8.469474, lng: 124.646257, address: '15th Street, Nazareth', hours: 'Daily, 8 AM to 10:30 PM', facebook: fb('fukuro.cdo') },
  { id: 'burrow', name: 'The Burrow CDO', lat: 8.469415, lng: 124.645978, address: '15th Street, Nazareth', hours: 'Daily, 1 PM to 11 PM' },
  { id: 'fltr', name: 'FLTR. Coffee', lat: 8.468228, lng: 124.646231, address: '14th Street', hours: 'Mon to Sat, 9 AM to 9 PM', facebook: fb('fltrcoffeeclub') },
  { id: 'likha', name: 'Likha Cafe', lat: 8.468521, lng: 124.647219, address: '15th Street', hours: 'Daily, 10 AM to 10 PM', facebook: fb('likhacafecdo') },
  { id: '8thspresso', name: '8thspresso Cafe', lat: 8.471488, lng: 124.647592, address: '8th Street' },

  // Centrio, Limketkai and Lapasan
  { id: 'espressini', name: 'Espressini Cafe', lat: 8.483176, lng: 124.651372, address: 'General Antonio Luna Street' },
  { id: 'bos-centrio', name: "Bo's Coffee", lat: 8.484609, lng: 124.65088, address: null },
  { id: 'cbtl-centrio', name: 'The Coffee Bean & Tea Leaf', lat: 8.484941, lng: 124.651494, address: null },
  { id: 'starbucks-1', name: 'Starbucks', lat: 8.482868, lng: 124.652901, address: null },
  { id: 'starbucks-recto', name: 'Starbucks', lat: 8.484869, lng: 124.654195, address: 'C. M. Recto Avenue' },
  { id: 'cbtl-recto', name: 'The Coffee Bean & Tea Leaf', lat: 8.484799, lng: 124.654309, address: 'C. M. Recto Avenue' },
  { id: 'figaro', name: 'Figaro', lat: 8.482856, lng: 124.656184, address: null },
  { id: 'starbucks-rosario', name: 'Starbucks', lat: 8.4822, lng: 124.657303, address: 'Rosario Crescent' },
  { id: 'cbtl-limketkai', name: 'The Coffee Bean & Tea Leaf', lat: 8.4842, lng: 124.657209, address: 'Limketkai Avenue', hours: 'Daily from 7 AM, to 11 PM (midnight Fri and Sat)' },
  { id: 'coffee-project', name: 'Coffee Project', lat: 8.479175, lng: 124.655698, address: 'Limketkai Avenue', hours: 'Daily, 7 AM to 10 PM' },
  { id: 'dunkin-lapasan', name: "Dunkin' Donuts", lat: 8.489126, lng: 124.658408, address: 'Santo Niño Street' },

  // Carmen, Kauswagan and Bulua
  { id: 'kenko', name: 'Kenko Naicha Tea Lounge', lat: 8.484973, lng: 124.63754, address: 'Mayor P. N. Roa Street' },
  { id: 'geos', name: 'Geo’s Cafe', lat: 8.484579, lng: 124.632024, address: 'Villarin Street' },
  { id: 'cafe-kelso', name: 'Cafe Kelso', lat: 8.490588, lng: 124.6401, address: 'R. N. Pelaez Boulevard' },
  { id: 'elbs', name: 'Elbs Cafe', lat: 8.493048, lng: 124.638668, address: 'Saint Ignatius Street', hours: 'Mon to Sat, 8 AM to 6 PM' },
  { id: 'torogan', name: 'Torogan Kape', lat: 8.493437, lng: 124.631613, address: 'Tejero Street', hours: 'Mon to Sat, 10 AM to 8 PM' },
  { id: '24-7', name: '24/7 Cafe', lat: 8.496624, lng: 124.630975, address: 'C. M. Recto Avenue', hours: 'Open 24 hours' },
  { id: 'mariah', name: 'Mariah Cafe', lat: 8.497121, lng: 124.640285, address: null, facebook: fb('people/Mariah-Cafe/100089821032170/') },
  { id: 'dunkin-bulua', name: "Dunkin' Donuts", lat: 8.503335, lng: 124.62137, address: 'Mayor P. N. Roa Street' },

  // Uptown and Balulang
  { id: 'h-proper', name: 'H Proper Coffee Roasters', lat: 8.454401, lng: 124.62353, address: 'Masterson Avenue', hours: 'Daily, 6:30 AM to 11:30 PM', facebook: fb('HProperCoffeeRoasters') },
  { id: 'permiro', name: 'Permiro Coffee Roasters', lat: 8.454458, lng: 124.622518, address: 'Commerce Street', hours: 'Daily, 8 AM to 8 PM', facebook: fb('permirocoffeeroasters') },
  { id: 'milestone', name: 'Milestone Coffee + Kitchen', lat: 8.454405, lng: 124.621733, address: 'Beacon Avenue, Pueblo de Oro Business Park', facebook: fb('milestonecoffee.ph') },
  { id: 'handumanan', name: 'Handumanan Cafe', lat: 8.458922, lng: 124.618437, address: 'B13 L3 SM Bypass Road, Pueblo de Oro, Upper Carmen', hours: 'Mon to Sat, 11 AM to 8 PM', facebook: fb('profile.php?id=100091160359038') },
  { id: 'brew-master', name: 'Brew Master Cafe', lat: 8.445771, lng: 124.632539, address: 'B45 L28 Villa Angela, Balulang', hours: 'Daily, 1 PM to 8 PM', facebook: fb('bmastercafe') },

  // Cugman and Malasag
  { id: 'ylos', name: "Ylo's Cafe", lat: 8.472807, lng: 124.698236, address: 'C. M. Recto Avenue, Cugman', hours: 'Daily, 10:30 AM to midnight' },
  { id: 'elysee', name: 'Elyseé Café', lat: 8.455925, lng: 124.693204, address: 'Malasag Road', hours: 'Mon to Sat, 8 AM to 10 PM' },
  { id: 'teatiw', name: 'TeaTiw Milk Tea', lat: 8.462998, lng: 124.705973, address: 'Block 7 Lot 25 Santan Street', hours: 'Daily, 8 AM to 9 PM', facebook: fb('teatiw.cdo') },
]
