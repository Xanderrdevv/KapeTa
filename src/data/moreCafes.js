// More cafes. These were not on OpenStreetMap.
// Exact pins and most Facebook pages: Overture Maps Foundation, December 2026 places
// (CDLA Permissive 2.0 and Apache 2.0). https://overturemaps.org
//
//   - some pins use the cafe's building, a neighbor at the same address, or the street
//     corner. With approximate: true, the pin may be more than 40 m from the cafe.
//   - with no lat and lng, the cafe only shows in the list.
//
// To fix or add a pin: find the spot on openstreetmap.org, right-click it, pick
// "Show address", then put the two numbers in lat and lng and delete approximate: true.

const fb = (page) => `https://www.facebook.com/${page}`

export const moreCafes = [
  // Divisoria and downtown
  { id: 'hey-missy-divisoria', name: 'Hey Missy Divisoria', lat: 8.477890, lng: 124.643771, approximate: true, address: 'Tirso Neri Street', googlePlaceId: 'ChIJnR83pe7z_zIRrhgBf2ydxcg' },
  { id: 'hingapi', name: 'Hingapi', lat: 8.475301, lng: 124.645498, address: 'Corrales Avenue', facebook: fb('106363668321376'), googlePlaceId: 'ChIJO2PuNgDz_zIR_ZDVCpOOX54' },
  { id: 'santis-cafe', name: "Santi's Café", lat: 8.480878, lng: 124.648347, address: 'Corrales Avenue', facebook: fb('1140002795862590'), googlePlaceId: 'ChIJI0rFUADz_zIRI5_oq9RqQWk' },
  { id: 'weecup-call-cafe', name: 'WeeCup Call Cafe', lat: 8.480469, lng: 124.647751, address: 'Corrales Avenue', facebook: fb('125205540588541'), googlePlaceId: 'ChIJZWknkrTz_zIR7YzZMSl_QMc' },
  { id: 'black-scoop-cafe', name: 'Black Scoop Cafe', lat: 8.480427, lng: 124.647784, address: 'Corrales Avenue', facebook: fb('105798014974660'), googlePlaceId: 'ChIJ1WVUb6Hz_zIRI7sK_dTtI34' },
  { id: 'handumanan-coffeehouse', name: 'Handumanan Coffeehouse', lat: 8.479233, lng: 124.646892, address: 'Yacapin and Corrales', googlePlaceId: 'ChIJCYz38BCN_zIRQ0uwLA12N6c' },
  { id: 'bowerbird-coffee', name: 'Bowerbird Coffee', lat: 8.479885, lng: 124.648481, address: 'Justo Ramonal Street', facebook: fb('1878695649069430'), googlePlaceId: 'ChIJoZf2GKPz_zIRAbwLjtGgAe4' },
  { id: 'mimo-cafe', name: 'MiMo Cafe', lat: 8.481504, lng: 124.653229, address: 'Osmeña Street', facebook: fb('102135581536476'), googlePlaceId: 'ChIJU868m93z_zIRlamOe5bKq6k' },
  { id: 'bean-park-cafe', name: 'Bean Park Cafe', lat: 8.474781, lng: 124.645150, address: 'Fernandez Street', facebook: fb('102232288064095'), googlePlaceId: 'ChIJWSP1N47z_zIRYKW0UYO7kN4' },
  { id: 'hey-brew-cdo', name: 'Hey Brew CDO', lat: 8.474792, lng: 124.645466, address: 'Corrales and Fernandez', facebook: fb('heybrew.cdo'), googlePlaceId: 'ChIJVf2JR3_z_zIRP983pyAx94I' },
  { id: 'maichurros-cafe', name: 'MaiChurros Cafe', lat: 8.476606, lng: 124.644125, address: 'Don Apolinar Velez Street', facebook: fb('maichurroscafe'), googlePlaceId: 'ChIJ2w0qVtby_zIRgVqYg2Yp460' },
  { id: 'crumbcoat-mini-cafe', name: 'Crumbcoat Mini Cafe', lat: 8.476500, lng: 124.645337, address: 'T. Chavez Street', facebook: fb('487248378040840'), googlePlaceId: 'ChIJ2a3Ii9by_zIRg6bjciAKvVM' },
  { id: 'mau-cha', name: 'Mau Cha', lat: 8.476378, lng: 124.645767, address: 'Corrales and T. Chavez', facebook: fb('345342116173960'), googlePlaceId: 'ChIJ1UmKHsXz_zIRu_lU9MV7CMs' },
  { id: 'cafe-doppio', name: 'Cafe Doppio', lat: 8.483099, lng: 124.645030, approximate: true, address: 'Macahambus Street', status: 'closed', googlePlaceId: 'ChIJ02I3j-rz_zIRJJ_IrAnbulw' },

  // Nazareth and Macasandig
  { id: 'five-cafe', name: 'Five Cafe', lat: 8.473996, lng: 124.646689, address: '18th Street, Nazareth', facebook: fb('fivecafecdo'), googlePlaceId: 'ChIJG4TrDAbz_zIRNikyGnsSY50' },
  { id: 'grae', name: 'Graé', lat: 8.472675, lng: 124.645241, address: 'Tomas Saco Street, Nazareth', facebook: fb('grae.coffee'), googlePlaceId: 'ChIJIfsBbdTz_zIRWJmN4KFh78Y' },
  { id: 'the-good-place-cafe', name: 'The Good Place Cafe', lat: 8.473964, lng: 124.647381, address: '21st Street, Nazareth', facebook: fb('100169156240743'), googlePlaceId: 'ChIJMaZut-CN_zIRQhUIrpyy8HU' },
  { id: 'the-25th-hour-cdo', name: 'The 25th Hour CDO', lat: 8.473540, lng: 124.645804, address: '17th Street, Nazareth', facebook: fb('544703188736806'), googlePlaceId: 'ChIJAborQwDz_zIRYRk_0uXEN7I' },
  { id: 'mac-cafe', name: 'MAC Café', lat: 8.474611, lng: 124.646684, address: '18th Street, Nazareth', googlePlaceId: 'ChIJLbDQAADz_zIRxfsWBLnzvLI' },
  { id: 'wild-grounds-cafe', name: 'Wild Grounds Cafe', lat: 8.473688, lng: 124.647408, address: '21st Street, Nazareth', facebook: fb('1265515453302206'), googlePlaceId: 'ChIJwR_MlnDz_zIReksKvBuawEE' },
  { id: 'kape-dionisio', name: 'Kape Dionisio', lat: 8.472033, lng: 124.647735, address: 'Nazareth', facebook: fb('119232477013616'), googlePlaceId: 'ChIJ896izVLz_zIR5xgzBVv0gW0' },
  { id: 'sunnyside-coffee-and-roastery', name: 'Sunnyside Coffee and Roastery', lat: 8.472298, lng: 124.650246, address: '11th and 30th Street', facebook: fb('109818538639753'), googlePlaceId: 'ChIJe_SuXJjz_zIRrxhdpGbSxxs' },
  { id: 'paradigm-coffee-cocktail', name: 'Paradigm Coffee & Cocktail', lat: 8.474240, lng: 124.648481, address: '2nd Street', facebook: fb('114269541598720'), googlePlaceId: 'ChIJE1pj6Ofz_zIRl77QY2Rglqk' },
  { id: 'triad-coffee-roasters', name: 'Triad Coffee Roasters', lat: 8.474211, lng: 124.648762, approximate: true, address: '2nd Street', googlePlaceId: 'ChIJTW63ewDz_zIR36nqt0DOwU4' },
  { id: 'balay-tapok', name: 'Balay Tapok', lat: 8.469008, lng: 124.644989, approximate: true, address: 'Maris de Lara Street', facebook: fb('518364268037198'), googlePlaceId: 'ChIJmYVvUgCN_zIRpm1ItIPvp54' },
  { id: 'yuris-coffee-roaster-macasandig', name: "Yuri's Coffee Roaster, Macasandig", lat: 8.469210, lng: 124.645557, address: 'Macasandig', facebook: fb('104936857786882'), googlePlaceId: 'ChIJYXN5c3WN_zIR_qTeQoGAw6g' },
  { id: 'lifeline-coffee-brewers', name: 'Lifeline Coffee Brewers', lat: 8.465565, lng: 124.644404, address: 'Tomas Saco Street', facebook: fb('101930869221955'), googlePlaceId: 'ChIJ5RrVyJuN_zIRTLUROViwYEY' },
  { id: 'cafe-zephyra', name: 'Café Zephyra', lat: 8.456741, lng: 124.646882, address: 'Capiz Street, Aluba Subdivision', facebook: fb('636116756252841'), googlePlaceId: 'ChIJJYpJJU6N_zIRKz8jv5tHTA8' },
  { id: 'bisag-asa-coffee-house', name: 'Bisag-asa Coffee House', lat: 8.447149, lng: 124.641024, approximate: true, address: 'Riverview Drive, Tibasak, Macasandig', facebook: fb('111223231358655'), googlePlaceId: 'ChIJQWfslRON_zIRZ9GHqx20lWQ' },
  { id: 'cafe-katunga', name: 'Cafe Katunga', lat: 8.450633, lng: 124.645101, address: 'Maandig Avenue', facebook: fb('705417712645665'), googlePlaceId: 'ChIJYTUJcQCN_zIRarO90rLdb1c' },

  // Limketkai, Centrio and Lapasan
  { id: 'starbucks-centrio', name: 'Starbucks Centrio', lat: 8.484832, lng: 124.651082, address: 'Centrio Mall', googlePlaceId: 'ChIJNU8O69zy_zIRPjG44qmub2E' },
  { id: 'candys-cafe-and-restaurant', name: "Candy's Cafe and Restaurant", lat: 8.484926, lng: 124.650992, address: 'Claro M. Recto Avenue', facebook: fb('candyscafecdo'), googlePlaceId: 'ChIJiQ3N6dzy_zIRkKWsMC0KWVs' },
  { id: 'missy-bon-bon-limketkai', name: 'Missy Bon Bon Limketkai', lat: 8.482119, lng: 124.656909, address: 'Rosario Limketkai Avenue', facebook: fb('192170132536'), googlePlaceId: 'ChIJS1LhDcTy_zIRdLHHYyOVcUg' },
  { id: 'milestone-coffee-kitchen-limketkai', name: 'Milestone Coffee + Kitchen Limketkai', lat: 8.482830, lng: 124.655519, approximate: true, address: 'Rosario Strip, Limketkai Center', facebook: fb('milestonecoffee.ph'), googlePlaceId: 'ChIJl2Kp8THz_zIRRuHC9Kfe5JA' },
  { id: 'cafe-berde', name: 'Cafe Berde', lat: 8.481917, lng: 124.654076, address: 'Mallberry Suites, Limketkai', facebook: fb('426532847398835'), googlePlaceId: 'ChIJk--nHnTz_zIRv57aUGStzrg' },
  { id: 'h-and-w-coffee-cdo', name: 'h and w coffee CDO', lat: 8.478172, lng: 124.655589, address: 'Limketkai Drive', googlePlaceId: 'ChIJT83YagDz_zIR2jCfE02y1sk' },
  { id: 'the-bike-coffee', name: 'The Bike Coffee', lat: 8.482071, lng: 124.655584, address: 'Dandelion Street', facebook: fb('342425077113445'), googlePlaceId: 'ChIJvw16VR_z_zIRFayLWs7bvO4' },
  { id: 'dunkin-agora-arrival', name: "Dunkin' Agora Arrival", lat: 8.488597, lng: 124.658153, address: 'Market City, Agora', googlePlaceId: 'ChIJyXPnCADz_zIR2Xnjfyy-YVY' },
  { id: 'caffe-la-tea', name: 'Caffé La Tea', address: 'Hayes Street', googlePlaceId: 'ChIJI8uWbcny_zIR7ZpZpcfodvw' },

  // Carmen
  { id: 'awin-coffee-vamenta', name: 'Awin Coffee, Vamenta', lat: 8.484260, lng: 124.638800, address: 'Vamenta Boulevard', googlePlaceId: 'ChIJCWM-NgDz_zIRC99TTve73TU' },
  { id: 'always-coffee', name: 'Always Coffee', lat: 8.484438, lng: 124.638813, address: 'Vamenta Boulevard', googlePlaceId: 'ChIJq6ybVBLz_zIRjS5HcEi4lv4' },
  { id: 'innovative-cuppa-coffee-roaster', name: 'Innovative Cuppa Coffee Roaster', lat: 8.476659, lng: 124.638643, address: 'J. V. Seriña Street', facebook: fb('622842491393398'), googlePlaceId: 'ChIJua3fYADz_zIRmOFQSiCAkQA' },
  { id: 'crazy-macchiato-carmen', name: 'Crazy Macchiato Carmen', lat: 8.476734, lng: 124.636416, address: 'J. V. Seriña Street', facebook: fb('111813900352185'), googlePlaceId: 'ChIJR0fFcADz_zIR-hKay1VVfBc' },
  { id: 'coffee-on-cafe', name: 'Coffee ON Cafe', address: 'J. V. Seriña Street, Carmen', facebook: fb('582718454934281'), googlePlaceId: 'ChIJ_WlXVwDz_zIRF8mzIme5Hxg' },
  { id: 'cenare', name: 'Cenare', lat: 8.485159, lng: 124.634426, address: 'Gemilina Street', facebook: fb('114536474964976'), googlePlaceId: 'ChIJn2BBpZHz_zIRAA_G-zZAwG8' },
  { id: 'full-pot-cafe', name: 'Full Pot Cafe', lat: 8.482087, lng: 124.637495, address: 'Yakal Street', facebook: fb('100446412913786'), googlePlaceId: 'ChIJy9QiU1fz_zIRN7CZJyfTC7c' },
  { id: 'the-bike-coffee-marigold', name: 'The Bike Coffee, Marigold', lat: 8.483026, lng: 124.637007, address: 'Marigold Street', googlePlaceId: 'ChIJ2YWjdarz_zIRckBkZ7t8JPE' },
  { id: 'casa-cafe', name: 'Casa Café', lat: 8.474118, lng: 124.596848, address: 'Canitoan-Pagatpat Road', facebook: fb('CasaCafeCDO'), googlePlaceId: 'ChIJ2yot9QmL_zIRKBHF62XJap8' },

  // Kauswagan and Bulua
  { id: 'brunch-chill-cafe', name: 'Brunch & Chill Cafe', lat: 8.486581, lng: 124.638761, address: 'Kauswagan', facebook: fb('809312812271877'), googlePlaceId: 'ChIJO3EPawDz_zIRZkwi5PkceVA' },
  { id: 'the-heritage-house-cafe', name: 'The Heritage House Cafe', lat: 8.495760, lng: 124.643090, address: 'John the Baptist Street', facebook: fb('1172072022648704'), googlePlaceId: 'ChIJB0HPJgDz_zIRrKlfrTfReBQ' },
  { id: 'starbucks-kauswagan', name: 'Starbucks Kauswagan', address: 'National Highway, Kauswagan', googlePlaceId: 'ChIJz36BFADz_zIRZRz65AvPeVY' },
  { id: 'missy-bonbon-polymedic', name: 'Missy Bonbon Polymedic', lat: 8.498487, lng: 124.630006, address: 'Polymedic Medical Plaza', facebook: fb('106807214201317'), googlePlaceId: 'ChIJCyn5KIbz_zIRXANaEFavPjk' },
  { id: 'the-messy-kitchen', name: 'The Messy Kitchen', lat: 8.502970, lng: 124.627115, address: 'Neocentral Arcade, Kauswagan', facebook: fb('292245384716068'), googlePlaceId: 'ChIJ3QxtLbzt_zIRMA6mYEjQo8Q' },
  { id: 'rrjs-cafe', name: "RRJ's Cafe", lat: 8.493516, lng: 124.631792, address: 'Tejero Street, Kauswagan', facebook: fb('1042738535598217'), googlePlaceId: 'ChIJf686UADz_zIRzOJU1DbwQH4' },
  { id: 'fronthouse-coffee', name: 'FrontHouse Coffee', lat: 8.500535, lng: 124.636829, approximate: true, address: 'Eagle Street, Kauswagan', facebook: fb('907601092442094'), googlePlaceId: 'ChIJZeqkfVrz_zIRBbxE0zMKsdU' },
  { id: 'studiotea-cafe', name: 'Studiotea Cafe', address: 'R. N. Pelaez Boulevard, Kauswagan', googlePlaceId: 'ChIJ21A-_gPz_zIRDyQn8LPDBwI' },
  { id: 'neutral-ground-coffee-shop', name: 'Neutral Ground Coffee Shop', lat: 8.501943, lng: 124.631371, approximate: true, address: 'NHA Phase 1, Kauswagan', googlePlaceId: 'ChIJER51Tpjz_zIRXyJKg_FmSE8' },
  { id: 'calle-85-coffee-house', name: 'Calle 85 Coffee House', lat: 8.499484, lng: 124.622887, address: 'Apovel Subdivision, Bulua', facebook: fb('107647975161751'), googlePlaceId: 'ChIJUViAgHHz_zIR3joTJUaSg5A' },
  { id: '1980-cafe-lounge', name: '1980 Cafe Lounge', lat: 8.499819, lng: 124.622844, address: 'Apovel Subdivision, Bulua', facebook: fb('103872055554105'), googlePlaceId: 'ChIJm4hZqCjz_zIRwHY-WtHIQKA' },
  { id: 'jose-plants-cafe', name: 'Jose Plants + Cafe', lat: 8.504652, lng: 124.622732, address: 'Bulua Highway', facebook: fb('103025218669030'), googlePlaceId: 'ChIJKcjjdEjz_zIRTqKtZAAY9Ik' },
  { id: 'bliss-beans-cafe', name: 'Bliss Beans Cafe', address: 'Zone 7, Tambo, Bulua', facebook: fb('851718164688552'), googlePlaceId: 'ChIJpc_HBwDz_zIROfPjL9vusyw' },
  { id: 'cassiopeia-cafe', name: 'Cassiopeia Cafe', lat: 8.504116, lng: 124.608656, address: 'Zone 7, Bulua', facebook: fb('104203028394695'), googlePlaceId: 'ChIJxcu3fXTz_zIR0-ioaOp-RFg' },
  { id: 'seattles-best-coffee-bulua', name: "Seattle's Best Coffee Bulua", address: 'Bulua', facebook: fb('1049268641593862'), googlePlaceId: 'ChIJLfK6GwDz_zIRn4kBI4mcl40' },
  { id: 'dunkin-bulua-bus-terminal', name: "Dunkin' Bulua Bus Terminal", lat: 8.512297, lng: 124.624100, address: 'Bulua Bus Terminal', facebook: fb('679791645722463'), googlePlaceId: 'ChIJAWWdJaHz_zIRhc-KbALaoWQ' },
  { id: 'cafein-cagayan-de-oro', name: 'Cafein Cagayan de Oro', address: 'Zone 2, Tambo, Colanda, Iponan', facebook: fb('393755537158642'), googlePlaceId: 'ChIJ2U6LcADz_zIRROB9vgqI_MA' },
  { id: 'dongee-co', name: 'Dongee&Co.', address: 'Macapagal Drive', googlePlaceId: 'ChIJ6ecoNADz_zIRqQBTi0m06Ac' },

  // Uptown and Balulang
  { id: 'the-coffee-space', name: 'The Coffee Space', lat: 8.458853, lng: 124.619012, address: "4C's Bricks Building, Golden Glow Commercial, Pueblo de Oro", status: 'unconfirmed', facebook: fb('thecoffeespaceph') },
  { id: 'beans-and-berry-cdo', name: 'Beans and Berry CDO', lat: 8.458853, lng: 124.618912, address: "4C's Building, P. N. Roa Avenue", googlePlaceId: 'ChIJux0LKwCN_zIRTDdnlL_KJZY' },
  { id: 'hatag-cafe-and-roastery', name: 'Hatag Cafe and Roastery', lat: 8.442228, lng: 124.622399, approximate: true, address: 'Xavier Heights Subdivision', facebook: fb('HatagkapePh') },
  { id: 'starbucks-sm-cdo-uptown', name: 'Starbucks SM CDO Uptown', lat: 8.456863, lng: 124.624507, address: 'SM City CDO Uptown', googlePlaceId: 'ChIJYby4VQCN_zIRBvREYcir7gc' },
  { id: 'apostrophe-cafe-uptown', name: 'Apostrophe Cafe Uptown', lat: 8.458418, lng: 124.624153, approximate: true, address: 'P. N. Roa Avenue', facebook: fb('ApostropheCafe'), googlePlaceId: 'ChIJc6iV42CN_zIRfpmVIZnGiTI' },
  { id: 'nice-day-cafe-uptown', name: 'Nice Day Café Uptown', lat: 8.458030, lng: 124.624282, approximate: true, address: 'Uptown', facebook: fb('106595755859805'), googlePlaceId: 'ChIJYVB03pSN_zIRyJlR4cLWqv0' },
  { id: 'cafe-nirvana', name: 'Café Nirvana', lat: 8.457473, lng: 124.621471, address: 'Las Ramblas, Pueblo de Oro', facebook: fb('103810501853991'), googlePlaceId: 'ChIJvXaArsON_zIRf9VGjwSy4eY' },
  { id: 'virgo-coffee-roasters', name: 'Virgo Coffee Roasters', lat: 8.457033, lng: 124.620060, address: 'Atlantic Street', facebook: fb('1179877571864835'), googlePlaceId: 'ChIJORxzQgCN_zIRzbjnzHrV5bA' },
  { id: 'kinlove-flowers-coffee', name: 'KinLove Flowers + Coffee', address: 'Regatta Boulevard, Pueblo de Oro', facebook: fb('368891513688498'), googlePlaceId: 'ChIJO6hCLNmN_zIR0Fopy21BUpI' },
  { id: 'bean-park-cafe-uptown', name: 'Bean Park Café Uptown', address: 'Regatta Boulevard', googlePlaceId: 'ChIJV1TUXGaN_zIRvU1Rds0tZ8E' },
  { id: 'grae-coffee-uptown', name: 'Graé Coffee Uptown', lat: 8.454165, lng: 124.622286, approximate: true, address: 'Commerce Street', facebook: fb('grae.coffee'), googlePlaceId: 'ChIJ4TDeKgCN_zIR83hHUEpFd_Q' },
  { id: 'bean-stoked', name: 'Bean Stoked', lat: 8.454220, lng: 124.623343, address: 'Trade Street', facebook: fb('107404395690105'), googlePlaceId: 'ChIJR7IzCGCN_zIRYYqY8p0BW4I' },
  { id: 'sharmaines-cakes-pastries-uptown', name: "Sharmaine's Cakes & Pastries Uptown", address: 'Trade Street', googlePlaceId: 'ChIJozvemBaN_zIRLltsA4oIWS4' },
  { id: 'una-mela-uptown', name: 'Una Mela Uptown', lat: 8.451053, lng: 124.622764, address: 'Masterson Avenue', facebook: fb('101153399101196'), googlePlaceId: 'ChIJQcGKEtKN_zIRDxcSMSU4LXk' },
  { id: 'mau-cha-uptown', name: 'Mau Cha Uptown', lat: 8.448551, lng: 124.622405, approximate: true, address: 'Masterson Avenue', googlePlaceId: 'ChIJsbnm0l6N_zIRCgAO5lqB9ls' },
  { id: 'crumbcoat-uptown', name: 'Crumbcoat Uptown', address: 'Upper Balulang', googlePlaceId: 'ChIJv9W1_-2N_zIRtgRHaZi2hRw' },
  { id: 'ten-thirty', name: 'Ten Thirty', lat: 8.447253, lng: 124.621750, address: 'Masterson Avenue, Upper Balulang', facebook: fb('1013204481886689'), googlePlaceId: 'ChIJpwRTFP6N_zIRKE9sdQPAb5k' },
  { id: 'fukuro-uptown-central', name: 'Fukuro Uptown Central', address: 'Masterson Avenue', facebook: fb('fukuro.cdo'), googlePlaceId: 'ChIJ4-PuOQCN_zIRrokbgzaS18U' },
  { id: 'ashley-cafe-uptown', name: 'Ashley Cafe Uptown', lat: 8.431992, lng: 124.617963, address: 'Masterson Avenue, Lumbia', facebook: fb('107272754923743'), googlePlaceId: 'ChIJu5h1Ui6N_zIRaT3dxKtXvPo' },
  { id: 'cafe-alindanaw', name: 'Cafe Alindanaw', lat: 8.445125, lng: 124.633776, approximate: true, address: 'Villa Nena, Balulang', googlePlaceId: 'ChIJUdTeCmjz_zIRLHpqkyiX9c4' },
  { id: 'vermont-cafe-resort', name: 'Vermont Cafe & Resort', address: 'Ilaya Street, Balulang', facebook: fb('243688582161389'), googlePlaceId: 'ChIJ6WIDxIqN_zIR_IU-xIU3zNU' },

  // Hills and overlooking
  { id: 'the-rabbit-hole', name: 'The Rabbit Hole', lat: 8.466223, lng: 124.657043, address: 'Bolonsiri Road, Camaman-an', facebook: fb('277275669462209'), googlePlaceId: 'ChIJT8NOE5KN_zIRUwi6RxRw3nY' },
  { id: 'august-cafe-restaurant', name: 'August Cafe & Restaurant', lat: 8.461102, lng: 124.669209, address: 'Upper Camaman-an', facebook: fb('108837148672709'), googlePlaceId: 'ChIJuS7i3WuN_zIR-nU86ljMJe0' },
  { id: 'cam-hills-cafe', name: 'Cam Hills Cafe', lat: 8.465952, lng: 124.676660, address: null, facebook: fb('112541871353460'), googlePlaceId: 'ChIJh8Wvk1yN_zIRT1HvfnHyDLo' },
  { id: 'hulak-cafe', name: 'Hulak Cafe', address: 'Subida, South Diversion Road, Taguanao, Indahag', googlePlaceId: 'ChIJFxUk9FSN_zIRA8YGzRwvm28' },
  { id: 'romana-cafe', name: 'Skye 88 (formerly Romana Cafe)', lat: 8.422690, lng: 124.656930, approximate: true, address: 'Amaya View, Indahag', googlePlaceId: 'ChIJcd5BTm6N_zIRmTBE25Kuxz0' },
  { id: 'hugo-skye-lounge', name: 'Hugo Skye Lounge', lat: 8.423614, lng: 124.656082, approximate: true, address: 'Sierra del Oro, Indahag', facebook: fb('186516101403474'), googlePlaceId: 'ChIJy-4907GN_zIRFWWXk-ukWpM' },
  { id: 'mjn-farm-and-cafe', name: 'MJN Farm and Cafe', address: 'Zone 6, Baikingon', facebook: fb('mjnfarmandcafecdo'), googlePlaceId: 'ChIJgWR384uL_zIRoMiLGNbLDIo' },

  // Gusa, Cugman, Agusan, Puerto and Bugo
  { id: 'coastalbay-cafe', name: 'CoastalBay Cafe', address: 'Coastal Road, Purok 6, Gusa', facebook: fb('630690153455542'), googlePlaceId: 'ChIJ0XQzKQDz_zIRkeLNG4fAaIg' },
  { id: 'bai-coffee-shop', name: 'Bai coffee+shop', address: 'Zone 3, Cugman', googlePlaceId: 'ChIJO2urD13t_zIRkaDOGfNjjTo' },
  { id: 'brew-avenue-cafe', name: 'Brew Avenue Cafe', lat: 8.493012, lng: 124.743431, address: 'Zone 4 Sarat, Agusan', facebook: fb('105532464344110'), googlePlaceId: 'ChIJX_LaasDt_zIRXBHJdmKlxB0' },
  { id: 'pour-over-cafe', name: 'Pour Over Cafe', lat: 8.500678, lng: 124.750013, address: 'National Highway, Puerto', facebook: fb('368500796349140'), googlePlaceId: 'ChIJfeIfRgDt_zIRMfaNMe0oIK4' },
  { id: 'valeria-cafe', name: 'Valeria Cafe', address: 'Zone 1, Bugo', googlePlaceId: 'ChIJzbJNEADt_zIR_FklNDgjeLY' },
  { id: 'humblepress-coffee-roasters', name: 'Humblepress Coffee Roasters', lat: 8.507575, lng: 124.765077, address: 'Zone 6, Reyes Village', googlePlaceId: 'ChIJv4-uDF_t_zIRRPi9TP3ynHU' },

  // Added after a web and Facebook check on 29 Dec 2026
  { id: 'uncle-brew-macasandig', name: 'Uncle Brew', lat: 8.460418, lng: 124.642913, approximate: true, address: "Near St. Mary's School, Mandumol, Macasandig" },
  { id: 'viajero', name: 'Viajero Café', lat: 8.478867, lng: 124.648760, address: 'Domingo Velez Street', facebook: fb('208331365705538'), googlePlaceId: 'ChIJ66bMGgDz_zIRCBqNI4-jbNM' },
  { id: 'habit', name: 'Habit - More Than Coffee', lat: 8.475444, lng: 124.645573, address: 'Corrales Avenue', googlePlaceId: 'ChIJG5DNXwDz_zIRlAoLuCNMv3M' },
  { id: 'hi-beans', name: 'Hi-Beans Cafe', lat: 8.481456, lng: 124.647848, address: 'Corrales Avenue', facebook: fb('108907158392629'), googlePlaceId: 'ChIJFU-uk5Xz_zIRaRUkV54WgTo' },
  { id: 'rooftop', name: 'Rooftop Cafe', lat: 8.476208, lng: 124.643984, address: 'Hayes Street', googlePlaceId: 'ChIJ9WmgMADz_zIROope7Esr2ho' },
  { id: 'kuraw', name: 'Kúraw Coffee Shop', lat: 8.504790, lng: 124.639104, address: 'San Pedro Street, Capisnon, Kauswagan', facebook: fb('209998455539200'), googlePlaceId: 'ChIJ987ZGgDz_zIRyF4wJWjtQGA' },
  { id: 'coffee-sanctuary', name: 'The Coffee Sanctuary', address: 'Patag Driving Range, Camp Evangelista', facebook: fb('coffeesanctuary'), googlePlaceId: 'ChIJTTiPc_jz_zIRuzGKEWcDYz0' },
  { id: 'dunkin-puerto', name: "Dunkin' Puerto Drive-Thru", lat: 8.500296, lng: 124.749745, approximate: true, address: 'Puerto', facebook: fb('235619430246122'), googlePlaceId: 'ChIJqaaHfQDt_zIR1hHvK22JrMw' },
  { id: 'lark', name: 'The Lark Cafè', lat: 8.478884, lng: 124.648846, address: 'Domingo Velez and Aguinaldo', status: 'closed', googlePlaceId: 'ChIJD6KY7ybz_zIRglHVlVPkIv8' },
  { id: 'daves-beanery', name: 'Dave’s Beanery Cafe', lat: 8.492746, lng: 124.632527, approximate: true, address: null, status: 'closed', facebook: fb('219342478217341'), googlePlaceId: 'ChIJPTCXF97z_zIRKbbciy4z7no' },
]
