// ─────────────────────────────────────────────────────────────
//  DWPS Sports Academy — Content layer
//  This file is the single source of truth for site content.
//  In production these objects map 1:1 to CMS collections, so the
//  client can edit coaches, timings, gallery, news, etc. without
//  touching component code.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'DWPS Sports Academy',
  fullName: 'Delhi World Public School Sports Academy',
  tagline: 'Train. Compete. Excel.',
  phone: '+91 98100 12345',
  phoneHref: 'tel:+919810012345',
  whatsapp: '919810012345',
  email: 'admissions@dwpssports.in',
  address: 'DWPS Campus, Sector 12, Dwarka, New Delhi — 110078',
  mapQuery: 'Delhi World Public School Dwarka',
  hours: 'Mon–Sat · 6:00 AM – 8:00 PM',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    twitter: 'https://x.com',
  },
}

// ── Page banner photography ───────────────────────────────────
// Backdrop for each interior PageHero, rendered under a dark pitch
// wash. Files live in public/images/banners; see public/images/CREDITS.md.
export const BANNERS = {
  home: '/images/banners/home.jpg',
  about: '/images/banners/about.jpg',
  sports: '/images/banners/sports.jpg',
  coaches: '/images/banners/coaches.jpg',
  timings: '/images/banners/timings.jpg',
  facilities: '/images/banners/facilities.jpg',
  gallery: '/images/banners/gallery.jpg',
  achievements: '/images/banners/achievements.jpg',
  news: '/images/banners/news.jpg',
  faqs: '/images/banners/faqs.jpg',
  contact: '/images/banners/contact.jpg',
}

export const STATS = [
  { value: '1,200+', label: 'Athletes trained' },
  { value: '18', label: 'Certified coaches' },
  { value: '47', label: 'Tournament titles' },
  { value: '12', label: 'Years on the field' },
]

