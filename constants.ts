import { TourLocation } from './types';

// Curated heritage destinations. Each has a real-world geofence so the guide
// only unlocks when the visitor's device is physically inside the zone.
export const TOUR_LOCATIONS: TourLocation[] = [
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    city: 'Agra',
    region: 'Uttar Pradesh',
    emoji: '🕌',
    category: 'Monument',
    center: { lat: 27.1751, lng: 78.0421 },
    radiusMeters: 600,
    tagline: 'A teardrop of marble on the cheek of time',
    summary:
      'The 17th-century ivory-white marble mausoleum built by Shah Jahan for Mumtaz Mahal, and a UNESCO World Heritage Site.',
    narration:
      "Welcome to the Taj Mahal, and namaste. I am Shravya, your guide. You are standing before one of the seven wonders of the world. Commissioned in 1632 by the Mughal emperor Shah Jahan, this ivory-white marble mausoleum was built to house the tomb of his beloved wife, Mumtaz Mahal. Look closely at the marble — it seems to change colour through the day, blushing pink at dawn, glowing white at noon, and turning golden under the moon. More than twenty thousand artisans and a thousand elephants laboured for over two decades to raise this monument to love. Notice how perfectly symmetrical everything is; the only asymmetry in the entire complex is the tomb of Shah Jahan himself, placed beside his queen. As you walk the charbagh gardens, imagine the reflection of the dome shimmering in the long central pool. Take a breath, and let the silence of eternal devotion surround you.",
    facts: [
      'Built between 1632 and 1653 CE.',
      'Changes apparent colour with the light through the day.',
      'A UNESCO World Heritage Site since 1983.',
    ],
    hasAnimation: true,
    animation: 'taj',
    gradient: 'from-rose-200 via-amber-100 to-sky-200',
    accent: 'text-rose-600',
  },
  {
    id: 'gateway-of-india',
    name: 'Gateway of India',
    city: 'Mumbai',
    region: 'Maharashtra',
    emoji: '⛵',
    category: 'Monument',
    center: { lat: 18.922, lng: 72.8347 },
    radiusMeters: 400,
    tagline: 'The grand arch where the sea meets the city',
    summary:
      'An arch-monument built in the early 20th century on the Mumbai waterfront, overlooking the Arabian Sea.',
    narration:
      "Namaste, and welcome to the Gateway of India. I am Shravya, your guide by the sea. This magnificent basalt arch rises twenty-six metres above the Arabian Sea, completed in 1924 in the Indo-Saracenic style. It was built to commemorate the landing of King George the Fifth, but history gave it a very different meaning. In 1948, the last British troops departed India by passing through this very arch — so it became a symbol of both arrival and farewell. Feel the salt breeze on your face and listen to the gulls overhead. Ferries set out from these steps toward the Elephanta Caves. In the evening, the arch glows against the sunset while street vendors, photographers, and families fill the plaza. You are standing at the doorway of Mumbai — the city that never sleeps.",
    facts: [
      'Completed in 1924 in the Indo-Saracenic style.',
      'The last British troops left India through this arch in 1948.',
      'Gateway to ferries bound for the Elephanta Caves.',
    ],
    hasAnimation: true,
    animation: 'sea',
    gradient: 'from-sky-300 via-cyan-200 to-blue-300',
    accent: 'text-cyan-700',
  },
  {
    id: 'qutub-minar',
    name: 'Qutub Minar',
    city: 'Delhi',
    region: 'Delhi',
    emoji: '🗼',
    category: 'Monument',
    center: { lat: 28.5245, lng: 77.1855 },
    radiusMeters: 350,
    tagline: 'The soaring victory tower of red sandstone',
    summary:
      'A 73-metre tapering minaret from the 12th century, the tallest brick minaret in the world.',
    narration:
      "Welcome, traveller, to the Qutub Minar. I am Shravya. Tilt your head back and follow this tower of red sandstone as it climbs seventy-three metres into the Delhi sky — the tallest brick minaret on earth. Its construction began in 1193 under Qutb-ud-din Aibak, and successive rulers added storey upon storey, each ringed with balconies and inscribed with verses from the Quran and the chronicles of its builders. Around you lies the Qutub complex, home to the mysterious Iron Pillar of Delhi, which has resisted rust for over sixteen hundred years — a marvel of ancient metallurgy. As you circle the tower, run your eyes over the intricate fluting and the bands of calligraphy. Each ridge tells a story of empires that rose and fell on this very ground.",
    facts: [
      'Construction began in 1193 CE.',
      'The tallest brick minaret in the world at 73 metres.',
      'The nearby Iron Pillar has resisted rust for 1,600+ years.',
    ],
    hasAnimation: true,
    animation: 'tower',
    gradient: 'from-orange-300 via-amber-200 to-yellow-200',
    accent: 'text-orange-700',
  },
  {
    id: 'hampi',
    name: 'Hampi',
    city: 'Hampi',
    region: 'Karnataka',
    emoji: '🛕',
    category: 'Heritage',
    center: { lat: 15.335, lng: 76.46 },
    radiusMeters: 1200,
    tagline: 'The boulder-strewn capital of a lost empire',
    summary:
      'The ruins of Vijayanagara, once one of the richest cities in the world, scattered among giant granite boulders.',
    narration:
      "Namaste, and welcome to Hampi. I am Shravya, your guide across this open-air museum of stone. Five centuries ago, this was Vijayanagara — the City of Victory — capital of one of the mightiest empires India has ever seen, and by some accounts the second-largest city in the world. Today its temples, bazaars, and royal enclosures lie scattered across a surreal landscape of giant granite boulders, as if the gods had been playing with marbles. Before you may stand the Vittala Temple, with its famous stone chariot and musical pillars that ring like bells when tapped. Wander the ancient market streets where diamonds were once sold by the roadside. Climb a boulder at sunset and watch the Tungabhadra river wind through a golden valley. Every rock here whispers of splendour that time could not entirely erase.",
    facts: [
      'Capital of the Vijayanagara Empire, at its height in the 1500s.',
      'A UNESCO World Heritage Site of temples and ruins.',
      'Famous for the stone chariot and musical pillars of Vittala Temple.',
    ],
    hasAnimation: true,
    animation: 'ruins',
    gradient: 'from-amber-300 via-orange-200 to-rose-200',
    accent: 'text-amber-700',
  },
  {
    id: 'mysore-palace',
    name: 'Mysore Palace',
    city: 'Mysuru',
    region: 'Karnataka',
    emoji: '🏰',
    category: 'Palace',
    center: { lat: 12.3052, lng: 76.6552 },
    radiusMeters: 500,
    tagline: 'A palace that wears a hundred thousand lights',
    summary:
      'The opulent seat of the Wadiyar dynasty, illuminated by nearly 100,000 bulbs on festival nights.',
    narration:
      "Welcome to the Mysore Palace, and a warm namaste. I am Shravya. Before you stands the residence of the Wadiyar kings, a dazzling blend of Hindu, Muslim, Rajput, and Gothic styles, completed in 1912. Step inside to find stained-glass ceilings, carved rosewood doors inlaid with ivory, and the legendary golden throne brought out only during the Dasara festival. But the true magic comes at dusk. On Sunday evenings and during Dasara, nearly one hundred thousand light bulbs trace every dome, arch, and contour of the palace, turning it into a glowing jewel against the night sky. Listen for the trumpeting of ceremonial elephants during the grand Dasara procession, a tradition that has continued for centuries. You are standing in the heart of royal Karnataka.",
    facts: [
      'Present palace completed in 1912 for the Wadiyar dynasty.',
      'Illuminated by nearly 100,000 bulbs on Sundays and during Dasara.',
      'Centre of the world-famous Mysore Dasara celebrations.',
    ],
    hasAnimation: true,
    animation: 'palace',
    gradient: 'from-fuchsia-300 via-purple-200 to-indigo-300',
    accent: 'text-fuchsia-700',
  },
  {
    id: 'charminar',
    name: 'Charminar',
    city: 'Hyderabad',
    region: 'Telangana',
    emoji: '🕌',
    category: 'Fort',
    center: { lat: 17.3616, lng: 78.4747 },
    radiusMeters: 350,
    tagline: 'Four minarets guarding the old city',
    summary:
      'The iconic 1591 monument and mosque with four grand arches, the beating heart of old Hyderabad.',
    narration:
      "Namaste, and welcome to the Charminar. I am Shravya, your guide through the old city of Hyderabad. This grand square monument, whose name means simply 'Four Minarets', was built in 1591 by Sultan Muhammad Quli Qutb Shah — some say to mark the end of a deadly plague, others to found a new capital. Four soaring arches face the four cardinal directions, and above them rise four intricate minarets, each with a winding staircase of nearly one hundred fifty steps. On the upper floor hides one of the oldest mosques in the city. Around you swirls the famous Laad Bazaar, glittering with bangles, pearls, and the aroma of Hyderabadi biryani. Stand beneath the central arch, look up at the delicate stucco work, and feel four centuries of a living city humming all around you.",
    facts: [
      'Built in 1591 by Muhammad Quli Qutb Shah.',
      "Its name means 'Four Minarets' in Urdu and Persian.",
      'Surrounded by the historic Laad Bazaar, famous for bangles and pearls.',
    ],
    hasAnimation: true,
    animation: 'fort',
    gradient: 'from-emerald-300 via-teal-200 to-cyan-200',
    accent: 'text-emerald-700',
  },
];

// A friendly opening line spoken by the guide on the welcome screen.
export const WELCOME_NARRATION =
  "Namaste! I am Shravya, your AI travel companion. Explore the map below. When your device steps inside a heritage zone, that location's guide unlocks — with an immersive audio tour and an animated view of the wonder before you. Safe travels!";
