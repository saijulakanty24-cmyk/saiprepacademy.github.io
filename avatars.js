const AVATARS = {
  default: {
    id: 'default',
    name: 'Default Initial',
    price: 0,
    svg: `<span style="font-weight: bold; font-size: 20px; color: #3b82f6;">S</span>`,
    bg: '#1e293b'
  },
  original: {
    id: 'original',
    name: 'Original Bolt',
    price: 140,
    bg: 'linear-gradient(135deg, #2563eb, #0284c7)',
    svg: `<svg viewBox="0 0 24 24" width="60%" height="60%"><path fill="#ffffff" d="M13 2L4.5 13.5h6.5L10 22l8.5-11.5h-6.5L13 2z"/></svg>`
  },
  rare: {
    id: 'rare',
    name: 'Rare Bolt',
    price: 300,
    bg: '#facc15', // Yellow background
    svg: `<svg viewBox="0 0 24 24" width="60%" height="60%"><path fill="#16a34a" d="M13 2L4.5 13.5h6.5L10 22l8.5-11.5h-6.5L13 2z"/></svg>`
  },
  legendary: {
    id: 'legendary',
    name: 'Legendary Bolt',
    price: 500,
    bg: '#09090b', // Black background
    svg: `<svg viewBox="0 0 24 24" width="60%" height="60%"><path fill="#ef4444" d="M13 2L4.5 13.5h6.5L10 22l8.5-11.5h-6.5L13 2z"/></svg>`
  },
  king: {
    id: 'king',
    name: 'King Bolt',
    price: 1000,
    bg: '#1f2937', // Blackish-gray background
    svg: `<svg viewBox="0 0 24 24" width="65%" height="65%"><path fill="#1e3a8a" stroke="#eab308" stroke-width="1.5" stroke-linejoin="round" d="M13 2L4.5 13.5h6.5L10 22l8.5-11.5h-6.5L13 2z"/></svg>`
  }
};

// Helper to get user-specific storage key (so logging out doesn't wipe progress)
function getUserKey() {
  const currentUser = localStorage.getItem('currentUser') || 'Sai';
  return `user_avatar_data_${currentUser}`;
}

function getAvatarData() {
  const data = localStorage.getItem(getUserKey());
  return data ? JSON.parse(data) : { owned: ['default'], equipped: 'default' };
}

function saveAvatarData(data) {
  localStorage.setItem(getUserKey(), JSON.stringify(data));
}