// ── Sports programs ────────────────────────────────────────────
// slug drives the individual sport detail route: /sports/:slug
export const SPORTS = [
  {
    slug: 'football',
    image: '/images/sports/football.jpg',
    portrait: '/images/sports/football-tall.jpg',
    gallery: [
      '/images/sports/football.jpg',
      '/images/gallery/g2.jpg',
      '/images/gallery/g3.jpg',
      '/images/gallery/g1.jpg',
      '/images/facilities/football-ground.jpg',
    ],
    name: 'Football',
    accent: '#006335',
    tagline: 'Read the game. Own the pitch.',
    icon: 'football',
    overview:
      'A structured pathway from first touch to competitive eleven-a-side. Sessions blend technical drills, small-sided games and match play so young players learn to think and move like footballers.',
    ageGroups: ['6–10 Years', '11–15 Years', '16+ Years'],
    methodology: [
      'Ball mastery & first-touch fundamentals',
      'Positional awareness through small-sided games',
      'Strength, agility and injury-prevention work',
      'Weekend match play and video review',
    ],
    modulesTitle: 'Coaching methodology',
    highlights: ['FIFA-aligned curriculum', 'GPS-tracked match load', 'Goalkeeping specialists'],
  },
  {
    slug: 'cricket',
    image: '/images/sports/cricket.jpg',
    portrait: '/images/sports/cricket-tall.jpg',
    gallery: [
      '/images/sports/cricket.jpg',
      '/images/sports/cricket-tall.jpg',
      '/images/facilities/cricket-nets.jpg',
    ],
    name: 'Cricket',
    accent: '#04502b',
    tagline: 'Build the technique. Trust the temperament.',
    icon: 'cricket',
    overview:
      'Net-based skill development paired with match simulation. Batters, bowlers and all-rounders are grouped by ability and given individual technical plans reviewed every term.',
    ageGroups: ['8–14 Years', '15+ Years'],
    methodology: [
      'Batting technique with bowling-machine sessions',
      'Pace & spin bowling biomechanics',
      'Fielding, wicket-keeping and game awareness',
      'Match simulations and scenario training',
    ],
    modulesTitle: 'Training modules',
    highlights: ['Turf & matting wickets', 'Bowling-machine lanes', 'Video technique analysis'],
  },
  {
    slug: 'basketball',
    image: '/images/sports/basketball.jpg',
    portrait: '/images/sports/basketball-tall.jpg',
    gallery: [
      '/images/sports/basketball.jpg',
      '/images/gallery/g7.jpg',
      '/images/gallery/g8.jpg',
      '/images/facilities/basketball-court.jpg',
      '/images/sports/basketball-tall.jpg',
    ],
    name: 'Basketball',
    accent: '#1f8c5b',
    tagline: 'Faster feet. Sharper decisions.',
    icon: 'basketball',
    overview:
      'A fast-paced program built around fundamentals, conditioning and game IQ. Players progress from ball-handling and shooting mechanics to structured team offense and defense.',
    ageGroups: ['10–16 Years'],
    methodology: [
      'Ball-handling & shooting mechanics',
      'Defensive footwork and positioning',
      'Conditioning and vertical development',
      'Structured scrimmages and set plays',
    ],
    modulesTitle: 'Training structure',
    highlights: ['FIBA-standard court', 'Shooting-machine drills', 'Strength & jump program'],
  },
  {
    slug: 'fitness',
    image: '/images/sports/fitness.jpg',
    portrait: '/images/sports/fitness-tall.jpg',
    gallery: [
      '/images/sports/fitness.jpg',
      '/images/gallery/g10.jpg',
      '/images/sports/fitness-tall.jpg',
      '/images/news/n3.jpg',
    ],
    name: 'Fitness & Conditioning',
    accent: '#053f22',
    tagline: 'The base that every athlete is built on.',
    icon: 'fitness',
    overview:
      'Open-category strength and conditioning for athletes across every sport, plus students who simply want to build fitness. Programming is age-appropriate and coach-supervised at all times.',
    ageGroups: ['Open Category'],
    methodology: [
      'Mobility, movement screening & warm-up',
      'Age-appropriate strength training',
      'Speed, agility and quickness (SAQ)',
      'Recovery, nutrition guidance & habit building',
    ],
    modulesTitle: 'Program details',
    benefits: [
      'Improved speed, power and endurance',
      'Lower injury risk through movement quality',
      'Better focus, sleep and confidence',
      'Habits that carry beyond the academy',
    ],
    highlights: ['Supervised strength floor', 'SAQ ladder & sled work', 'Recovery protocols'],
  },
]

// ── Batch timings (tabular) ───────────────────────────────────
export const TIMINGS = [
  { sport: 'Football', group: '6–10 Years', days: 'Mon–Fri', time: '5:00 PM – 6:00 PM' },
  { sport: 'Football', group: '11–15 Years', days: 'Mon–Fri', time: '6:00 PM – 7:00 PM' },
  { sport: 'Cricket', group: '8–14 Years', days: 'Tue–Thu', time: '5:30 PM – 7:00 PM' },
  { sport: 'Basketball', group: '10–16 Years', days: 'Mon, Wed, Fri', time: '5:00 PM – 6:30 PM' },
  { sport: 'Fitness', group: 'Open Category', days: 'Daily', time: '6:00 AM – 7:00 AM' },
]

