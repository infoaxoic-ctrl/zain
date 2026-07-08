import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  profiles: 'kaamyab_profiles',
  posts: 'kaamyab_posts',
  session: 'kaamyab_session',
  lang: 'kaamyab_lang',
  seeded: 'kaamyab_seeded_v1'
};

async function read(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
async function write(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('storage write failed', e);
  }
}

export const loadProfiles = () => read(KEYS.profiles, []);
export const saveProfiles = (list) => write(KEYS.profiles, list);

export const loadPosts = () => read(KEYS.posts, []);
export const savePosts = (list) => write(KEYS.posts, list);

export const loadSessionId = () => read(KEYS.session, null);
export const saveSessionId = (id) => write(KEYS.session, id);

export const loadLang = () => read(KEYS.lang, 'en');
export const saveLang = (lang) => write(KEYS.lang, lang);

export async function seedIfNeeded() {
  const seeded = await read(KEYS.seeded, false);
  if (seeded) return;

  const now = Date.now();
  const profiles = [
    { id: 'seed_electrician_lahore', role: 'worker', name: 'Imran Sadiq', phone: '03001234567', city: 'lahore', skill: 'electrician', rate: 1800, experience: 8, portfolio: 4, bio: '8 years experience in home wiring and repairs. Fan/light fitting and full house electrical work.', views: 142, avatarColor: '#1877F2', reviews: [
      { by: 'Kashif M.', rating: 5, comment: 'Fixed wiring same day, very professional.' },
      { by: 'Sana R.', rating: 4, comment: 'Good work, slightly late but fair price.' }
    ], createdAt: now - 9e6 },
    { id: 'seed_plumber_karachi', role: 'worker', name: 'Rafiq Hussain', phone: '03011234567', city: 'karachi', skill: 'plumber', rate: 1500, experience: 6, portfolio: 3, bio: 'Bathroom fittings, pipe leakage and water tank motor repair specialist.', views: 98, avatarColor: '#0F8B8D', reviews: [
      { by: 'Adeel K.', rating: 5, comment: 'Solved a leak two others could not fix.' }
    ], createdAt: now - 8e6 },
    { id: 'seed_painter_islamabad', role: 'worker', name: 'Bilal Ahmed', phone: '03021234567', city: 'islamabad', skill: 'painter', rate: 1200, experience: 5, portfolio: 4, bio: 'Interior and exterior painting, texture and POP work.', views: 121, avatarColor: '#C1502E', reviews: [
      { by: 'Hina W.', rating: 5, comment: 'Neat finishing, cleaned up after work.' },
      { by: 'Usman T.', rating: 5, comment: 'Best painter in the area.' }
    ], createdAt: now - 7e6 },
    { id: 'seed_carpenter_rwp', role: 'worker', name: 'Nadeem Khan', phone: '03031234567', city: 'rawalpindi', skill: 'carpenter', rate: 1600, experience: 12, portfolio: 3, bio: 'Custom furniture, kitchen cabinets and door fitting.', views: 76, avatarColor: '#8B5A2B', reviews: [
      { by: 'Farah S.', rating: 4, comment: 'Good craftsmanship, a bit expensive.' }
    ], createdAt: now - 6e6 },
    { id: 'seed_mason_faisalabad', role: 'worker', name: 'Shahzad Iqbal', phone: '03041234567', city: 'faisalabad', skill: 'mason', rate: 1700, experience: 10, portfolio: 4, bio: 'Brick work, plastering and boundary wall construction.', views: 88, avatarColor: '#A6462E', reviews: [
      { by: 'Zubair A.', rating: 5, comment: 'Strong reliable work on our house extension.' }
    ], createdAt: now - 5e6 },
    { id: 'seed_mechanic_lahore', role: 'worker', name: 'Waseem Abbas', phone: '03051234567', city: 'lahore', skill: 'mechanic', rate: 1300, experience: 7, portfolio: 3, bio: 'Car and bike engine repair, AC and electrical faults.', views: 64, avatarColor: '#374151', reviews: [
      { by: 'Ayesha N.', rating: 4, comment: 'Diagnosed the issue quickly.' }
    ], createdAt: now - 4e6 },
    { id: 'seed_cleaner_karachi', role: 'worker', name: 'Rukhsana Bibi', phone: '03061234567', city: 'karachi', skill: 'cleaner', rate: 900, experience: 4, portfolio: 2, bio: 'Home deep cleaning, kitchen and bathroom sanitation.', views: 55, avatarColor: '#2E7D6B', reviews: [
      { by: 'Mehwish I.', rating: 5, comment: 'Very thorough, house felt brand new.' }
    ], createdAt: now - 3e6 },
    { id: 'seed_driver_islamabad', role: 'worker', name: 'Tariq Mahmood', phone: '03071234567', city: 'islamabad', skill: 'driver', rate: 1400, experience: 9, portfolio: 2, bio: 'Family driver, airport pickups and long route driving.', views: 47, avatarColor: '#1F4E5A', reviews: [
      { by: 'Kamran S.', rating: 5, comment: 'Safe driver, always on time.' }
    ], createdAt: now - 2e6 },
    { id: 'seed_gardener_lahore', role: 'worker', name: 'Ashfaq Ali', phone: '03081234567', city: 'lahore', skill: 'gardener', rate: 1000, experience: 6, portfolio: 3, bio: 'Lawn maintenance, plant care and landscaping.', views: 39, avatarColor: '#3E7D3E', reviews: [
      { by: 'Nida F.', rating: 4, comment: 'Garden looks great every week.' }
    ], createdAt: now - 1e6 },
    { id: 'seed_hirer_1', role: 'hirer', name: 'Ahsan Raza', phone: '03091234567', city: 'karachi', avatarColor: '#374151', reviewsGiven: [], createdAt: now - 9e6 },
    { id: 'seed_hirer_2', role: 'hirer', name: 'Farah Yousuf', phone: '03101234567', city: 'lahore', avatarColor: '#C1502E', reviewsGiven: [], createdAt: now - 8e6 },
    { id: 'seed_hirer_3', role: 'hirer', name: 'Bilal Cheema', phone: '03111234567', city: 'islamabad', avatarColor: '#0F8B8D', reviewsGiven: [], createdAt: now - 7e6 }
  ];

  const posts = [
    { id: 'post_1', authorId: 'seed_hirer_1', authorName: 'Ahsan Raza', authorRole: 'hirer', avatarColor: '#374151', type: 'need_worker', skill: 'plumber', city: 'karachi', text: 'Ghar mein bathroom ki pipeline leak kar rahi hai, aaj hi kisi tajurbekar plumber ki zaroorat hai.', rate: 1500, createdAt: now - 3 * 3600 * 1000,
      comments: [{ authorId: 'seed_plumber_karachi', authorName: 'Rafiq Hussain', text: 'Main abhi available hoon, is area mein 6 saal se kaam kar raha hoon.', createdAt: now - 2.5 * 3600 * 1000 }], likes: ['seed_hirer_2'] },
    { id: 'post_2', authorId: 'seed_electrician_lahore', authorName: 'Imran Sadiq', authorRole: 'worker', avatarColor: '#1877F2', type: 'available', skill: 'electrician', city: 'lahore', text: 'Assalam o Alaikum! Main free hoon is hafte, ghar ya dukaan ki wiring, fan/light fitting sab kaam kar leta hoon.', rate: 1800, createdAt: now - 6 * 3600 * 1000,
      comments: [{ authorId: 'seed_hirer_2', authorName: 'Farah Yousuf', text: 'Bhai mujhe kal chahiye hoga, contact karta hoon.', createdAt: now - 5 * 3600 * 1000 }], likes: [] },
    { id: 'post_3', authorId: 'seed_hirer_2', authorName: 'Farah Yousuf', authorRole: 'hirer', avatarColor: '#C1502E', type: 'need_worker', skill: 'painter', city: 'lahore', text: 'Naye ghar ki poori painting karwani hai, 3 bedroom + drawing room. Rate batayein.', rate: 1200, createdAt: now - 26 * 3600 * 1000,
      comments: [], likes: ['seed_electrician_lahore'] },
    { id: 'post_4', authorId: 'seed_mason_faisalabad', authorName: 'Shahzad Iqbal', authorRole: 'worker', avatarColor: '#A6462E', type: 'available', skill: 'mason', city: 'faisalabad', text: 'Boundary wall aur plaster ka kaam ata hai, 10 saal ka tajurba hai, rate reasonable hai.', rate: 1700, createdAt: now - 30 * 3600 * 1000,
      comments: [{ authorId: 'seed_hirer_3', authorName: 'Bilal Cheema', text: 'Kya aap Islamabad bhi aa sakte hain?', createdAt: now - 20 * 3600 * 1000 }], likes: [] }
  ];

  await saveProfiles(profiles);
  await savePosts(posts);
  await write(KEYS.seeded, true);
}
