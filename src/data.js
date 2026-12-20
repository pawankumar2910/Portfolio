// Every piece of content on the page lives here.
export const SITE = {
  name: 'Pavan',
  handle: 'renderedby.pk',
  email: 'pavankch29@gmail.com',
  instagram: 'https://instagram.com/renderedby.pk',
  igHandle: '@renderedby.pk',
  brief: 'https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=pavankch29%40gmail.com&su=Project%20enquiry%20%E2%80%94%20renderedby.pk&body=Hi%20Pavan%2C%0A%0AProject%3A%20%0ADeliverable%20%26%20ratios%3A%20%0ADeadline%3A%20%0ABudget%3A%20%0AReference%20links%3A%20%0A%0AThanks%2C%0A',
};

// Only selected reels have a third, very low bandwidth cut.
const R = './media/reels/';
const reel = (id, title, client, dur) => ({
  id, title, client, dur, hd: `${R}${id}-720.mp4`, sd: `${R}${id}-480.mp4`,
  lite: `${R}${id}-270.mp4`, poster: `${R}${id}.webp`,
});
const moon = 'Moon City';
const ssv = 'SSV Infra';
export const REELS = [
  reel('moon-city-04', 'Before you buy land', moon, '0:38'),
  reel('pruthvi-toyota', 'Inside the showroom', 'Pruthvi Toyota', '0:27'),
  reel('ssv-kasim-01', 'Your future address', ssv, '0:32'),
  reel('moon-city-landmarks', 'The road to Moon City', moon, '0:28'),
  reel('ssv-kasim-outdoor', 'A site visit with Kasim', ssv, '0:46'),
  reel('moon-city-10', 'A family at Moon City', moon, '0:36'),
  reel('ssv-sameer-02', 'Real estate, told straight', ssv, '0:46'),
  reel('moon-city-03', 'The layout, from above', moon, '0:35'),
  reel('ssv-founder', 'Before You Pay an Advance', ssv, '0:41'),
  reel('moon-city-family', 'A place of our own', moon, '0:41'),
  reel('ssv-kasim-02', 'Choosing a location', ssv, '0:38'),
  reel('moon-city-12', 'Around Mylavaram', moon, '0:28'),
  reel('moon-city-02', 'A residential venture', moon, '0:42'),
  reel('ssv-outdoor-03', 'On site with SSV', ssv, '0:31'),
  reel('moon-city-value', 'What gives a plot value?', moon, '0:34'),
  reel('ssv-sameer-03', 'Building a community', ssv, '0:35'),
  reel('moon-city-checklist', 'The plot buyer’s checklist', moon, '0:46'),
];

// motion graphics pieces (public/media/motion/)
const M = './media/motion/';
const motion = (id, m) => ({ ...m, id, hd: `${M}${id}-720.mp4`, sd: `${M}${id}-480.mp4`, poster: `${M}${id}.jpg` });
export const MOTION = [
  motion('first-3-seconds', { title: 'The First 3 Seconds', client: 'Motion graphics · Kinetic type', dur: '0:20' }),
  motion('comfort-zone', { title: 'Outside the Comfort Zone', client: 'Motion graphics · Animated explainer', dur: '0:40' }),
];

// earlier films: the 720p cut, a 480p file and a poster frame (public/media/films/; masters are in assets/videos/)
const F = './media/films/';
const film = (id, f) => ({ ...f, id, hd: `${F}${id}-720.mp4`, sd: `${F}${id}-480.mp4`, poster: `${F}${id}.jpg` });
export const FILMS = [
  film('orchid', { title: 'Orchid', client: 'AI platform · Launch film', dur: '1:09', ar: 16 / 9 }),
  film('raw-edited', { title: 'Raw → Edited', client: 'Founder series · Breakdown', dur: '0:32', ar: 9 / 16 }),
  film('norwood-03', { title: 'The Art of Diesel', client: 'Norwood Gulf · Campaign', dur: '0:15', ar: 16 / 9 }),
  film('atcozy', { title: 'The New Season', client: 'AtCozy · Store launch', dur: '0:29', ar: 9 / 16 }),
  film('norwood-02', { title: 'The Art of Diesel', client: 'Norwood Gulf · Square cut', dur: '0:25', ar: 1 }),
  film('fit-secrets', { title: 'Fit Secrets', client: 'Fit Secrets · Store film', dur: '0:26', ar: 9 / 16 }),
  film('norwood-01', { title: 'How Customers See Us', client: 'Norwood Gulf · Trend reel', dur: '0:11', ar: 9 / 16 }),
  film('norwood-04', { title: 'AI Will Take Your Jobs', client: 'Norwood Gulf · Trend reel', dur: '0:10', ar: 9 / 16 }),
];

