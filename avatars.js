const AVATARS = {
  original: {
    id: 'original',
    name: 'Original Bolt',
    price: 1000,
    description: 'The classic blue and white lightning bolt emblem.',
    bg: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `
  },
  rare: {
    id: 'rare',
    name: 'Rare Bolt',
    price: 3000,
    description: 'A vibrant green lightning bolt set against a bright yellow backdrop.',
    bg: '#facc15',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#16a34a" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
    `
  },
  legendary: {
    id: 'legendary',
    name: 'Legendary Bolt',
    price: 5200,
    description: 'A blazing hot red bolt striking through pure black.',
    bg: '#09090b',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
    `
  },
  king: {
    id: 'king',
    name: 'King Bolt',
    price: 14000,
    description: 'A royal deep blue bolt outlined in gold on a dark slate background.',
    bg: '#1e293b',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#1e3a8a" stroke="#facc15" stroke-width="3.2" stroke-linejoin="round"/>
      </svg>
    `
  },
  emperor: {
    id: 'emperor',
    name: 'Emperor Bolt',
    price: 26000,
    description: 'A lava orange bolt with a fiery, sizzling outline set against a deep bluish-black background.',
    bg: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <defs>
          <filter id="sizzleGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="none" stroke="#fef08a" stroke-width="4.5" stroke-linejoin="round" filter="url(#sizzleGlow)" opacity="0.9"/>
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#f97316" stroke="#ea580c" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `
  },
  special: {
    id: 'special',
    name: 'Special Bolt',
    price: 37000,
    description: 'A gradient blue and green bolt shining over a rich turquoise background.',
    bg: 'linear-gradient(135deg, #06b6d4 0%, #14b8a6 100%)',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <defs>
          <linearGradient id="blueGreenBolt" x1="14" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1d4ed8"/>
            <stop offset="100%" stop-color="#22c55e"/>
          </linearGradient>
        </defs>
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="url(#blueGreenBolt)" stroke="#ecfeff" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `
  },
  sai: {
    id: 'sai',
    name: 'The SAI Bolt',
    price: 140000,
    description: 'A fiery navy blue bolt crowned with a glowing star on a blazing cool red and ice-blue background.',
    bg: 'linear-gradient(135deg, #e11d48 0%, #be123c 42%, #7dd3fc 75%, #e0f2fe 100%)',
    svg: `
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
        <path d="M32 6L14 23H26L16 42L36 24H23L32 6Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="24,18 25.6,21.4 29.3,21.9 26.6,24.5 27.3,28.2 24,26.4 20.7,28.2 21.4,24.5 18.7,21.9 22.4,21.4" fill="#fde047" stroke="#ffffff" stroke-width="0.8"/>
      </svg>
    `
  }
};

function getAvatarData() {
  try {
    const raw = localStorage.getItem('saiAvatarData');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        owned: Array.isArray(parsed.owned) ? parsed.owned : [],
        equipped: parsed.equipped || null
      };
    }
  } catch (e) {}
  return { owned: [], equipped: null };
}

function saveAvatarData(data) {
  localStorage.setItem('saiAvatarData', JSON.stringify(data));
}