// ── Coaching team ─────────────────────────────────────────────
// These cards deliberately use the initials monogram rather than stock
// photography: a stock face under a named coach and real credentials
// reads as a photo of that person. Drop a real staff photo path into
// `image` and CoachCard renders it instead of the monogram.
export const COACHES = [
  {
    name: 'Rajesh Menon',
    role: 'Head Coach — Football',
    sport: 'Football',
    qualification: 'AFC ‘B’ License · BPEd',
    experience: '14 years',
    specialization: 'Youth development & attacking play',
    certifications: ['AFC B License', 'FIFA Grassroots', 'First-Aid Certified'],
    initials: 'RM',
    image: null,
  },
  {
    name: 'Anjali Verma',
    role: 'Head Coach — Cricket',
    sport: 'Cricket',
    qualification: 'BCCI Level 2 · MPEd',
    experience: '11 years',
    specialization: 'Batting technique & mental skills',
    certifications: ['BCCI Level 2', 'Strength & Conditioning L1'],
    initials: 'AV',
    image: null,
  },
  {
    name: 'Michael D’Souza',
    role: 'Head Coach — Basketball',
    sport: 'Basketball',
    qualification: 'FIBA Coach · BPEd',
    experience: '9 years',
    specialization: 'Guard development & team defense',
    certifications: ['FIBA Level 1', 'CPR & First-Aid'],
    initials: 'MD',
    image: null,
  },
  {
    name: 'Priya Nair',
    role: 'Strength & Conditioning Lead',
    sport: 'Fitness',
    qualification: 'CSCS · MSc Sports Science',
    experience: '10 years',
    specialization: 'Youth athletic development',
    certifications: ['NSCA CSCS', 'Precision Nutrition L1'],
    initials: 'PN',
    image: null,
  },
  {
    name: 'Sandeep Rawat',
    role: 'Goalkeeping Coach — Football',
    sport: 'Football',
    qualification: 'AFC Goalkeeping ‘C’',
    experience: '7 years',
    specialization: 'Shot-stopping & distribution',
    certifications: ['AFC GK C', 'First-Aid Certified'],
    initials: 'SR',
    image: null,
  },
  {
    name: 'Fatima Sheikh',
    role: 'Bowling Coach — Cricket',
    sport: 'Cricket',
    qualification: 'BCCI Level 1',
    experience: '6 years',
    specialization: 'Pace & swing bowling',
    certifications: ['BCCI Level 1', 'Biomechanics Workshop'],
    initials: 'FS',
    image: null,
  },
]

// ── Facilities ────────────────────────────────────────────────
export const FACILITIES = [
  { name: 'Full-Size Football Ground', desc: 'Natural-turf pitch with floodlights for evening sessions and weekend matches.', tag: 'Outdoor', image: '/images/facilities/football-ground.jpg' },
  { name: 'Cricket Practice Nets', desc: 'Six turf and matting lanes with dedicated bowling-machine bays.', tag: 'Outdoor', image: '/images/facilities/cricket-nets.jpg' },
  { name: 'Indoor Basketball Court', desc: 'FIBA-standard hardwood court with adjustable hoops for every age group.', tag: 'Indoor', image: '/images/facilities/basketball-court.jpg' },
  { name: 'Fitness & Conditioning Centre', desc: 'Supervised strength floor with racks, sleds and an SAQ agility zone.', tag: 'Indoor', image: '/images/facilities/fitness-centre.jpg' },
  { name: 'Training Equipment', desc: 'GPS trackers, bowling machines, shooting machines and video-analysis kits.', tag: 'Tech', image: '/images/facilities/equipment.jpg' },
  { name: 'Spectator Seating', desc: 'Covered seating for parents and supporters on match and event days.', tag: 'Support', image: '/images/facilities/seating.jpg' },
  { name: 'On-Site Parking', desc: 'Ample, secure parking with a supervised drop-off and pick-up zone.', tag: 'Support', image: '/images/facilities/parking.jpg' },
]