const P = './media/posters/';
export const POSTERS = [
  { id: 'modern-essential', ar: '4/5', title: 'Modern Essential', client: 'Cardinelle Collections' },
  { id: 'leather-pump', ar: '5/7', title: 'Leather Pump', client: 'AtCozy' },
  { id: 'essential-classics', ar: '4/5', title: 'Essential Classics', client: 'AtCozy' },
  { id: 'new-arrival', ar: '16/9', title: 'New Arrival', client: 'Cardinelle Collections' },
  { id: 'new-collection-atcozy', ar: '4/5', title: 'New Collection', client: 'AtCozy' },
  { id: 'handbag-collection', ar: '6/5', title: 'Handbag Collection', client: 'Cardinelle Collections' },
  { id: 'velvet-rouge', ar: '4/5', title: 'Velvet Rouge', client: 'Cardinelle Collections' },
  { id: 'bellara', ar: '4/5', title: 'Bellara', client: 'Cardinelle Collections' },
  { id: 'new-shop-now', ar: '4/5', title: 'New — Shop Now', client: 'Cardinelle Collections' },
  { id: 'love-for-elegance', ar: '4/5', title: 'A Love For Elegance', client: 'Cardinelle Collections' },
  { id: 'style-on-the-go', ar: '4/5', title: 'Style On The Go', client: 'Cardinelle Collections' },
  { id: 'nocturne-majeste', ar: '4/5', title: 'Nocturne Majeste', client: 'Cardinelle Collections' },
  { id: 'timeless-elegance', ar: '4/5', title: 'Timeless Elegance', client: 'Cardinelle Collections' },
  { id: 'new-collection', ar: '4/5', title: 'New Collection', client: 'Cardinelle Collections' },
  { id: 'editorial-campaign', ar: '4/5', title: 'Editorial Campaign', client: 'Cardinelle Collections' },
].map((p) => ({ ...p, src: `${P}${p.id}.webp`, thumb: `${P}thumb/${p.id}.webp` }));

export const SERVICES = [
  { n: '01', title: 'Reels & short-form', line: 'Hook-first edits that keep people watching to the last second.',
    tags: ['9:16', 'Captions', 'Sound design'], time: '3–6 days' },
  { n: '02', title: 'Motion & 3D', line: 'Kinetic type, animated UI, logo stings and lit Blender scenes.',
    tags: ['After Effects', 'Blender', 'Compositing'], time: '4–10 days' },
  { n: '03', title: 'Posters & key art', line: 'Campaign posters and product art, retouched for print and social.',
    tags: ['Social', 'Print', 'Retouching'], time: '2–5 days' },
  { n: '04', title: 'Colour grading', line: 'Shot matching, custom looks and skin tones that stay true.',
    tags: ['DaVinci Resolve', 'LUTs', 'QC'], time: '2–4 days' },
];

export const CLIENTS = [
  ['Moon City Homes & Developers', 'Real estate'],
  ['SSV Infra & Developers', 'Real estate'],
  ['Cardinelle Collections', 'Fashion'],
  ['AtCozy', 'Fashion retail'],
  ['Norwood Gulf', 'Automotive'],
  ['Fit Secrets', 'Supplements'],
];

export const STATS = [['4', 'Years in post'], ['15+', 'Projects delivered'], ['6', 'Brands']];
export const TOOLS = ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Blender', 'Photoshop'];
