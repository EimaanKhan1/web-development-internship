/* Wayfarer sample data. Edit freely; every week's page reads from this file. */
window.DATA = {
  categories: ['Beaches', 'Mountains', 'Historical', 'Adventure', 'Cultural', 'Nature & Wildlife'],
  travelTypes: ['Adventure', 'Relaxation', 'Family', 'Cultural', 'Luxury', 'Budget'],
  budgets: ['Low', 'Medium', 'High'],
  activityCategories: ['Sightseeing', 'Food', 'Adventure', 'Shopping', 'Culture', 'Entertainment'],
  serviceCategories: ['Hotels', 'Transportation', 'Tour Packages', 'Activities', 'Restaurants'],

  destinations: [
    {
      id: 'hunza', name: 'Hunza Valley', country: 'Pakistan', location: 'Gilgit-Baltistan', category: 'Mountains',
      styles: ['Adventure', 'Cultural'], budget: 'Medium', dailyCost: 120, idealDays: 5, duration: '4–6 days',
      bestTime: 'April – October', rating: 4.8, popularity: 92, featured: true, scene: 'peaks',
      palette: ['#F8DDBE', '#E8A071', '#FBE9CB', '#8A6E62', '#2E4A41'],
      short: 'Apricot blossoms, glacier-fed rivers and forts perched above the Karakoram.',
      description: 'Hunza unfolds in terraces of apricot and walnut trees beneath some of the highest peaks on earth. Mornings begin with snow on Rakaposhi, afternoons with tea beside Attabad Lake, and evenings with stories in old stone villages.',
      highlights: ['Attabad Lake and its turquoise shoreline', 'Baltit Fort above the old town', 'Passu Cones and Batura glacier views', 'Apricot blossom season in April'],
      activities: ['Easy valley trekking', 'Jeep safari on the Karakoram Highway', 'Sunrise photography', 'Village homestay evenings']
    },
    {
      id: 'skardu', name: 'Skardu', country: 'Pakistan', location: 'Baltistan, Gilgit-Baltistan', category: 'Mountains',
      styles: ['Adventure', 'Relaxation'], budget: 'Medium', dailyCost: 135, idealDays: 6, duration: '5–7 days',
      bestTime: 'May – September', rating: 4.7, popularity: 88, featured: false, scene: 'peaks',
      palette: ['#F3E3CF', '#C98A6C', '#FFF1D6', '#5F7467', '#243E37'],
      short: 'Turquoise lakes, cold desert plains and the gateway to the great peaks.',
      description: 'Skardu is the launch point for expeditions to K2 and the Karakoram. Lower Kachura Lake mirrors the mountains, Deosai’s high plateau fills with wildflowers in summer, and the old fort watches over the Indus.',
      highlights: ['Lower Kachura Lake reflections', 'Deosai National Park wildflowers', 'Skardu Fort and the old bazaar', 'Day trip to Shigar Fort'],
      activities: ['Lake kayaking', 'Deosai plateau day tour', 'Base camp trekking', 'Local craft shopping']
    },
    {
      id: 'swat', name: 'Swat Valley', country: 'Pakistan', location: 'Khyber Pakhtunkhwa', category: 'Nature & Wildlife',
      styles: ['Family', 'Relaxation', 'Budget'], budget: 'Low', dailyCost: 65, idealDays: 4, duration: '3–5 days',
      bestTime: 'March – June', rating: 4.6, popularity: 80, featured: false, scene: 'hills',
      palette: ['#F2E6C9', '#B7C69A', '#FFF4D8', '#6C8A5F', '#2F4B34'],
      short: 'Rivers the colour of jade, pine-scented hillsides and gentle village life.',
      description: 'Swat is green, cool and easy to love. Families picnic along the river, quieter visitors wander the meadows of Malam Jabba, and nature lovers spot birds and wildflowers on the valley trails.',
      highlights: ['Swat River banks and picnic spots', 'Malam Jabba meadows and chairlift', 'Kalam’s pine forests', 'Budget-friendly guesthouses'],
      activities: ['Half-day river rafting', 'Chairlift ride at Malam Jabba', 'Birdwatching walks', 'Local bazaar food tour']
    },
    {
      id: 'maldives', name: 'Maldives Atolls', country: 'Maldives', location: 'Indian Ocean', category: 'Beaches',
      styles: ['Relaxation', 'Luxury'], budget: 'High', dailyCost: 420, idealDays: 5, duration: '4–7 days',
      bestTime: 'November – April', rating: 4.9, popularity: 95, featured: true, scene: 'sea',
      palette: ['#FCE7D2', '#F2B89A', '#FFF3DC', '#4F9AA0', '#1F5E68'],
      short: 'Overwater villas, lagoons so clear they look painted and sunsets that stop conversation.',
      description: 'Each atoll is a ring of sand and reef around a lagoon of impossible blue. Days move from snorkelling with reef fish to slow afternoons on a private deck. The dry season from November to April brings the calmest seas.',
      highlights: ['Overwater villas with lagoon access', 'House-reef snorkelling', 'Dolphin and manta watching', 'Sunset dhoni cruises'],
      activities: ['Snorkelling and diving', 'Sandbank picnics', 'Spa treatments', 'Sunset fishing trip']
    },
    {
      id: 'santorini', name: 'Santorini', country: 'Greece', location: 'Cyclades', category: 'Beaches',
      styles: ['Relaxation', 'Luxury', 'Cultural'], budget: 'High', dailyCost: 310, idealDays: 4, duration: '3–5 days',
      bestTime: 'April – October', rating: 4.8, popularity: 90, featured: true, scene: 'sea',
      palette: ['#FFF0E0', '#F6C9A5', '#FFFFFF', '#6D8EB0', '#1C3B5A'],
      short: 'Whitewashed caldera villages, black volcanic sand and the most famous sunset in Greece.',
      description: 'Santorini sits on the rim of a flooded volcano. Walk the cliff paths of Oia, swim at black-sand beaches, then taste volcanic-soil wines on a terrace as the caldera turns gold.',
      highlights: ['Oia sunset from the castle ruins', 'Red and black volcanic beaches', 'Caldera boat cruise', 'Assyrtiko wine tastings'],
      activities: ['Caldera sailing trip', 'Wine tour', 'Beach hopping', 'Sunset photo walk']
    },
    {
      id: 'bali', name: 'Ubud, Bali', country: 'Indonesia', location: 'Gianyar, Bali', category: 'Cultural',
      styles: ['Cultural', 'Family', 'Budget'], budget: 'Low', dailyCost: 85, idealDays: 5, duration: '4–6 days',
      bestTime: 'April – October', rating: 4.7, popularity: 89, featured: false, scene: 'hills',
      palette: ['#F9E3C7', '#9DBA8B', '#FFF2D2', '#4E7D57', '#264A33'],
      short: 'Rice terraces, temple offerings and the everyday rhythm of Balinese life.',
      description: 'Ubud is the island’s cultural heart. Terraces step down through Tegallalang, offerings appear on every doorstep, and evenings bring gamelan and Kecak performances in the old palace grounds.',
      highlights: ['Tegallalang rice terraces', 'Sacred Monkey Forest sanctuary', 'Traditional dance evenings', 'Cooking and craft workshops'],
      activities: ['Balinese cooking class', 'Temple visit with a local guide', 'Sunrise yoga', 'Painting and woodcarving studios']
    },
    {
      id: 'cappadocia', name: 'Cappadocia', country: 'Türkiye', location: 'Central Anatolia', category: 'Adventure',
      styles: ['Adventure', 'Cultural', 'Luxury'], budget: 'Medium', dailyCost: 190, idealDays: 4, duration: '3–5 days',
      bestTime: 'April – June, September – October', rating: 4.8, popularity: 91, featured: true, scene: 'cones',
      palette: ['#FBE1C6', '#F0A27A', '#FFF0CF', '#B9785A', '#7C4A3A'],
      short: 'Fairy chimneys, sunrise balloons and cave hotels carved into soft volcanic stone.',
      description: 'Ancient volcanic ash shaped Cappadocia into a landscape of spires and valleys. Rise above it at dawn in a hot-air balloon, walk the Ihlara valley, then sleep in a cave suite cut into the rock.',
      highlights: ['Sunrise hot-air balloon flights', 'Göreme Open-Air Museum', 'Underground cities such as Derinkuyu', 'Ihlara Valley walking trail'],
      activities: ['Hot-air balloon flight', 'ATV desert rides', 'Guided hiking', 'Pottery workshop']
    },
    {
      id: 'petra', name: 'Petra', country: 'Jordan', location: 'Ma’an Governorate', category: 'Historical',
      styles: ['Cultural', 'Adventure'], budget: 'Medium', dailyCost: 150, idealDays: 3, duration: '2–4 days',
      bestTime: 'March – May, September – November', rating: 4.7, popularity: 87, featured: false, scene: 'ruins',
      palette: ['#F7D9B8', '#D9925F', '#FFE9C4', '#B8795B', '#6E4A3C'],
      short: 'A rose-red city carved into cliffs by the Nabataeans two thousand years ago.',
      description: 'Walk the narrow Siq gorge until the Treasury appears framed in stone. Beyond it, tombs, theatres and temples are cut straight into the sandstone, most dramatic when the rock turns colour at dusk.',
      highlights: ['The Siq gorge and the Treasury', 'High Place of Sacrifice', 'The Monastery hike', 'Candlelit evening walks'],
      activities: ['Guided archaeology tour', 'Donkey ride to the Monastery', 'Candlelit Siq walk', 'Wadi Rum desert excursion']
    },
    {
      id: 'kyoto', name: 'Kyoto', country: 'Japan', location: 'Kansai', category: 'Historical',
      styles: ['Cultural', 'Luxury', 'Family'], budget: 'High', dailyCost: 260, idealDays: 4, duration: '3–5 days',
      bestTime: 'Late March – early April; November', rating: 4.8, popularity: 93, featured: false, scene: 'hills',
      palette: ['#FBE4E4', '#E79AA1', '#FFF2F2', '#9A6470', '#4B3140'],
      short: 'Temple gates, bamboo groves and tea houses where the old capital still lives.',
      description: 'For more than a thousand years Kyoto was Japan’s imperial capital, and its temples, gardens and wooden townhouses remain. Walk the vermilion torii at Fushimi Inari, then find quiet corners in Gion at dusk.',
      highlights: ['Fushimi Inari’s torii tunnels', 'Kinkaku-ji golden pavilion', 'Arashiyama bamboo grove', 'Kaiseki dining in Gion'],
      activities: ['Tea ceremony', 'Kimono walk through the old quarter', 'Kaiseki dinner', 'Early-morning temple visits']
    },
    {
      id: 'serengeti', name: 'Serengeti', country: 'Tanzania', location: 'Northern Tanzania', category: 'Nature & Wildlife',
      styles: ['Adventure', 'Family', 'Luxury'], budget: 'High', dailyCost: 480, idealDays: 5, duration: '4–6 days',
      bestTime: 'June – October', rating: 4.9, popularity: 94, featured: true, scene: 'plains',
      palette: ['#FBE6BF', '#EFA95E', '#FFF4D6', '#B38B4E', '#5B6A3A'],
      short: 'Endless grassland, the Big Five and the great migration moving across the plains.',
      description: 'The Serengeti holds one of the last great animal migrations on earth. Game drives at golden hour reveal lions, elephants and herds crossing open plains, and nights are spent in lodges under enormous skies.',
      highlights: ['Big Five game drives', 'Great Migration river crossings', 'Hot-air balloon safari at sunrise', 'Acacia-dotted plains and rocky kopjes'],
      activities: ['Full-day game drive', 'Balloon safari', 'Guided walking safari', 'Visit to a Maasai village']
    }
  ],

  services: [
    { id: 'svc-attabad-lodge', name: 'Attabad Lake Lodge', category: 'Hotels', destinationId: 'hunza', location: 'Attabad, Hunza', rating: 4.7, price: 85,
      description: 'Lakeside rooms with balconies facing the turquoise water, built in local stone and timber. A calm base for exploring the valley.',
      facilities: ['Lake-view balconies', 'Breakfast included', 'Heated rooms', 'Garden terrace', 'Airport pickup on request'],
      terms: 'Free cancellation up to 48 hours before arrival. A valid government ID is required at check-in.' },
    { id: 'svc-lagoon-villa', name: 'Lagoon Overwater Villa', category: 'Hotels', destinationId: 'maldives', location: 'Baa Atoll, Maldives', rating: 4.9, price: 420,
      description: 'A private deck above the lagoon with glass floor panels, daily snorkel gear and a dedicated butler.',
      facilities: ['Glass-floor lounge', 'Private sun deck', 'Daily snorkelling kit', '24-hour room service', 'Speedboat transfer'],
      terms: 'Non-refundable within 30 days of arrival. Child rates apply for guests under 12.' },
    { id: 'svc-caldera-suites', name: 'Caldera View Suites', category: 'Hotels', destinationId: 'santorini', location: 'Oia, Santorini', rating: 4.8, price: 260,
      description: 'Cave-style suites cut into the cliff, with plunge pools facing the caldera and sunsets from every terrace.',
      facilities: ['Plunge pool', 'Caldera-view terrace', 'Breakfast on the terrace', 'Airport transfers', 'Free bicycle hire'],
      terms: 'Two-night minimum in high season. Pool access is seasonal (April to October).' },
    { id: 'svc-ubud-retreat', name: 'Rice Terrace Retreat', category: 'Hotels', destinationId: 'bali', location: 'Tegallalang, Ubud', rating: 4.7, price: 110,
      description: 'Bamboo-roofed villas overlooking the rice fields, with a yoga pavilion and a fresh Balinese breakfast.',
      facilities: ['Villas with private garden', 'Yoga pavilion', 'Spa treatments', 'Free breakfast', 'Pool with terrace view'],
      terms: 'Check-in from 2 pm, check-out by 11 am. Temple dress code applies in shared areas.' },
    { id: 'svc-cave-suite', name: 'Stone Cave Suite', category: 'Hotels', destinationId: 'cappadocia', location: 'Göreme, Cappadocia', rating: 4.6, price: 190,
      description: 'A restored cave room with arched stone ceilings, a fireplace and a rooftop terrace for watching the balloons.',
      facilities: ['Rooftop terrace', 'Fireplace', 'Wi-Fi', 'Breakfast included', 'Balloon viewing'],
      terms: 'Some rooms are reached by stairs. Balloon flights are booked separately and depend on the weather.' },
    { id: 'svc-karakoram-4x4', name: 'Karakoram 4x4 Private Transfer', category: 'Transportation', destinationId: 'hunza', location: 'Karakoram Highway, Gilgit-Baltistan', rating: 4.6, price: 45,
      description: 'A private Land Cruiser with an experienced local driver for scenic transfers along the Karakoram Highway.',
      facilities: ['Air-conditioned 4x4', 'Experienced driver', 'Photo stops included', 'Water and snacks', 'Generous luggage space'],
      terms: 'Price per person for groups of four. Route and timing depend on road and weather conditions.' },
    { id: 'svc-atoll-speedboat', name: 'Atoll Speedboat Transfer', category: 'Transportation', destinationId: 'maldives', location: 'Malé to resort islands', rating: 4.7, price: 55,
      description: 'Fast, comfortable speedboat transfers from the airport to resort islands, with cool towels and a welcome drink.',
      facilities: ['Air-conditioned cabin', 'Life jackets', 'Welcome drink', 'Luggage handling'],
      terms: 'Schedules depend on sea conditions. Seaplane alternatives are available at extra cost.' },
    { id: 'svc-kyoto-pass', name: 'Kyoto Day Transit Pass', category: 'Transportation', destinationId: 'kyoto', location: 'Kyoto City, Japan', rating: 4.4, price: 25,
      description: 'Unlimited bus and subway rides across the city for one day, with a route map that links the main temples.',
      facilities: ['Unlimited city buses', 'Subway access', 'Route map', 'Digital pass'],
      terms: 'Valid for one calendar day. Not valid on private railway lines.' },
    { id: 'svc-hunza-tour', name: 'Hunza Discovery: 5-Day Guided Tour', category: 'Tour Packages', destinationId: 'hunza', location: 'Hunza Valley, Gilgit-Baltistan', rating: 4.9, price: 520,
      description: 'Five days of guided valley exploration: forts, lakes, glacier viewpoints and homestays with an English-speaking guide.',
      facilities: ['English-speaking guide', 'Homestay nights', 'All local transfers', 'Fort entry fees', 'Three meals a day'],
      terms: 'Group size 2 to 10. Full payment is due 14 days before departure. Travel insurance is strongly recommended.' },
    { id: 'svc-serengeti-safari', name: 'Serengeti 3-Day Safari Package', category: 'Tour Packages', destinationId: 'serengeti', location: 'Serengeti National Park, Tanzania', rating: 4.9, price: 1450,
      description: 'Three days of guided game drives in a 4x4, lodge stays and a naturalist who explains the migration as you go.',
      facilities: ['Private safari vehicle', 'Naturalist guide', 'Full-board lodge', 'Park entry fees', 'Picnic lunch in the bush'],
      terms: 'Park fees are included. Bring binoculars and neutral-coloured clothing. Subject to seasonal availability.' },
    { id: 'svc-petra-candle', name: 'Petra by Candlelight Walk', category: 'Activities', destinationId: 'petra', location: 'Petra Archaeological Park, Jordan', rating: 4.8, price: 45,
      description: 'An evening walk through the Siq lit by hundreds of candles, ending at the Treasury with traditional music.',
      facilities: ['Certified guide', 'Candles and lanterns', 'Hot tea on arrival', 'Evening music'],
      terms: 'Walks run on Monday, Wednesday and Thursday evenings. Wear sturdy shoes, as the route is uneven.' },
    { id: 'svc-cappadocia-balloon', name: 'Sunrise Hot-Air Balloon Flight', category: 'Activities', destinationId: 'cappadocia', location: 'Göreme Valley, Cappadocia', rating: 4.9, price: 210,
      description: 'A one-hour flight over the fairy chimneys as the sun rises, followed by a toast and a flight certificate.',
      facilities: ['Hotel pickup', 'One-hour flight', 'Celebration toast', 'Flight certificate'],
      terms: 'Flights depend on weather and are cancelled when winds are unsafe. Reschedule or refund is offered.' },
    { id: 'svc-swat-rafting', name: 'Swat River Rafting Half-Day', category: 'Activities', destinationId: 'swat', location: 'Swat River, Khyber Pakhtunkhwa', rating: 4.5, price: 38,
      description: 'Rapids in calm green water with trained guides, safety gear and a riverside lunch.',
      facilities: ['Helmet and life jacket', 'Trained rafting guides', 'Riverside lunch', 'Changing rooms'],
      terms: 'Minimum age 12. Swimming ability recommended. Trips run from March to June only.' },
    { id: 'svc-bali-cooking', name: 'Balinese Cooking Class', category: 'Activities', destinationId: 'bali', location: 'Ubud, Bali', rating: 4.7, price: 42,
      description: 'A market visit followed by hands-on cooking of satay, sambal and tropical desserts in a family kitchen.',
      facilities: ['Morning market visit', 'Hands-on cooking', 'Recipe booklet', 'Lunch included'],
      terms: 'Vegetarian options on request. Please share any allergies when booking.' },
    { id: 'svc-kaiseki-gion', name: 'Kaiseki Dinner in Gion', category: 'Restaurants', destinationId: 'kyoto', location: 'Gion, Kyoto', rating: 4.8, price: 120,
      description: 'A multi-course seasonal kaiseki dinner served in a traditional wooden townhouse with tatami seating.',
      facilities: ['Tatami private room', 'Seasonal multi-course menu', 'Sake pairing available', 'English menu'],
      terms: 'Smart-casual dress. Reservations must be confirmed 24 hours in advance.' },
    { id: 'svc-oia-sunset', name: 'Sunset Terrace Dinner, Oia', category: 'Restaurants', destinationId: 'santorini', location: 'Oia, Santorini', rating: 4.6, price: 75,
      description: 'Greek mezze and grilled seafood on a clifftop terrace, timed to the sunset over the caldera.',
      facilities: ['Caldera-view seating', 'Greek mezze', 'Local wine list', 'Sunset reservation'],
      terms: 'Reserve early for sunset tables. Smart-casual dress code.' },
    { id: 'svc-hunza-kitchen', name: 'Hunza Family Kitchen', category: 'Restaurants', destinationId: 'hunza', location: 'Karimabad, Hunza', rating: 4.5, price: 18,
      description: 'Home-style Hunza cooking: apricot dishes, fresh bread from the tandoor and butter tea by the window.',
      facilities: ['Local home-style menu', 'Vegetarian options', 'Apricot desserts', 'Takeaway available'],
      terms: 'Cash and card accepted. Open daily from noon until 9 pm.' }
  ],

  reviews: [
    { id: 'r1', item: 'hunza', name: 'Sana Qureshi', rating: 5, date: '2026-05-14', verified: true, helpful: 31,
      text: 'The lake in the morning was unreal. Our homestay family made us feel like family, not tourists. Go in April for the blossoms.' },
    { id: 'r2', item: 'hunza', name: 'Omar Siddiqui', rating: 4, date: '2026-07-02', verified: true, helpful: 18,
      text: 'Long drives on the Karakoram Highway, but every bend had a view. Pack warm layers, even for summer nights.' },
    { id: 'r3', item: 'hunza', name: 'Hira Malik', rating: 5, date: '2026-08-19', verified: false, helpful: 12,
      text: 'Baltit Fort at sunset, apricot tea and quiet villages. Perfect for slow travel.' },
    { id: 'r4', item: 'skardu', name: 'Bilal Hussain', rating: 4, date: '2026-06-09', verified: true, helpful: 9,
      text: 'Kachura Lake is stunning but the roads are rough. Worth every bumpy kilometre.' },
    { id: 'r5', item: 'maldives', name: 'Ayesha Khan', rating: 5, date: '2026-02-21', verified: true, helpful: 44,
      text: 'Snorkelling right outside the villa and turtles every morning. Our best holiday so far.' },
    { id: 'r6', item: 'maldives', name: 'Martin Löhr', rating: 5, date: '2026-03-03', verified: true, helpful: 27,
      text: 'The sunset dhoni cruise was the highlight. The staff remembered our names by day two.' },
    { id: 'r7', item: 'maldives', name: 'Zara Iqbal', rating: 3, date: '2026-03-28', verified: false, helpful: 14,
      text: 'Beautiful, but food is expensive. Plan your meals or the bill adds up fast.' },
    { id: 'r8', item: 'santorini', name: 'Nadia Farooq', rating: 5, date: '2026-09-11', verified: true, helpful: 22,
      text: 'Oia at sunset is exactly as pictured. Go early to get a table with a view.' },
    { id: 'r9', item: 'santorini', name: 'George Mavros', rating: 4, date: '2026-08-06', verified: false, helpful: 8,
      text: 'The beaches are small but gorgeous. Crowded in the afternoons, so start early.' },
    { id: 'r10', item: 'bali', name: 'Maya Lim', rating: 5, date: '2026-07-22', verified: true, helpful: 17,
      text: 'Tegallalang terraces at dawn, a cooking class and a dance performance. Ubud has it all.' },
    { id: 'r11', item: 'cappadocia', name: 'Rafia Ansari', rating: 5, date: '2026-10-05', verified: true, helpful: 29,
      text: 'Floating over the valleys at sunrise felt like a dream. Book the first flight of the week.' },
    { id: 'r12', item: 'cappadocia', name: 'Kenji Mori', rating: 4, date: '2026-05-30', verified: true, helpful: 11,
      text: 'The cave hotel was cosy. Balloons get cancelled in wind, so keep a spare day.' },
    { id: 'r13', item: 'petra', name: 'Imran Sheikh', rating: 5, date: '2026-04-18', verified: true, helpful: 16,
      text: 'The Treasury in morning light made me forget the heat. Hire a guide for the stories.' },
    { id: 'r14', item: 'kyoto', name: 'Fatima Noor', rating: 5, date: '2026-04-04', verified: false, helpful: 21,
      text: 'Fushimi Inari at six in the morning had almost nobody there. Magical.' },
    { id: 'r15', item: 'kyoto', name: 'Leo Carter', rating: 4, date: '2026-11-12', verified: true, helpful: 7,
      text: 'The Gion dinner was a memory for life. The city is crowded in cherry season, though.' },
    { id: 'r16', item: 'serengeti', name: 'Aisha Bello', rating: 5, date: '2026-09-27', verified: true, helpful: 34,
      text: 'We saw lions on the first morning drive. Our guides were incredibly knowledgeable.' },
    { id: 'r17', item: 'serengeti', name: 'Daniel Osei', rating: 5, date: '2026-08-30', verified: true, helpful: 19,
      text: 'A sunrise balloon safari and breakfast on the plains. Worth the splurge.' },
    { id: 'r18', item: 'svc-attabad-lodge', name: 'Usman Tariq', rating: 5, date: '2026-06-01', verified: true, helpful: 10,
      text: 'Room balcony facing the lake and a warm breakfast. The staff were excellent.' },
    { id: 'r19', item: 'svc-attabad-lodge', name: 'Ruth Abel', rating: 4, date: '2026-07-15', verified: false, helpful: 6,
      text: 'Clean and beautifully located. Wi-Fi is weak, so enjoy the views instead.' },
    { id: 'r20', item: 'svc-lagoon-villa', name: 'Hamza Qureshi', rating: 5, date: '2026-03-14', verified: true, helpful: 25,
      text: 'Glass floor, butler service and endless blue. Worth every cent.' },
    { id: 'r21', item: 'svc-cappadocia-balloon', name: 'Lina Haddad', rating: 5, date: '2026-10-12', verified: true, helpful: 13,
      text: 'The pilot was calm and funny, and the valley looked like another planet.' },
    { id: 'r22', item: 'svc-hunza-tour', name: 'Priya Nair', rating: 5, date: '2026-08-25', verified: true, helpful: 15,
      text: 'Our guide knew every village and family. The homestays were the best part.' },
    { id: 'r23', item: 'svc-karakoram-4x4', name: 'Tariq Mehmood', rating: 4, date: '2026-06-20', verified: true, helpful: 5,
      text: 'The driver was careful and patient at every stop. Long, but beautiful.' },
    { id: 'r24', item: 'svc-kaiseki-gion', name: 'Chloe Martin', rating: 5, date: '2026-11-02', verified: true, helpful: 9,
      text: 'Every course was a small work of art. Ask for a tatami room.' }
  ]
};