// ── Gallery ───────────────────────────────────────────────────
export const GALLERY_CATEGORIES = ['All', 'Training Sessions', 'Matches', 'Events', 'Tournaments', 'Facilities', 'Student Life']
export const GALLERY = [
  { id: 1, title: 'Football training', category: 'Training Sessions', hue: 152, image: '/images/gallery/g1.jpg' },
  { id: 2, title: 'Inter-school football', category: 'Matches', hue: 150, image: '/images/gallery/g2.jpg' },
  { id: 3, title: 'Match day', category: 'Matches', hue: 158, image: '/images/gallery/g3.jpg' },
  { id: 4, title: 'State taekwondo podium', category: 'Tournaments', hue: 145, image: '/images/gallery/g4.jpg' },
  { id: 5, title: 'Karnataka state squad', category: 'Tournaments', hue: 154, image: '/images/gallery/g5.jpg' },
  { id: 6, title: 'Taekwondo practice', category: 'Training Sessions', hue: 160, image: '/images/gallery/g6.jpg' },
  { id: 7, title: 'Basketball session', category: 'Training Sessions', hue: 148, image: '/images/gallery/g7.jpg' },
  { id: 8, title: 'Basketball court', category: 'Facilities', hue: 156, image: '/images/gallery/g8.jpg' },
  { id: 9, title: 'Inter-school chess', category: 'Tournaments', hue: 142, image: '/images/gallery/g9.jpg' },
  { id: 10, title: 'Athletics meet', category: 'Events', hue: 150, image: '/images/gallery/g10.jpg' },
  { id: 11, title: 'Prize distribution', category: 'Events', hue: 153, image: '/images/gallery/g11.jpg' },
  { id: 12, title: 'Champions', category: 'Events', hue: 146, image: '/images/gallery/g12.jpg' },
  { id: 13, title: 'Warm-up drills', category: 'Student Life', hue: 151, image: '/images/students/warmup.jpg' },
  { id: 14, title: 'Team line-up', category: 'Student Life', hue: 147, image: '/images/students/huddle.jpg' },
  { id: 15, title: 'Inter-house basketball', category: 'Student Life', hue: 155, image: '/images/students/basketball.jpg' },
  { id: 16, title: 'PE session', category: 'Student Life', hue: 149, image: '/images/students/pe-class.jpg' },
  { id: 17, title: 'Track events', category: 'Student Life', hue: 144, image: '/images/students/sports-day.jpg' },
  { id: 18, title: 'Medals day', category: 'Student Life', hue: 157, image: '/images/students/celebrate.jpg' },
  { id: 19, title: 'Taekwondo squad', category: 'Student Life', hue: 153, image: '/images/students/girls-team.jpg' },
  { id: 20, title: 'Senior squad practice', category: 'Student Life', hue: 143, image: '/images/students/teens.jpg' },
]
// ── Achievements ──────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { year: '2024', title: 'CBSE Cluster Football Champions', detail: 'U-17 squad went unbeaten across the North-zone cluster.', kind: 'Team' },
  { year: '2024', title: 'State Athletics — 3 Golds', detail: 'Conditioning athletes topped the podium in sprints and relay.', kind: 'Individual' },
  { year: '2023', title: 'District Cricket Cup Winners', detail: 'U-14 side lifted the district title after a 40-run final win.', kind: 'Team' },
  { year: '2023', title: 'Basketball Zonal Runners-Up', detail: 'U-16 team reached the zonal final in only its second season.', kind: 'Team' },
  { year: '2022', title: 'Academy Ground Upgrade', detail: 'New floodlights and turf nets commissioned on campus.', kind: 'Milestone' },
  { year: '2021', title: '500th Athlete Enrolled', detail: 'Crossed a major enrolment milestone across all programs.', kind: 'Milestone' },
]

// ── News & events ─────────────────────────────────────────────
export const NEWS = [
  { date: 'Jun 2026', badge: 'Camp', title: 'Summer Coaching Camp', desc: 'Four-week intensive across all sports with guest coaches and daily match play.', cta: 'Register interest', image: '/images/news/n1.jpg' },
  { date: 'Jul 2026', badge: 'Tournament', title: 'DWPS Invitational Cup', desc: 'Inter-academy football and cricket tournament hosted on campus.', cta: 'View fixtures', image: '/images/news/n2.jpg' },
  { date: 'May 2026', badge: 'Batch', title: 'Holiday Fitness Batches', desc: 'Early-morning conditioning batches open through the summer break.', cta: 'See timings', image: '/images/news/n3.jpg' },
  { date: 'Aug 2026', badge: 'Event', title: 'Parents’ Open Evening', desc: 'Tour the facilities, meet the coaches and watch a live demo session.', cta: 'Book a slot', image: '/images/news/n4.jpg' },
]

