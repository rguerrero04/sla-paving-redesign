// WEBSITE CONTENT
// Edit the records below to change the services, photos, projects or reviews.
// The website uses plain JavaScript, so no build step is required.

const PHOTO_BASE = 'https://img1.wsimg.com/isteam/ip/12528a80-4621-47a2-9e9d-89bc14ec24ca/';
const photos = [
  '8863A582-0023-4670-BC6B-B0E7D706D898.jpeg',
  'C94FE9C7-5D26-4D2B-A8DD-DB337535F7EE.jpeg',
  'ba528cf5-dbbe-4b59-8d05-ef24abf504a6.jpeg',
  '6146c86d-b01c-4709-ae60-dc229b5f51f3.jpeg',
  '5aa97ce9-89ef-4ee9-9aa5-a35de0a51b12.jpeg'
];

// Service records: [title, description, SVG icon markup].
const serviceData = [
  ['Asphalt paving','New pavement, overlays and full-depth replacement for commercial, municipal and industrial sites.','<path d="M6 21 10 3h4l4 18M12 7v3m0 3v3m0 3v2"/>'],
  ['Asphalt repair','Address damaged pavement with targeted repairs and maintenance.','<path d="m3 16 6-6 4 4 8-8M3 21h18M16 6h5v5"/>'],
  ['Sealcoating','Protect asphalt against weather, oxidation and everyday wear.','<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>'],
  ['Striping','Clear, professional pavement markings for parking lots and traffic areas.','<path d="M5 3v18m14-18v18M12 3v4m0 3v4m0 3v4"/>'],
  ['Grading & earthwork','Prepare sites with attention to base conditions, slope and drainage.','<path d="m3 17 7-11 4 6 3-3 4 8H3Zm0 4h18"/>'],
  ['Concrete','Concrete work to complement paving and site construction.','<path d="m3 8 9-5 9 5v9l-9 4-9-4V8Zm0 0 9 5 9-5m-9 5v8"/>']
];

// Project records: [name, location, category, fallback initials, website domain].
// Website favicons are temporary; replace them with approved client logos before publishing.
const projects = [
  ['Vons #2406','El Centro','Retail','V','vons.com'],
  ['Imperial Irrigation District','Imperial County','Public agency','IID','iid.com'],
  ['Imperial Valley Housing Authority','Brawley','Housing','IVHA',''],
  ['In-N-Out Burger','El Centro','Restaurant','IN-N-OUT','in-n-out.com'],
  ['Tripoli Apartments','Coachella','Housing','TA',''],
  ['Polynesian Village Mobile Home Park','','Housing','PV',''],
  ['Southwest High School Aquatic Center','El Centro','Education','SHS',''],
  ['Imperial Valley College Auto Tech Building','Imperial','Education','IVC','imperial.edu'],
  ['ARC Village Apartments','Palm Desert','Housing','ARC',''],
  ['Walmart Fuel Station','El Centro','Retail','W','walmart.com'],
  ["Raising Cane’s",'El Centro','Restaurant','RC','raisingcanes.com'],
  ['Private Airport Paving & Maintenance','','Aviation','✈','']
];

// Review records: [excerpt, author, date].
const reviews = [
  ['SLA paving did a great job.','Nick Barth','June 2026'],
  ['SLA Paving detailed everything that was going to be done and answered all my questions.','Ernie Quesada','May 2025'],
  ['Extremely professional. Easy to work with.','Google reviewer','Review excerpt'],
  ['SLA did a quality job seal coating my parking lot for a great price.','Google reviewer','Review excerpt']
];

// Instagram: paste public post or reel permalinks into posts to display real embeds.
// Leave the array empty to show clearly labeled company gallery previews instead.
// Each post must be public and have embedding enabled on Instagram.
const instagram = {
  profile: 'https://www.instagram.com/slapaving/',
  posts: [
    // Paste public Instagram post or reel URLs here, one per line.
  ]
};