/* Derived fields: services inherit their destination's look and each item gets a kind. */
(function () {
  const D = window.DATA;
  const PHOTOS = {
    "hunza": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Hunza_Valley_HDR.jpg/960px-Hunza_Valley_HDR.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Attabad_Lake%2C_Hunza_Pakistan.jpg/960px-Attabad_Lake%2C_Hunza_Pakistan.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Baltit_Fort%2C_Karimabad%2C_Hunza%2C_Gilgit_Baltistan.jpg/960px-Baltit_Fort%2C_Karimabad%2C_Hunza%2C_Gilgit_Baltistan.jpg"
    ],
    "skardu": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Shangrila%2C_Lower_Kachura_Lake.jpg/960px-Shangrila%2C_Lower_Kachura_Lake.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Upper_kachura_lake%2C_skardu%2C_baltistan.jpg/960px-Upper_kachura_lake%2C_skardu%2C_baltistan.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Sheoser_lake_deosai_national_park.jpg/960px-Sheoser_lake_deosai_national_park.jpg"
    ],
    "swat": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Kalam%2C_Swat_%28Pakistan%29.jpg/960px-Kalam%2C_Swat_%28Pakistan%29.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kalam_in_Swat_Pakistan_G.jpg/960px-Kalam_in_Swat_Pakistan_G.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/River_Swat_Pakistan_3.jpg/960px-River_Swat_Pakistan_3.jpg"
    ],
    "maldives": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Diamonds_Thudufushi_Beach_and_Water_Villas%2C_May_2017_-08.jpg/960px-Diamonds_Thudufushi_Beach_and_Water_Villas%2C_May_2017_-08.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Bathala_%28Maldives%29_8.JPG/960px-Bathala_%28Maldives%29_8.JPG",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Baa_atoll_islands.JPG/960px-Baa_atoll_islands.JPG"
    ],
    "santorini": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Oia_Santorini_2023.jpg/960px-Oia_Santorini_2023.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Santorin_%28GR%29%2C_Ia_--_2017_--_2698.jpg/960px-Santorin_%28GR%29%2C_Ia_--_2017_--_2698.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Oia_dal_battello_al_tramonto_-_Santorini_-_Grecia_-_agosto_2018.jpg/960px-Oia_dal_battello_al_tramonto_-_Santorini_-_Grecia_-_agosto_2018.jpg"
    ],
    "bali": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Rice_fields_at_Jatiluwih._Bali%2C_Indonesia.JPG/960px-Rice_fields_at_Jatiluwih._Bali%2C_Indonesia.JPG",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Rejang_Adat.jpg/960px-Rejang_Adat.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Pura_Bratan_Bali.jpg/960px-Pura_Bratan_Bali.jpg"
    ],
    "cappadocia": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Cappadociasunrise.jpg/960px-Cappadociasunrise.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Cappadocia_camini_delle_fate.jpg/960px-Cappadocia_camini_delle_fate.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Uchisar_Castle.jpg/960px-Uchisar_Castle.jpg"
    ],
    "petra": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Al_khazneh.jpg/960px-Al_khazneh.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Petra_Siq%2C_entrance_to_the_ancient_Nabatean_city_of_Petra%2C_Jordan.jpg/960px-Petra_Siq%2C_entrance_to_the_ancient_Nabatean_city_of_Petra%2C_Jordan.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/960px-Al_Deir_Petra.JPG"
    ],
    "kyoto": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Fushimi-Inari-Shrine-Senbon-Torii-2018-Luka-Peternel.jpg/960px-Fushimi-Inari-Shrine-Senbon-Torii-2018-Luka-Peternel.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Kinkaku-ji_temple_in_Kyoto.jpg/960px-Kinkaku-ji_temple_in_Kyoto.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/2021_Sagano_Bamboo_forest_in_Arashiyama%2C_Kyoto%2C_Japan.jpg/960px-2021_Sagano_Bamboo_forest_in_Arashiyama%2C_Kyoto%2C_Japan.jpg"
    ],
    "serengeti": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Serengeti-Landscape-2012.JPG/960px-Serengeti-Landscape-2012.JPG",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Lion_Serengeti.JPG/960px-Lion_Serengeti.JPG",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Wildebeest_Jumping_Into_the_Mara_River.jpg/960px-Wildebeest_Jumping_Into_the_Mara_River.jpg"
    ]
};
  /* Photographs are loaded from Wikimedia Commons (see credits.html for authors and licenses). */
  D.destinations.forEach((d) => {
    d.kind = 'destination';
    d.photos = PHOTOS[d.id] || [];
  });
  const seen = {};
  D.services.forEach((s) => {
    const d = D.destinations.find((x) => x.id === s.destinationId);
    s.kind = 'service';
    s.scene = d ? d.scene : 'hills';
    s.palette = d ? d.palette : ['#F4EEE3', '#D9C7A8', '#E7B37E', '#8A7A67', '#2E4A41'];
    s.country = d ? d.country : '';
    if (d) {
      /* Services at the same place start on different photos so cards do not all look alike. */
      seen[d.id] = (seen[d.id] || 0) + 1;
      s.photos = d.photos;
      s.photoOffset = seen[d.id] - 1;
    }
  });
  D.findItem = (id) => D.destinations.find((d) => d.id === id) || D.services.find((s) => s.id === id) || null;
})();