// ── Testimonials ──────────────────────────────────────────────
export const TESTIMONIALS = [
  { name: 'Kavita S.', role: 'Parent · Football', quote: 'My son went from shy beginner to team captain in two seasons. The coaches genuinely care about the child, not just the athlete.', initials: 'KS' },
  { name: 'Arjun M.', role: 'Athlete · Cricket', quote: 'The video analysis changed my batting completely. I finally understand what I was doing wrong at the crease.', initials: 'AM' },
  { name: 'Rehan & Family', role: 'Parents · Basketball', quote: 'Safe, professional and well-organised. Timings are reliable and communication is excellent.', initials: 'RF' },
  { name: 'Neha T.', role: 'Parent · Fitness', quote: 'The conditioning program built real confidence in my daughter. She’s fitter, calmer and sleeps better.', initials: 'NT' },
  { name: 'Coach Verified', role: 'External · Scout', quote: 'One of the most structured youth setups I’ve visited in the Delhi region. The pathway is clear.', initials: 'CV' },
]

// ── FAQs ──────────────────────────────────────────────────────
export const FAQS = [
  { q: 'How do admissions work?', a: 'Submit an enquiry through the form or WhatsApp. We’ll invite you for a free trial session, after which you can enrol in the batch that fits your child’s age and level.', group: 'Admissions' },
  { q: 'What are the batch timings?', a: 'Timings vary by sport and age group. See the Batch Timings page for the full schedule — most sessions run after school on weekday evenings, with fitness in the early morning.', group: 'Batch Timings' },
  { q: 'What is the minimum age to join?', a: 'Football starts at 6 years, cricket at 8, basketball at 10, and fitness is open category. Every program is grouped by age and ability.', group: 'Age Criteria' },
  { q: 'What are the fees?', a: 'Fees depend on the sport and the number of sessions per week. Share your details through the enquiry form and our team will send you the current fee structure.', group: 'Fees' },
  { q: 'What equipment does my child need?', a: 'For the first trial, comfortable sportswear and shoes are enough. Sport-specific gear (boots, pads, etc.) can be arranged once you enrol — we’ll guide you.', group: 'Equipment Required' },
  { q: 'Can we try before enrolling?', a: 'Yes. Every prospective athlete gets one free trial session so both the child and coaches can assess the right fit before you commit.', group: 'Trial Sessions' },
  { q: 'Are the coaches certified?', a: 'All head coaches hold recognised national or international licenses (AFC, BCCI, FIBA, NSCA) and are first-aid trained. Profiles are on the Coaching Team page.', group: 'Admissions' },
  { q: 'Is the academy safe for young children?', a: 'Safety is our priority — supervised sessions, first-aid-trained staff, secure premises, a supervised drop-off zone and clear child-protection protocols.', group: 'Admissions' },
]

// ── "How it works" — enrolment journey ────────────────────────
export const JOURNEY = [
  { step: '01', title: 'Enquire', desc: 'Send an enquiry through the form or WhatsApp with your child’s age and preferred sport.' },
  { step: '02', title: 'Free trial', desc: 'Come in for a no-obligation trial session so you and the coaches can find the right fit.' },
  { step: '03', title: 'Enrol', desc: 'Pick the batch and schedule that works, complete a simple enrolment and you’re in.' },
  { step: '04', title: 'Train & compete', desc: 'Follow a structured plan, track progress each term and represent the academy.' },
]

// ── WhatsApp helper ───────────────────────────────────────────
export const waLink = (message = 'Hi! I’d like to enquire about the sports academy.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
