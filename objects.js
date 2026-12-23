(() => {
  const OBJECT_ART = {
    dorayaki: {
      label: "Dorayaki",
      svg: `
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="64" rx="38" ry="18" fill="#c77b30" stroke="#4a280a" stroke-width="3"/>
          <ellipse cx="50" cy="54" rx="36" ry="12" fill="#5c2320" stroke="#3a120f" stroke-width="2.5"/>
          <ellipse cx="50" cy="44" rx="38" ry="20" fill="#e59a45" stroke="#4a280a" stroke-width="3"/>
          <ellipse cx="42" cy="37" rx="14" ry="5" fill="#f7be76" opacity="0.7"/>
        </svg>`
    },
    mug: {
      label: "Coffee Mug",
      svg: `
        <svg viewBox="0 0 100 100">
          <path d="M68 42 h12 a10 12 0 0 1 0 24 h-12" fill="none" stroke="#173a54" stroke-width="6" stroke-linecap="round"/>
          <path d="M68 42 h12 a10 12 0 0 1 0 24 h-12" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="24" y="34" width="46" height="46" rx="10" fill="#009fe3" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="47" cy="34" rx="23" ry="6" fill="#6f4e37" stroke="#173a54" stroke-width="3"/>
          <path d="M36 22 q4 -6 0 -12 M48 20 q4 -6 0 -12 M58 22 q4 -6 0 -12" fill="none" stroke="#90caf9" stroke-width="3" stroke-linecap="round"/>
        </svg>`
    },
    clock: {
      label: "Alarm Clock",
      svg: `
        <svg viewBox="0 0 100 100">
          <circle cx="26" cy="26" r="12" fill="#ffd166" stroke="#173a54" stroke-width="3"/>
          <circle cx="74" cy="26" r="12" fill="#ffd166" stroke="#173a54" stroke-width="3"/>
          <line x1="32" y1="80" x2="24" y2="90" stroke="#173a54" stroke-width="5" stroke-linecap="round"/>
          <line x1="68" y1="80" x2="76" y2="90" stroke="#173a54" stroke-width="5" stroke-linecap="round"/>
          <circle cx="50" cy="54" r="32" fill="#e63946" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="54" r="24" fill="#ffffff" stroke="#173a54" stroke-width="2.5"/>
          <line x1="50" y1="54" x2="50" y2="38" stroke="#173a54" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="50" y1="54" x2="64" y2="54" stroke="#e63946" stroke-width="3" stroke-linecap="round"/>
          <circle cx="50" cy="54" r="3.5" fill="#173a54"/>
        </svg>`
    },
    car: {
      label: "Toy Car",
      svg: `
        <svg viewBox="0 0 100 100">
          <path d="M18 54 L28 34 H66 L78 54 Z" fill="#4cc9f0" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <rect x="10" y="52" width="80" height="22" rx="9" fill="#e63946" stroke="#173a54" stroke-width="3"/>
          <rect x="32" y="38" width="14" height="12" rx="2" fill="#e0f7ff" stroke="#173a54" stroke-width="2"/>
          <rect x="50" y="38" width="14" height="12" rx="2" fill="#e0f7ff" stroke="#173a54" stroke-width="2"/>
          <circle cx="28" cy="76" r="10" fill="#2b2d42" stroke="#173a54" stroke-width="3"/>
          <circle cx="28" cy="76" r="4" fill="#edf2f4"/>
          <circle cx="72" cy="76" r="10" fill="#2b2d42" stroke="#173a54" stroke-width="3"/>
          <circle cx="72" cy="76" r="4" fill="#edf2f4"/>
        </svg>`
    },
    cactus: {
      label: "Potted Cactus",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="42" y="20" width="16" height="44" rx="8" fill="#2ec4b6" stroke="#134e4a" stroke-width="3"/>
          <path d="M42 42 H30 V30" fill="none" stroke="#2ec4b6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M42 42 H30 V30" fill="none" stroke="#134e4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M58 46 H70 V34" fill="none" stroke="#2ec4b6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M58 46 H70 V34" fill="none" stroke="#134e4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="50" cy="18" r="5" fill="#ff6b9d" stroke="#134e4a" stroke-width="2"/>
          <polygon points="30,62 70,62 64,88 36,88" fill="#e07a5f" stroke="#5e2b1d" stroke-width="3" stroke-linejoin="round"/>
          <rect x="27" y="58" width="46" height="8" rx="3" fill="#f29e74" stroke="#5e2b1d" stroke-width="3"/>
        </svg>`
    },
    book: {
      label: "Book",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="22" y="18" width="56" height="66" rx="6" fill="#3a86ff" stroke="#173a54" stroke-width="3"/>
          <rect x="22" y="18" width="12" height="66" rx="4" fill="#1d4ed8" stroke="#173a54" stroke-width="3"/>
          <rect x="40" y="28" width="30" height="16" rx="3" fill="#ffd166" stroke="#173a54" stroke-width="2"/>
          <line x1="40" y1="54" x2="68" y2="54" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
          <line x1="40" y1="64" x2="62" y2="64" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        </svg>`
    },
    rocket: {
      label: "Rocket",
      svg: `
        <svg viewBox="0 0 100 100">
          <path d="M40 72 L24 84 L32 60 Z" fill="#e63946" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <path d="M60 72 L76 84 L68 60 Z" fill="#e63946" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <path d="M50 10 C68 28 68 58 62 74 H38 C32 58 32 28 50 10 Z" fill="#ffffff" stroke="#173a54" stroke-width="3"/>
          <path d="M50 10 C59 19 63 29 64 34 H36 C37 29 41 19 50 10 Z" fill="#e63946" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="48" r="10" fill="#5ce1ff" stroke="#173a54" stroke-width="3"/>
          <polygon points="44,74 56,74 50,92" fill="#ffd166" stroke="#f77f00" stroke-width="2"/>
        </svg>`
    },
    cat: {
      label: "Cat",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="24,42 26,16 44,30" fill="#ff9f43" stroke="#4a280a" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="76,42 74,16 56,30" fill="#ff9f43" stroke="#4a280a" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="50" cy="56" rx="30" ry="26" fill="#ffbe76" stroke="#4a280a" stroke-width="3"/>
          <circle cx="38" cy="52" r="4" fill="#173a54"/>
          <circle cx="62" cy="52" r="4" fill="#173a54"/>
          <polygon points="46,60 54,60 50,65" fill="#ff6b9d"/>
          <path d="M42 68 q4 4 8 0 q4 4 8 0" fill="none" stroke="#4a280a" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="16" y1="56" x2="32" y2="58" stroke="#4a280a" stroke-width="2" stroke-linecap="round"/>
          <line x1="16" y1="64" x2="32" y2="63" stroke="#4a280a" stroke-width="2" stroke-linecap="round"/>
          <line x1="84" y1="56" x2="68" y2="58" stroke="#4a280a" stroke-width="2" stroke-linecap="round"/>
          <line x1="84" y1="64" x2="68" y2="63" stroke="#4a280a" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },
    bicycle: {
      label: "Bicycle",
      svg: `
        <svg viewBox="0 0 100 100">
          <circle cx="24" cy="68" r="16" fill="none" stroke="#173a54" stroke-width="5"/>
          <circle cx="76" cy="68" r="16" fill="none" stroke="#173a54" stroke-width="5"/>
          <polyline points="24,68 44,44 66,44 76,68" fill="none" stroke="#009fe3" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          <line x1="44" y1="44" x2="48" y2="68" stroke="#009fe3" stroke-width="5" stroke-linecap="round"/>
          <line x1="24" y1="68" x2="48" y2="68" stroke="#009fe3" stroke-width="5" stroke-linecap="round"/>
          <line x1="62" y1="36" x2="72" y2="36" stroke="#e63946" stroke-width="5" stroke-linecap="round"/>
          <line x1="38" y1="38" x2="48" y2="38" stroke="#173a54" stroke-width="5" stroke-linecap="round"/>
        </svg>`
    },
    airplane: {
      label: "Airplane",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="44,42 18,18 32,18 60,42" fill="#90e0ef" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="44,58 18,82 32,82 60,58" fill="#90e0ef" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <path d="M16 50 C16 42 64 38 86 50 C64 62 16 58 16 50 Z" fill="#ffffff" stroke="#173a54" stroke-width="3"/>
          <circle cx="62" cy="50" r="4" fill="#009fe3"/>
          <circle cx="50" cy="50" r="4" fill="#009fe3"/>
          <circle cx="38" cy="50" r="4" fill="#009fe3"/>
        </svg>`
    },
    robot: {
      label: "Robot",
      svg: `
        <svg viewBox="0 0 100 100">
          <line x1="50" y1="14" x2="50" y2="26" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="12" r="5" fill="#ffd166" stroke="#173a54" stroke-width="2.5"/>
          <rect x="26" y="26" width="48" height="36" rx="10" fill="#a8dadc" stroke="#173a54" stroke-width="3"/>
          <circle cx="39" cy="42" r="5" fill="#173a54"/>
          <circle cx="61" cy="42" r="5" fill="#173a54"/>
          <rect x="38" y="52" width="24" height="5" rx="2" fill="#e63946"/>
          <rect x="30" y="64" width="40" height="24" rx="6" fill="#457b9d" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="76" r="5" fill="#5ce1ff"/>
        </svg>`
    },
    guitar: {
      label: "Guitar",
      svg: `
        <svg viewBox="0 0 100 100">
          <line x1="58" y1="44" x2="82" y2="20" stroke="#6d4c41" stroke-width="8" stroke-linecap="round"/>
          <circle cx="84" cy="18" r="7" fill="#4e342e" stroke="#173a54" stroke-width="2.5"/>
          <circle cx="36" cy="64" r="22" fill="#f4a261" stroke="#4a280a" stroke-width="3"/>
          <circle cx="50" cy="50" r="14" fill="#f4a261" stroke="#4a280a" stroke-width="3"/>
          <circle cx="42" cy="58" r="7" fill="#4a280a"/>
          <line x1="28" y1="72" x2="36" y2="64" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        </svg>`
    },
    castle: {
      label: "Castle",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="18" y="42" width="16" height="44" fill="#cbd5e1" stroke="#173a54" stroke-width="3"/>
          <rect x="66" y="42" width="16" height="44" fill="#cbd5e1" stroke="#173a54" stroke-width="3"/>
          <rect x="34" y="48" width="32" height="38" fill="#e2e8f0" stroke="#173a54" stroke-width="3"/>
          <polygon points="15,42 26,20 37,42" fill="#e63946" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="63,42 74,20 85,42" fill="#e63946" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="40,48 50,24 60,48" fill="#009fe3" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <path d="M43 86 V68 a7 7 0 0 1 14 0 V86 Z" fill="#8d5524" stroke="#173a54" stroke-width="2.5"/>
        </svg>`
    },
    butterfly: {
      label: "Butterfly",
      svg: `
        <svg viewBox="0 0 100 100">
          <ellipse cx="32" cy="38" rx="18" ry="16" fill="#ff6b9d" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="68" cy="38" rx="18" ry="16" fill="#ff6b9d" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="34" cy="64" rx="14" ry="14" fill="#ffd166" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="66" cy="64" rx="14" ry="14" fill="#ffd166" stroke="#173a54" stroke-width="3"/>
          <rect x="46" y="28" width="8" height="48" rx="4" fill="#173a54"/>
          <path d="M48 28 Q40 14 34 16 M52 28 Q60 14 66 16" fill="none" stroke="#173a54" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`
    },
    pizza: {
      label: "Pizza",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="50,16 84,78 16,78" fill="#ffd166" stroke="#8c5a00" stroke-width="3" stroke-linejoin="round"/>
          <path d="M16 74 Q50 88 84 74" fill="none" stroke="#d48c46" stroke-width="10" stroke-linecap="round"/>
          <circle cx="50" cy="44" r="6" fill="#e63946"/>
          <circle cx="39" cy="62" r="6" fill="#e63946"/>
          <circle cx="60" cy="64" r="6" fill="#e63946"/>
        </svg>`
    },
    icecream: {
      label: "Ice Cream",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="34,52 66,52 50,90" fill="#e59a45" stroke="#6b3e11" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="40" cy="44" r="14" fill="#ff8fab" stroke="#173a54" stroke-width="3"/>
          <circle cx="60" cy="44" r="14" fill="#80ed99" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="28" r="15" fill="#fff1a8" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="12" r="5" fill="#e63946"/>
        </svg>`
    },
    doraemon: {
      label: "Doraemon",
      svg: `
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="36" fill="#009fe3" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="50" cy="56" rx="28" ry="25" fill="#ffffff" stroke="#173a54" stroke-width="2.5"/>
          <ellipse cx="42" cy="34" rx="7" ry="9" fill="#ffffff" stroke="#173a54" stroke-width="2.5"/>
          <ellipse cx="58" cy="34" rx="7" ry="9" fill="#ffffff" stroke="#173a54" stroke-width="2.5"/>
          <circle cx="44" cy="35" r="2.5" fill="#173a54"/>
          <circle cx="56" cy="35" r="2.5" fill="#173a54"/>
          <circle cx="50" cy="44" r="5.5" fill="#e63946" stroke="#173a54" stroke-width="2"/>
          <line x1="50" y1="50" x2="50" y2="66" stroke="#173a54" stroke-width="2.5"/>
          <path d="M34 62 Q50 76 66 62" fill="none" stroke="#173a54" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="26" y="79" width="48" height="7" rx="3.5" fill="#e63946" stroke="#173a54" stroke-width="2"/>
          <circle cx="50" cy="84" r="6" fill="#ffd166" stroke="#8c5a00" stroke-width="2"/>
        </svg>`
    },
    anywhere_door: {
      label: "Anywhere Door",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="26" y="14" width="48" height="74" rx="3" fill="#ff7eb6" stroke="#7a1c4b" stroke-width="3"/>
          <rect x="33" y="21" width="34" height="28" rx="2" fill="#ffa6ce" stroke="#7a1c4b" stroke-width="2"/>
          <rect x="33" y="54" width="34" height="26" rx="2" fill="#ffa6ce" stroke="#7a1c4b" stroke-width="2"/>
          <circle cx="64" cy="51" r="4" fill="#ffd166" stroke="#7a1c4b" stroke-width="2"/>
        </svg>`
    },
    tree: {
      label: "Tree",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="43" y="56" width="14" height="32" rx="3" fill="#8d5524" stroke="#4a280a" stroke-width="3"/>
          <circle cx="50" cy="40" r="22" fill="#2ec4b6" stroke="#134e4a" stroke-width="3"/>
          <circle cx="34" cy="48" r="15" fill="#52b788" stroke="#134e4a" stroke-width="3"/>
          <circle cx="66" cy="48" r="15" fill="#52b788" stroke="#134e4a" stroke-width="3"/>
        </svg>`
    },
    crown: {
      label: "Crown",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="16,72 16,34 36,52 50,24 64,52 84,34 84,72" fill="#ffd166" stroke="#8c5a00" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="50" cy="56" r="6" fill="#e63946"/>
          <circle cx="30" cy="60" r="4.5" fill="#009fe3"/>
          <circle cx="70" cy="60" r="4.5" fill="#009fe3"/>
        </svg>`
    },
    diamond: {
      label: "Diamond",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="30,24 70,24 88,44 50,86 12,44" fill="#5ce1ff" stroke="#0b4f6c" stroke-width="3" stroke-linejoin="round"/>
          <polyline points="12,44 88,44" fill="none" stroke="#0b4f6c" stroke-width="2.5"/>
          <polyline points="30,24 38,44 50,86 62,44 70,24" fill="none" stroke="#ffffff" stroke-width="2.5"/>
        </svg>`
    },
    ufo: {
      label: "UFO",
      svg: `
        <svg viewBox="0 0 100 100">
          <path d="M32 46 C32 24 68 24 68 46 Z" fill="#90e0ef" stroke="#173a54" stroke-width="3"/>
          <ellipse cx="50" cy="52" rx="38" ry="14" fill="#94a3b8" stroke="#173a54" stroke-width="3"/>
          <circle cx="30" cy="52" r="4" fill="#ffd166"/>
          <circle cx="50" cy="55" r="4" fill="#ff6b9d"/>
          <circle cx="70" cy="52" r="4" fill="#ffd166"/>
          <polygon points="34,64 66,64 78,90 22,90" fill="#5ce1ff" opacity="0.35"/>
        </svg>`
    },
    dragon: {
      label: "Dragon",
      svg: `
        <svg viewBox="0 0 100 100">
          <polygon points="24,48 10,24 38,34" fill="#ffbe0b" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="76,48 90,24 62,34" fill="#ffbe0b" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="50" cy="56" r="24" fill="#38b000" stroke="#173a54" stroke-width="3"/>
          <circle cx="41" cy="50" r="4" fill="#ffd166"/>
          <circle cx="59" cy="50" r="4" fill="#ffd166"/>
          <polygon points="44,72 56,72 50,88" fill="#ff5400"/>
        </svg>`
    },
    ball: {
      label: "Soccer Ball",
      svg: `
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="34" fill="#ffffff" stroke="#173a54" stroke-width="3"/>
          <polygon points="50,36 62,45 57,60 43,60 38,45" fill="#173a54"/>
          <line x1="50" y1="36" x2="50" y2="16" stroke="#173a54" stroke-width="2.5"/>
          <line x1="62" y1="45" x2="80" y2="38" stroke="#173a54" stroke-width="2.5"/>
          <line x1="57" y1="60" x2="70" y2="76" stroke="#173a54" stroke-width="2.5"/>
          <line x1="43" y1="60" x2="30" y2="76" stroke="#173a54" stroke-width="2.5"/>
          <line x1="38" y1="45" x2="20" y2="38" stroke="#173a54" stroke-width="2.5"/>
        </svg>`
    },
    laptop: {
      label: "Laptop",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="20" y="24" width="60" height="40" rx="5" fill="#173a54" stroke="#0f172a" stroke-width="3"/>
          <rect x="25" y="29" width="50" height="30" rx="2" fill="#5ce1ff"/>
          <polygon points="12,68 88,68 94,78 6,78" fill="#cbd5e1" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
        </svg>`
    },
    camera: {
      label: "Camera",
      svg: `
        <svg viewBox="0 0 100 100">
          <rect x="34" y="24" width="32" height="12" rx="4" fill="#334155" stroke="#173a54" stroke-width="2.5"/>
          <rect x="16" y="32" width="68" height="44" rx="10" fill="#475569" stroke="#173a54" stroke-width="3"/>
          <circle cx="50" cy="54" r="15" fill="#90e0ef" stroke="#173a54" stroke-width="4"/>
          <circle cx="50" cy="54" r="7" fill="#173a54"/>
          <circle cx="72" cy="42" r="4" fill="#ffd166"/>
        </svg>`
    }
  };

  const ALIASES = {
    coffee: "mug",
    "coffee mug": "mug",
    cup: "mug",
    teacup: "mug",
    alarm: "clock",
    "alarm clock": "clock",
    watch: "clock",
    "toy car": "car",
    auto: "car",
    vehicle: "car",
    "potted cactus": "cactus",
    plant: "cactus",
    flowerpot: "cactus",
    bike: "bicycle",
    cycle: "bicycle",
    plane: "airplane",
    jet: "airplane",
    spaceship: "rocket",
    "space ship": "rocket",
    kitty: "cat",
    kitten: "cat",
    bot: "robot",
    android: "robot",
    music: "guitar",
    "ice cream": "icecream",
    cone: "icecream",
    "anywhere door": "anywhere_door",
    door: "anywhere_door",
    "soccer ball": "ball",
    football: "ball",
    gem: "diamond",
    jewel: "diamond",
    saucer: "ufo",
    computer: "laptop",
    notebook: "book",
    novel: "book"
  };

  const FALLBACK_EMOJIS = [
    { keywords: ["dog", "puppy"], emoji: "🐶" },
    { keywords: ["bird", "eagle", "owl", "parrot"], emoji: "🦜" },
    { keywords: ["fish", "shark", "whale", "dolphin"], emoji: "🐬" },
    { keywords: ["elephant"], emoji: "🐘" },
    { keywords: ["lion", "tiger"], emoji: "🦁" },
    { keywords: ["unicorn"], emoji: "🦄" },
    { keywords: ["dino", "dinosaur", "trex"], emoji: "🦖" },
    { keywords: ["frog"], emoji: "🐸" },
    { keywords: ["rabbit", "bunny"], emoji: "🐰" },
    { keywords: ["cake", "cupcake"], emoji: "🎂" },
    { keywords: ["burger", "sandwich"], emoji: "🍔" },
    { keywords: ["donut", "doughnut"], emoji: "🍩" },
    { keywords: ["apple", "fruit"], emoji: "🍎" },
    { keywords: ["banana"], emoji: "🍌" },
    { keywords: ["sushi"], emoji: "🍣" },
    { keywords: ["train", "locomotive"], emoji: "🚂" },
    { keywords: ["boat", "ship", "submarine"], emoji: "⛵" },
    { keywords: ["helicopter", "copter", "bamboo copter"], emoji: "🚁" },
    { keywords: ["phone", "smartphone", "mobile"], emoji: "📱" },
    { keywords: ["tv", "television"], emoji: "📺" },
    { keywords: ["chair", "sofa", "couch"], emoji: "🪑" },
    { keywords: ["bed"], emoji: "🛏️" },
    { keywords: ["lamp", "bulb"], emoji: "💡" },
    { keywords: ["umbrella"], emoji: "☂️" },
    { keywords: ["hat", "cap"], emoji: "🎩" },
    { keywords: ["shoe", "sneaker", "boot"], emoji: "👟" },
    { keywords: ["sword", "shield"], emoji: "⚔️" },
    { keywords: ["star", "sun"], emoji: "⭐" },
    { keywords: ["moon"], emoji: "🌙" },
    { keywords: ["cloud", "rain"], emoji: "☁️" },
    { keywords: ["ghost"], emoji: "👻" },
    { keywords: ["snowman"], emoji: "⛄" },
    { keywords: ["house", "home"], emoji: "🏠" },
    { keywords: ["violin", "piano", "drum"], emoji: "🎻" },
    { keywords: ["flower", "rose"], emoji: "🌸" },
    { keywords: ["key"], emoji: "🗝️" },
    { keywords: ["gift", "present", "box"], emoji: "🎁" }
  ];

  const PALETTES = [
    ["#ffd166", "#f77f00"],
    ["#90e0ef", "#009fe3"],
    ["#ffafcc", "#e63946"],
    ["#a8e6cf", "#2ec4b6"],
    ["#d0bfff", "#7209b7"]
  ];

  function hashWord(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i += 1) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return hash;
  }

  function titleCase(str) {
    return str
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function resolveObjectVisual(rawName) {
    const clean = (rawName || "").trim();
    const key = clean.toLowerCase();

    if (OBJECT_ART[key]) {
      return { key, label: OBJECT_ART[key].label, svg: OBJECT_ART[key].svg };
    }
    if (ALIASES[key] && OBJECT_ART[ALIASES[key]]) {
      const target = OBJECT_ART[ALIASES[key]];
      return { key: ALIASES[key], label: titleCase(clean) || target.label, svg: target.svg };
    }

    // Check partial match in known artwork keys
    for (const artKey of Object.keys(OBJECT_ART)) {
      if (key.includes(artKey) || artKey.includes(key)) {
        if (key.length >= 3) {
          return { key: artKey, label: titleCase(clean), svg: OBJECT_ART[artKey].svg };
        }
      }
    }

    // Semantic emoji emblem fallback inside a 22nd-century hologram capsule
    let matchedEmoji = "✨";
    for (const entry of FALLBACK_EMOJIS) {
      if (entry.keywords.some((kw) => key.includes(kw))) {
        matchedEmoji = entry.emoji;
        break;
      }
    }

    const palette = PALETTES[hashWord(key) % PALETTES.length];
    const displayLabel = titleCase(clean) || "Mystery Object";
    const monogram = displayLabel.slice(0, 2).toUpperCase();
    const centerMark = matchedEmoji !== "✨" ? matchedEmoji : monogram;

    const svg = `
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="holo-${hashWord(key)}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette[0]}" />
            <stop offset="100%" stop-color="${palette[1]}" />
          </linearGradient>
        </defs>
        <polygon points="50,10 84,30 84,70 50,90 16,70 16,30" fill="url(#holo-${hashWord(key)})" stroke="#173a54" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="50" cy="50" r="24" fill="#ffffff" opacity="0.92" stroke="#173a54" stroke-width="2.5"/>
        <text x="50" y="59" text-anchor="middle" font-size="${matchedEmoji !== "✨" ? "30" : "22"}" font-weight="800" fill="#173a54" font-family="Segoe UI, sans-serif">${centerMark}</text>
      </svg>`;

    return { key, label: displayLabel, svg };
  }

  window.ShapeShifterObjects = {
    resolveObjectVisual,
    INITIAL_OBJECTS: [
      { id: "obj-1", type: "dorayaki", xPct: 30, yPct: 36 },
      { id: "obj-2", type: "mug", xPct: 54, yPct: 28 },
      { id: "obj-3", type: "clock", xPct: 78, yPct: 35 },
      { id: "obj-4", type: "car", xPct: 34, yPct: 68 },
      { id: "obj-5", type: "cactus", xPct: 58, yPct: 64 },
      { id: "obj-6", type: "book", xPct: 80, yPct: 69 }
    ],
    QUICK_SUGGESTIONS: [
      "Rocket",
      "Cat",
      "Doraemon",
      "Anywhere Door",
      "Bicycle",
      "Castle",
      "Pizza",
      "Dragon"
    ]
  };
})();
