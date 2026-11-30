/*
 * Walsh Honor Band — Midwest Clinic digital program
 * ------------------------------------------------------------------
 * SINGLE SOURCE OF CONTENT for every draft layout.
 * Anything with `placeholder: true` (or text in [brackets]) is mock
 * copy and needs to be replaced with verified information.
 *
 * Photos: set `photo: "images/whatever.webp"` (path relative to the site
 * root) on any person/piece/band entry. When `photo` is empty, each draft
 * falls back to a generated placeholder graphic.
 */
window.PROGRAM = {
  concert: {
    ensemble: "Walsh Middle School Honor Band",
    shortName: "Walsh Honor Band",
    event: "The 80th Annual Midwest Clinic",
    eventSub: "International Band & Orchestra Conference",
    // Source: midwestclinic.org schedule of events (verify before printing)
    date: "Thursday, December 17, 2026",
    time: "1:30 – 2:20 PM",
    venue: "McCormick Place West",
    room: "Room W375E",
    city: "Chicago, Illinois",
    school: "Walsh Middle School",
    district: "Round Rock ISD",
    hometown: "Round Rock, Texas",
    conductor: "Jennifer Bergeron",
    motto: "The way we do anything is the way we do everything!",
    donateUrl: "https://donate.walshband.com",
    siteUrl: "https://walshband.com",
  },

  welcome: {
    placeholder: true,
    heading: "Welcome to Chicago",
    body: "[Draft] Thank you for joining us for this once-in-a-lifetime performance. Being invited to perform at The Midwest Clinic is one of the highest honors a school band can receive, and these students have earned every moment on this stage through thousands of hours of practice, sectionals, and Friday rehearsals. This is the second time in its history that the Walsh Honor Band has performed at The Midwest Clinic. We are so proud of them — and so grateful to the families, teachers, and community who made this trip possible.",
    signedBy: "Jennifer Bergeron, Stone Wang, Zachary Glaser & Chris Fauries",
  },

  // ---- Program order (10 pieces) ----------------------------------------
  // `placeholder: true` = some text is still mock. `sources` = where real info came from.
  pieces: [
    {
      title: "Crosswalk",
      composer: "Dennis Llinás",
      composerPhoto: "images/composers/dennis-llinas.webp",
      year: "2026",
      grade: 4,
      duration: "6:00",
      description: "Crosswalk is a piece inspired by various street musicians throughout my life. As I have listened to these musicians, I am often impressed by their creativity. I wanted to bring something like this to the concert band stage while adding a theatrical element to the piece. The piece begins with a percussionist on buckets and incorporates other types of street music including a quote from Bach's Well-Tempered Klavier, jazz, tango, and banda.\n\nThis piece was commissioned by the Walsh Band Program for its world premiere at The Midwest Clinic.",
      composerBio: "[Draft] Dennis Llinás is a Cuban-Colombian conductor and composer and the Director of Bands at the University of Oregon, where he conducts the Wind Ensemble and oversees the band area. A native of Hialeah, Florida, he studied at Florida International University and The University of Texas. He is also one of the mentors Mr. Glaser credits with shaping his own teaching.",
      why: "[Draft] We open with Crosswalk because it is pure energy from the very first beat — and because Dr. Llinás was one of Mr. Glaser's mentors, it felt like the right way to begin.",
    },
    {
      title: "Dystopia",
      composer: "Jay Coles",
      composerPhoto: "images/composers/jay-coles.webp",
      year: "2017",
      grade: 1,
      duration: "2:25",
      description: "Imagine the most perfect, happiest world you can think of — that's a utopia. A dystopia is the exact opposite. It's an imaginary world where something has gone seriously wrong. It's a place filled with unfair rules, mystery, or total chaos, where the future feels completely uncertain and the people have to stick together to survive.\n\nThis dark and brooding piece takes us on a journey through a world filled with deep mystery and uncertainty, where nobody knows what tomorrow will bring. Filled with driving rhythms, blazing dissonances, and rapid-fire full band moments, this dramatic piece places us right at the center of the action.",
      composerBio: "[Draft] Jay Coles writes music for young bands that is unique yet accessible, and has quickly become one of the most-played new voices in the concert band world. Dystopia, published by C. Alan Publications, was selected as a 2017–18 J.W. Pepper Editor's Choice.",
      why: "[Draft] Dystopia asks our students to play with intensity and control at the same time. Every section has a role in the story's escape, and it has become a band favorite.",
      sources: ["https://c-alanpublications.com/dystopia/"],
    },
    {
      title: "Rozana",
      composer: "Reena Esmail",
      composerPhoto: "images/composers/reena-esmail.webp",
      year: "2025",
      grade: 2,
      duration: "4:00",
      description: "The title, Rozana, is a Hindi word meaning “daily” or “day after day” — a nod to the rituals, habits, and small acts that quietly shape our lives. These are the things that, over time, become inseparable from who we are. It can be food, faith, art, love, connection, purpose — anything that sustains us. Rozana invites listeners to reflect: What is your daily habit? What gives you strength to face each day?",
      composerBio: "[Draft] Reena Esmail works between the worlds of Indian and Western classical music, and brings communities together through the creation of equitable musical spaces. She holds degrees from The Juilliard School and the Yale School of Music, and her music is performed by orchestras, choirs, and ensembles around the world.",
      why: "[Draft] Rozana teaches us to listen. There is nowhere to hide in its long, connected phrases, and it has taught our band to sing in a way it never had before.",
      sources: ["https://www.jwpepper.com/rozana-11628239/p"],
    },
    {
      title: "Ogres and Goblins and Trolls, Oh My!",
      composer: "Julie Giroux",
      composerPhoto: "images/composers/julie-giroux.webp",
      year: "2025",
      grade: 4,
      duration: "4:15",
      description: "Imagine walking into a dark, enchanted forest. The trees are twisting around you, and suddenly, you realize you aren't alone. Ogres and Goblins and Trolls, Oh My! is a thrilling, cinematic escapade that plunges the ensemble into a whimsical yet perilous mythical world. Through character-driven motifs, listeners can easily track the lumbering heavy steps of ogres, the frantic, mischievous scurrying of goblins, and the menacing rumblings of trolls. Filled with colorful orchestration and high-energy pacing, this piece is a brilliant, action-packed adventure from the first note to the final, breathless escape.",
      composerBio: "[Draft] Julie Giroux is an American composer and orchestrator whose career began in film and television scoring. She has written well over a hundred works for wind band, published through her own company, Giroux Music, and her music is performed by ensembles of every level around the world.",
      why: "[Draft] Because band should be fun! The sound effects and big personality let our students show the audience how much they love making music together.",
      sources: ["https://www.girouxmusic.com/products/ogres-and-goblins-and-trolls-oh-my"],
    },
    {
      title: "Simple Suite",
      composer: "Tyler S. Grant",
      composerPhoto: "images/composers/tyler-s-grant.webp",
      year: "2026",
      grade: 2,
      duration: "4:15",
      description: "Simple Suite for Band is a four-movement work designed to be a versatile showpiece for developing ensembles. I have long admired many of the iconic suites written for concert band: Mini-Suite by Morton Gould, Symphonette for Band by Frank Erickson, and of course the many suites of Gustav Holst, to name just a few. When Jared Brockmeyer approached me about contributing my own work to the repertoire, I was thrilled for the opportunity to craft a suite that would introduce young ensembles to a wide variety of meters, keys, and styles.\n\nThe work opens with “Intrada” (B-flat Major, 4/4), a majestic and confident introduction that sets a bold, ceremonial tone. Next comes the mischievous and comical “Dance” (C minor, 6/8), full of playful energy and rhythmic sparkle. The third movement, “Song” (E-flat Major, 3/4), provides a lyrical contrast, featuring a luscious, sweeping melody passed through every section of the ensemble. The suite concludes with a quick-paced “March” (F Major, 2/2), offering an exciting yet achievable introduction to cut-time while reprising material from the opening movement.",
      composerBio: "[Draft] Tyler S. Grant is an internationally recognized composer, arranger, conductor, and clinician of music for concert bands, orchestras, and chamber ensembles of all levels. His music appears regularly on region and all-state programs and Editor's Choice lists, and has been performed at The Midwest Clinic, Carnegie Hall, and the Macy's Thanksgiving Day Parade. He credits his mentor Brian Balmages as pivotal to his success.",
      why: "[Draft] Simple music is never easy. Each movement puts our tone, balance, and blend on full display — and it is a thrill to play this year's Buehlman Prize winner at the clinic that awarded it.",
      sources: ["https://www.alfred.com/products/simple-suite-for-band-98-tsgb047", "https://www.alfred.com/pages/authors/tyler-grant-a1O6S00000GfjxSUAR"],
    },
    {
      title: "Frequency",
      composer: "Minoo Dixon",
      composerPhoto: "images/composers/minoo-dixon.webp",
      year: "2025",
      grade: 4,
      duration: "4:00",
      description: "“When it feels right, nod your head to the beat.” — Minoo Dixon, 2025",
      composerBio: "[Draft] Minoo Dixon (b. 1999) is an Asian-American composer recognized by ASCAP and the National Federation of Music Clubs, writing exciting music meant to be enjoyed by performers and audience alike. He grew up in Suwanee, Georgia, studied at Berklee College of Music, and earned his composition degree at New England Conservatory under Michael Gandolfi.",
      why: "[Draft] Frequency is a lesson in rhythmic precision. Every player has to lock in with the percussion groove, and when it clicks, the whole band moves as one.",
      sources: ["https://www.jwpepper.com/frequency-11665008/p", "https://www.minoodixon.com/about"],
    },
    {
      title: "Pale Blue Dot",
      composer: "James M. David",
      composerPhoto: "images/composers/james-m-david.webp",
      year: "2025",
      grade: 2,
      duration: "4:30",
      description: "Pale Blue Dot: A Song for Carl is a tribute to visionary American writer and scientist Carl Sagan. In 1977, the Voyager I spacecraft left Earth on a one-way journey beyond our solar system. In 1990 and at the suggestion of Sagan, it took a photograph of the Earth some six billion miles away which appeared as a tiny blue dot in a massive emptiness. The blue coloration comes from distortion of the planet's atmosphere — the thin layer of gasses that has supported all life, human or otherwise.\n\nMy short work for concert band depicts Voyager's flight in two parts: first, leaving the earth and breaking beyond the solar system, and second, looking backward at home in its fragility. Hopefully, a sense of both optimism and apprehension are captured as we all continue to cling to our sacred, beautiful, damaged, pale, blue dot.",
      composerBio: "[Draft] James M. David (b. 1978) is an American composer and professor of music theory and composition at Colorado State University. His works for winds — including Urban Light, Ghosts of the Old Year, and Two-Lane Blacktop — are performed widely, and he has described Pale Blue Dot as his best work for young band to date.",
      why: "[Draft] Pale Blue Dot is the emotional heart of our program. Once our students read Carl Sagan's words about the photograph, the music took on a whole new meaning for them.",
      sources: ["https://www.windrep.org/Pale_Blue_Dot"],
    },
    {
      title: "Street Music",
      composer: "Aakash Mittal",
      composerPhoto: "images/composers/aakash-mittal.webp",
      year: "2026",
      grade: 4,
      duration: "3:30",
      description: "From bucket drumming in Times Square and Haitian Rara bands in Port-au-Prince to dholis playing during Kolkata's Durga Pooja, I have encountered people from all walks of life gathering to make sound together. This music often defies category. It is rarely found in the concert hall. It is more performative than a jam session, less transactional than busking. It can include a person with years of instrumental training and someone who is playing an instrument for the first time. Not knowing what to call it I affectionately refer to these sonic experiences as Street Music. Street Music for Wind Ensemble is my latest tribute to this form of communal music making.\n\nThe piece begins with punctuated hits and quickly transitions into a percussion groove reminiscent of outdoor Indian drumming. The second half of the piece drops the listener into the New York subway system where you might encounter a brass band, hip hop beats and singer-songwriters. It is here that any number of people may take an improvised solo bringing our listening deeply into the current moment. Most of the piece was written using a single pentatonic mode. This series of notes hints at both south Asian raga and the blues while being neither. It is a scale that I love to use when I am playing music collectively with other people. And so, in homage to that part of each of us that needs to make some noise, I hope you enjoy Street Music for Wind Ensemble.",
      composerBio: "[Draft] Aakash Mittal is a saxophonist and composer whose music explores the meeting points of jazz, Hindustani classical music, and contemporary composition. His works for winds include Salt March, Three Songs of Bengal, and Poorvi: An Evening Raga, published by Murphy Music Press.",
      why: "[Draft] Street Music lets the band groove. It pushed our students to explore new rhythms and colors, and it reminds us that music lives everywhere — not just on the concert stage.",
      sources: ["https://www.windrep.org/Aakash_Mittal"],
    },
    {
      title: "The Way We Do Anything...",
      composer: "Randall Standridge",
      composerPhoto: "images/composers/randall-standridge.webp",
      year: "2026",
      grade: 3,
      duration: "3:00",
      description: "Commissioned by the Walsh Band Program for its world premiere at The Midwest Clinic, The Way We Do Anything is a vibrant celebration of intentionality, resilience, and the transformative power of daily habits.\n\nThe work takes its title and driving philosophy from the Walsh Band's core mantra: “The way we do anything is the way we do everything.” These words serve as both an artistic standard and a personal compass. In the band room, this philosophy means rejecting shortcuts and bringing focus, pride, and care to every single note, every rehearsal, and every interaction. Beyond the podium, it serves as a vital anchor through life's personal challenges and a steady reminder to keep moving forward, putting one foot in front of the other with purpose and grace.\n\nMusically, Standridge translates this ethos into a work defined by relentless energy, rhythmic drive, and unbridled joy. The piece pulses with optimism and forward momentum, capturing the spirit of an ensemble united by a shared commitment to excellence. Through soaring melodies, crisp articulation, and radiant brass fanfares, The Way We Do Anything honors the truth that greatness is never an accident, instead it is built in the small, everyday details that define who we are.",
      composerBio: "[Draft] Randall Standridge (b. 1976) earned his bachelor's and master's degrees from Arkansas State University and served as Director of Bands at Harrisburg High School in Arkansas from 2001 to 2013 before becoming a full-time composer and marching arts designer. His music is performed internationally, appears in the Teaching Music Through Performance in Band series, and has been featured many times at The Midwest Clinic. He also leads the unBroken Project, a musical initiative about mental health.",
      why: "[Draft] This one is personal: our motto is in the title. Hearing our students play music written about who they are as a band is something we will never forget.",
      sources: ["https://www.randallstandridge.com/about"],
    },
    {
      title: "Dancing in the Sun",
      composer: "Nathan Hervey",
      composerPhoto: "images/composers/nathan-hervey.webp",
      year: "2026",
      grade: 2,
      duration: "3:00",
      description: "Dancing is an activity that reaches across time, culture and humanity. It has been present in every moment throughout history and is a unique human quality. “Dancing in the Sun” is a piece about having fun. Personally, dancing is a way to express joy, give humor or boost my mood if I am feeling down. We've all heard the old adage, “dance like no one is watching.” When we do that, we express the fullest sense of ourselves in that moment by moving our body in ways unique to us and who we are as people.\n\nDancing has long been associated with good times, and brings people together. There is something about dancing that brings joy, and lifts your mood, which is what I intend when musicians perform this piece and audience members listen. I hope you are uplifted by performing and listening to this music, and feel free to dance!",
      composerBio: "[Draft] Nathan Hervey is a composer of music for concert band whose works, including Sonic Pathways and Everyday Heroes, are published by Randall Standridge Music and C.L. Barnhouse. His music is known for its bright energy, singable melodies, and parts that let every section of a young band shine.",
      why: "[Draft] We wanted to end the way we feel about this trip: joyful, bright, and grateful. Dancing in the Sun sends everyone out of the hall smiling.",
      sources: ["https://www.jwpepper.com/dancing-in-the-sun-11684712/p"],
    },
  ],

  // ---- Full band photo --------------------------------------------------
  // Tie & sash colors from the official section photos. Each section wears one.
  tieColors: {
    gold:   "#D2A93A",
    purple: "#6B3FA0",
    blue:   "#2D5BD0",
    green:  "#13804F",
    red:    "#C4153A",
    teal:   "#118A7E",
  },
  sectionColor: {
    "Flute": "gold", "Oboe": "purple", "Bassoon": "blue", "Clarinet": "green",
    "Bass Clarinet": "blue", "Alto Saxophone": "red", "Tenor Saxophone": "red",
    "Baritone Saxophone": "red", "Trumpet": "red", "Horn": "green", "Trombone": "blue",
    "Bass Trombone": "blue", "Euphonium": "gold", "Tuba": "purple", "Percussion": "teal",
  },

  // Official section photos. Each covers one or more roster sections, in roster order.
  sectionPhotos: [
    { id: "flute",         title: "Flutes",                 instruments: ["Flute"],
      rows: [["Front row", ["Hyein Lee", "Laura Zhao", "Joie Park", "Abbie Ding"]], ["Back row", ["Nancy Liu", "Ana Luisa Salcedo", "Amelie Pribadi", "Navni Prasad"]]] },
    { id: "double-reeds",  title: "Oboes & Bassoons",       instruments: ["Oboe", "Bassoon"],
      rows: [["Front row", ["Sofia Russell", "Zlata Karmalitova"]], ["Back row", ["Scarlet Mobley", "Chasity Coburn"]]] },
    { id: "clarinet",      title: "Clarinets",              instruments: ["Clarinet"],
      rows: [["Front row", ["Serena Wang", "Jake Hwang", "Connor Lee"]], ["Middle row", ["Jian Park", "Eshan Nair", "Elisabeth Terry"]], ["Back row", ["Niki Karthikeyan", "Aidan Vu", "Natalia Ybarra"]]] },
    { id: "bass-clarinet", title: "Bass Clarinets",         instruments: ["Bass Clarinet"],
      rows: [[null, ["Abhinav Kankanala", "Asmi Alex Thomas", "Gabriel Zhang"]]] },
    { id: "saxophone",     title: "Saxophones",             instruments: ["Alto Saxophone", "Tenor Saxophone", "Baritone Saxophone"],
      rows: [[null, ["Yuno Mishina", "Elli Hwang", "Vedha Vigneswaran", "Ekagra Saksham", "Hasini Hewa-Kasakarage", "Seungyu Kang"]]] },
    { id: "horn",          title: "Horns",                  instruments: ["Horn"],
      rows: [["Front row", ["SJ Kuk", "Tamanna Narayan", "Thoshika Gali"]], ["Back row", ["Elianna Ma-Zepeta", "Ethan Bergeron", "Neha Murali"]]] },
    { id: "trumpet",       title: "Trumpets",               instruments: ["Trumpet"],
      rows: [["Front row", ["Zack Bingham", "Everett Platt", "Sunwoo Jung", "Theo Nellans"]], ["Back row", ["Yenny Chae", "Malhar Bagal", "Jude Ferrero"]]] },
    { id: "trombone",      title: "Trombones",              instruments: ["Trombone", "Bass Trombone"],
      rows: [[null, ["Aaryesh Dasgupta", "Prisha Gupta", "Eli Shadle", "Sevi Cochran", "Rishi Kotha", "Miles Ledgerwood"]]] },
    { id: "euphonium",     title: "Euphoniums",             instruments: ["Euphonium"],
      rows: [[null, ["Aryav Bheemreddy", "Aiden Kim", "Senuka Abeysinghe"]]] },
    { id: "tuba",          title: "Tubas",                  instruments: ["Tuba"],
      rows: [[null, ["August Power", "Sofia Chaves de Araujo", "Ethan Fisher", "Darius Alagar"]]] },
    { id: "percussion",    title: "Percussion",             instruments: ["Percussion"],
      rows: [["Front row", ["Adam Haas", "Irene Renjith", "Adrian Meono-Monsivais"]], ["Middle row", ["Niyanth Raghuram", "Euisung Jung"]], ["Back row", ["Leo Dumapat", "William Wood", "Avery Tyler"]]] },
  ].map(g => ({ ...g, photo: `images/sections/${g.id}.webp` })),

  // Second, candid band photo (official Midwest photo shoot)
  bandPhotoCandid: { photo: "images/band-playground.webp", caption: "[Draft] “The best part isn't the stage — it's the people standing right next to you.” — Walsh Honor Band student", captionPlaceholder: true },

  bandPhoto: {
    photo: "images/full-band.webp",
    caption: "[Draft] “Every one of these musicians chose to do the small things well. Today, all of those small things add up to something big.” — Jennifer Bergeron",
    captionPlaceholder: true,
  },

  // ---- Roster by instrument (from the Nov 17, 2026 Fall Concert program) --
  sections: [
    { instrument: "Flute", players: ["Abbie Ding", "Hyein Lee", "Nancy Liu", "Joie Park", "Navni Prasad", "Amelie Pribadi", "Ana Luisa Salcedo", "Laura Zhao"] },
    { instrument: "Oboe", players: ["Chasity Coburn", "Scarlet Mobley"] },
    { instrument: "Bassoon", players: ["Zlata Karmalitova", "Sofia Russell"] },
    { instrument: "Clarinet", players: ["Jake Hwang", "Niki Karthikeyan", "Connor Lee", "Eshan Nair", "Jian Park", "Elisabeth Terry", "Aidan Vu", "Serena Wang", "Natalia Ybarra"] },
    { instrument: "Bass Clarinet", players: ["Asmi Alex Thomas", "Abhinav Kankanala", "Gabriel Zhang"] },
    { instrument: "Alto Saxophone", players: ["Elli Hwang", "Yuno Mishina", "Ekagra Saksham", "Vedha Vigneswaran"] },
    { instrument: "Tenor Saxophone", players: ["Hasini Hewa-Kasakarage"] },
    { instrument: "Baritone Saxophone", players: ["Seungyu Kang"] },
    { instrument: "Horn", players: ["Ethan Bergeron", "Thoshika Gali", "SJ Kuk", "Elianna Ma-Zepeta", "Neha Murali", "Tamanna Narayan"] },
    { instrument: "Trumpet", players: ["Malhar Bagal", "Zack Bingham", "Yenny Chae", "Jude Ferrero", "Sunwoo Jung", "Theo Nellans", "Everett Platt"] },
    { instrument: "Trombone", players: ["Sevi Cochran", "Prisha Gupta", "Rishi Kotha", "Miles Ledgerwood", "Eli Shadle"] },
    { instrument: "Bass Trombone", players: ["Aaryesh Dasgupta"] },
    { instrument: "Euphonium", players: ["Senuka Abeysinghe", "Aryav Bheemreddy", "Aiden Kim"] },
    { instrument: "Tuba", players: ["Darius Alagar", "Sofia Chaves de Araujo", "Ethan Fisher", "August Power"] },
    { instrument: "Percussion", players: ["Leo Dumapat", "Adam Haas", "Euisung Jung", "Adrian Meono-Monsivais", "Niyanth Raghuram", "Irene Renjith", "Avery Tyler", "William Wood"] },
  ],

  // Optional per-student details, keyed by name. Anything missing falls back
  // to a placeholder in the drafts. Example:
  // "Abbie Ding": { grade: 8, photo: "images/students/abbie-ding.jpg", quote: "..." }
  students: {},

  // ---- Directors --------------------------------------------------------
  directors: [
    {
      name: "Jennifer Bergeron",
      role: "Director of Bands",
      photo: "images/staff/jennifer-bergeron.webp",
      teaches: "Honor Band · assists Symphonic & Concert Bands",
      bio: `Jennifer Bergeron is in her twenty-first year of teaching and has been a band director at Walsh Middle School in Round Rock, Texas since 2012.

Ms. Bergeron's bands at Walsh have consistently been awarded unanimous first division ratings, Best in Class, and Overall Outstanding Band honors at festivals around the state. The Walsh Honor Band was selected to perform at The Midwest Clinic in December 2021 in Chicago, IL. The program at Walsh consistently earns the distinction as a National Winner in the Foundation for Music Education's Mark of Excellence Competition. In 2019 and 2025, the Walsh Honor Band was recognized in the top 10 CCC bands in the state of Texas. In 2018, the Walsh percussion ensemble was featured at the Percussive Arts Society International Convention as the middle school division winner of the International Percussion Ensemble Competition. Ms. Bergeron is a frequent guest clinician and lecturer.

Under Ms. Bergeron's direction, the students at Walsh have multiple opportunities each year to participate in solo recitals and a prolific chamber music program, as well as concert bands. She is honored to share her passion for music and learning with the Walsh students each day and has the great pleasure of being supported by an outstanding staff who reflect the same desire to provide quality music education.

Ms. Bergeron received her Bachelor of Music Education degree from Louisiana State University, where she participated in numerous performing groups including the Wind Ensemble under the direction of Frank Wickes.`,
      quote: "[Draft] Nothing about today happened by accident. These students chose, again and again, to do the small things well — and that is what you are hearing.",
      quotePlaceholder: true,
    },
    {
      name: "Stone Wang",
      role: "Assistant Director of Bands",
      photo: "images/staff/stone-wang.webp",
      teaches: "Symphonic Band · assists Honor & Concert Bands",
      bio: `Stone Wang is a Texas native who grew up in Houston. Mr. Wang attended The University of Texas at Austin, where he studied horn under Pat Hughes and received his Bachelor's degree in Music Studies. During his time at UT, he performed in many ensembles including the UT Wind Ensemble under the direction of Jerry Junkin.

Mr. Wang's teaching experience includes a diverse range of students and ensembles. He has been a part of the Phantom Regiment Drum and Bugle Corps brass education staff since the 2019 Drum Corps International season, and is a regular consultant, choreographer, and adjudicator of the marching arts.

Mr. Wang is grateful to be a part of the Walsh Band family and is excited to share his love for music, learning, and community with the students, parents, and teachers of the Walsh Band. In his spare time, he enjoys learning new recipes, lifting weights, reading, and taking naps under the sun in his backyard.`,
      quote: "[Draft] My favorite part of this journey has been watching these students learn to truly listen to each other. That is where the magic happens.",
      quotePlaceholder: true,
    },
    {
      name: "Zachary Glaser",
      role: "Assistant Director of Bands",
      photo: "images/staff/zachary-glaser.webp",
      teaches: "Concert & Intermediate Bands · assists Honor & Symphonic Bands",
      bio: `Zachary Glaser, a native of Salem, Oregon, holds a Bachelor of Music in Trombone Performance from Rice University, where he performed in the Shepherd School Symphony Orchestra under the direction of Larry Rachleff as well as numerous chamber groups in Houston. He earned a Master of Music in Wind Conducting Performance from the University of Oregon.

Mr. Glaser has taught a diverse range of ensembles spanning middle school, high school, and collegiate levels, including concert bands, jazz ensembles, chamber groups, and marching bands, as well as conducting and leadership courses. His musical and educational philosophies have been shaped by mentors including Allen Barnhill, Dr. Dennis Llinás, Jerry Hou, Todd Zimbelman, and Carson Keeble.

At Walsh, Mr. Glaser is excited to inspire and nurture the musical talents of his students, fostering a love of music that will last a lifetime. In his leisure time he enjoys reading, cooking, tending to his house plant collection, and discovering new hiking trails.`,
      quote: "[Draft] Every rehearsal, these musicians showed up curious and ready to work. I am so proud of who they have become, on and off the stage.",
      quotePlaceholder: true,
    },
    {
      name: "Chris Fauries",
      role: "Percussion Director",
      photo: "images/staff/chris-fauries.webp",
      teaches: "Percussion · all Walsh bands",
      bio: `[Draft] Chris Fauries is the Percussion Director at Walsh Middle School, where he works with percussionists in every Walsh band and coaches the program's percussion ensembles.

[Draft] Add a few sentences about your background: where you studied, performing and teaching experience, and how long you have been part of the Walsh Band family.`,
      quote: "[Draft] Percussion is a team sport. Watching these students lock in together, and lift the whole band with them, is the best part of my job.",
      quotePlaceholder: true,
    },
  ],

  // ---- Private lesson staff (from the Fall Concert program) -------------
  lessonStaff: [
    { name: "Beth Behning", instrument: "Flute", photo: "images/staff/beth-behning.webp" },
    { name: "Ji Soo Yoon", instrument: "Flute", photo: "images/staff/ji-soo-yoon.webp" },
    { name: "Danny Cruz", instrument: "Oboe", photo: "images/staff/danny-cruz.webp" },
    { name: "Daniel Zaldana", instrument: "Bassoon", photo: "images/staff/daniel-zaldana.webp" },
    { name: "Sam Spidle", instrument: "Clarinet", photo: "images/staff/sam-spidle.webp" },
    { name: "Kevin Gibbs", instrument: "Saxophone", photo: "images/staff/kevin-gibbs.webp" },
    { name: "Dustin Hunter", instrument: "Saxophone", photo: "images/staff/dustin-hunter.webp" },
    { name: "Gilbert Elorreaga", instrument: "Trumpet", photo: "images/staff/gilbert-elorreaga.webp" },
    { name: "Dr. Emily Tourgeman", instrument: "Trumpet", photo: "images/staff/emily-tourgeman.webp" },
    { name: "Eileen Kane", instrument: "Horn", photo: "images/staff/eileen-kane.webp" },
    { name: "Alex Doolittle", instrument: "Trombone & Low Brass", photo: "images/staff/alex-doolittle.webp" },
    { name: "Ian Vinciguerra", instrument: "Trombone", photo: "images/staff/ian-vinciguerra.webp" },
    { name: "Miguel Gonzales", instrument: "Euphonium", photo: "images/staff/miguel-gonzales.webp" },
    { name: "Zach Bixler", instrument: "Tuba", photo: "images/staff/zach-bixler.webp" },
    { name: "Jane Botkin", instrument: "Percussion", photo: "images/staff/jane-botkin.webp" },
    { name: "Conor Nolan", instrument: "Percussion", photo: "images/staff/conor-nolan.webp" },
  ],
  lessonStaffIntro: "[Draft] Our wonderful team of private lesson teachers hold bachelor's, master's, and doctoral degrees from some of the best music institutions in America, including The Juilliard School, The University of Texas, The University of Michigan, Indiana University, Yale University, Louisiana State University, and more.",
  lessonStaffBioPlaceholder: "[Draft] A short paragraph about this teacher's background, performing career, and how long they have taught Walsh students.",

  // ---- Administration -------------------------------------------------
  administration: [
    { name: "Rudy Reyes", role: "Principal, Walsh Middle School" },
    { name: "Jager Loyde", role: "RRISD Fine Arts Director of Instrumental Music" },
    { name: "Tim Lowke", role: "RRISD Fine Arts Director of Visual & Performing Arts" },
  ],

  // About the Walsh Band program (Draft 6) — PLACEHOLDER, director to write
  aboutProgram: {
    heading: "The Walsh Band Program",
    body: `[Draft] The Walsh Middle School Band program in Round Rock, Texas, serves students in sixth through eighth grade across four concert bands — Honor, Symphonic, Concert, and Intermediate — along with a thriving chamber music program and solo recitals throughout the year.

[Draft] Walsh bands consistently earn unanimous first division ratings, Best in Class, and Overall Outstanding Band honors. The program is a regular National Winner in the Foundation for Music Education's Mark of Excellence competition, was named a top-10 CCC band in Texas in 2019 and 2025, and sent its percussion ensemble to the Percussive Arts Society International Convention in 2018. The Honor Band first performed at The Midwest Clinic in 2021.

[Draft] None of it happens without our families, our private lesson teachers, and the Round Rock ISD administrators and Walsh staff who believe in what music does for kids. Together, we hold to a simple idea: the way we do anything is the way we do everything.`,
    placeholder: true,
  },

  // Thank-you letter to the 2025–2026 Honor Band, the ensemble whose recording earned the invitation (Draft 6) — PLACEHOLDER
  qualifyingBand: {
    photo: "images/band-2025-26.webp",
    caption: "The 2025–2026 Walsh Honor Band",
    letterHeading: "To the 2025–2026 Honor Band",
    letter: `[Draft] Dear 2025–2026 Honor Band,

An invitation to perform at The Midwest Clinic begins with a recording — and that recording is yours. Every sectional, every early-morning rehearsal, and every time you chose to fix one more measure is part of what happens on this stage today.

Many of you have moved on to high school bands, and we hope you know you are still part of this one. The musicians performing today are standing on the foundation you built.

Thank you for your hard work, your kindness to each other, and your belief in what we could do together. We are so proud of you.`,
    signedBy: "[Draft] Jennifer Bergeron, Stone Wang, Zachary Glaser & Chris Fauries",
    placeholder: true,
  },

  // Directors together, shown in the closing section
  directorsPhoto: { photo: "images/directors.webp", width: 1600, height: 918, caption: "The Walsh Band directors: Stone Wang, Jennifer Bergeron, Zachary Glaser, and Chris Fauries" },

  thanks: "[Draft] The driving force behind every successful student is a family who truly values their child's education. The Walsh Band staff extends our heartfelt thanks to all parents for their continued support and commitment to their child's musical journey. We are deeply grateful for everything you do to make the Walsh Band program thrive.",
};

/* ---------- Student headshots ----------
 * Cropped from the official Midwest section photos (images/students/<instrument>-N.webp,
 * numbered left to right in each section photo). Pairings confirmed by the director.
 */
(function () {
  const P = window.PROGRAM;
  // Background-blurred, hand-retouched headshots (unblurred originals are in git history).
  const photos = {
    "Scarlet Mobley": "oboe-1",
    "Chasity Coburn": "oboe-2",
    "Zlata Karmalitova": "bassoon-2",
    "Sofia Russell": "bassoon-1",
    "Amelie Pribadi": "flute-6",
    "Abbie Ding": "flute-7",
    "Hyein Lee": "flute-1",
    "Ana Luisa Salcedo": "flute-4",
    "Nancy Liu": "flute-2",
    "Joie Park": "flute-5",
    "Laura Zhao": "flute-3",
    "Navni Prasad": "flute-8",
    "Serena Wang": "clarinet-3",
    "Niki Karthikeyan": "clarinet-2",
    "Jian Park": "clarinet-1",
    "Eshan Nair": "clarinet-4",
    "Connor Lee": "clarinet-9",
    "Jake Hwang": "clarinet-6",
    "Elisabeth Terry": "clarinet-7",
    "Natalia Ybarra": "clarinet-8",
    "Aidan Vu": "clarinet-5",
    "Zack Bingham": "trumpet-1",
    "Yenny Chae": "trumpet-2",
    "Jude Ferrero": "trumpet-6",
    "Malhar Bagal": "trumpet-4",
    "Sunwoo Jung": "trumpet-5",
    "Theo Nellans": "trumpet-7",
    "Everett Platt": "trumpet-3",
    "Elianna Ma-Zepeta": "horn-1",
    "SJ Kuk": "horn-2",
    "Ethan Bergeron": "horn-3",
    "Thoshika Gali": "horn-6",
    "Neha Murali": "horn-5",
    "Tamanna Narayan": "horn-4",
    "Elli Hwang": "alto-saxophone-2",
    "Yuno Mishina": "alto-saxophone-1",
    "Vedha Vigneswaran": "alto-saxophone-3",
    "Ekagra Saksham": "alto-saxophone-4",
    "Hasini Hewa-Kasakarage": "tenor-saxophone-1",
    "Seungyu Kang": "baritone-saxophone-1",
    "Abhinav Kankanala": "bass-clarinet-1",
    "Asmi Alex Thomas": "bass-clarinet-2",
    "Gabriel Zhang": "bass-clarinet-3",
    "Aaryesh Dasgupta": "bass-trombone-1",
    "Prisha Gupta": "trombone-1",
    "Miles Ledgerwood": "trombone-5",
    "Sevi Cochran": "trombone-3",
    "Rishi Kotha": "trombone-4",
    "Eli Shadle": "trombone-2",
    "Senuka Abeysinghe": "euphonium-3",
    "Aiden Kim": "euphonium-2",
    "Aryav Bheemreddy": "euphonium-1",
    "August Power": "tuba-1",
    "Sofia Chaves de Araujo": "tuba-2",
    "Ethan Fisher": "tuba-3",
    "Darius Alagar": "tuba-4",
    "Leo Dumapat": "percussion-1",
    "William Wood": "percussion-4",
    "Niyanth Raghuram": "percussion-3",
    "Adam Haas": "percussion-2",
    "Irene Renjith": "percussion-5",
    "Euisung Jung": "percussion-6",
    "Avery Tyler": "percussion-7",
    "Adrian Meono-Monsivais": "percussion-8",  };
  Object.keys(photos).forEach(name => {
    P.students[name] = Object.assign({ photo: `images/students/${photos[name]}.webp`, photoConfirmed: true }, P.students[name] || {});
  });
})();

/* Real student quotes (Midwest Program Quote form, Nov 25–28, 2026). Still marked [Draft] until approved. */
const REAL_QUOTES = {
  "Gabriel Zhang": "[Draft] Performing at the Midwest Clinic is an absolute wonder to me, and honor band has been really fun and engaging. I've put in a lot of hard work into band and I think it's been paying off really well. I couldn't be happier to be in this amazing band!",
  "Leo Dumapat": "[Draft] Hard work pays off, with amazing satisfaction.",
  "Aiden Kim": "[Draft] Its such a wonderful experience to perform at the Midwest Clinic!",
  "Amelie Pribadi": "[Draft] For me, music is such an important part of my life and it's one of the ways I can express feelings and emotions. Being able to share our music and play at Midwest is a great honor, and to be able to convey the story of each piece we play together.",
  "Senuka Abeysinghe": "[Draft] Going into middle school, one of my biggest goals was to be in the Walsh Honor Band and I couldn't be happier to be in such a great band and have the chance to perform at the Midwest Clinic. Performing at the Midwest Clinic is an absolute dream and it shows that the hard work I have put into playing my instrument really has paid off.",
  "Jake Hwang": "[Draft] This once-in-a-lifetime opportunity to perform at the Midwest Clinic has shown me what it feels like to work really hard for something I truly want to achieve.",
  "Navni Prasad": "[Draft] Playing at The Midwest Clinic means to me that teamwork and dedication can lead to amazing opportunities and experiences, even if it seems impossible at such a young age!",
  "Laura Zhao": "[Draft] The Midwest Clinic isn't just a concert, it's the mirror of every tough rehearsal, every early morning sectional, and every measure we have truly perfected together.",
  "Elianna Ma-Zepeta": "[Draft] Being in the Walsh band is such an honor and a joy! I'm so grateful I get the opportunity to perform with all these wonderful people, band is truly where the magic happens!",
  "Aidan Vu": "[Draft] The Midwest clinic is going to be really special to me, because it shows that us, as a middle school band, are one of the best in the world, and that we get to be right up there with the big leagues.",
  "Sofia Chaves de Araujo": "[Draft] This brand new opportunity to play in Chicago is an extraordinary opportunity for all of the 2026-2027 Honor Band students. Let's show off our dedication to this!",
  "Niki Karthikeyan": "[Draft] Everything happens for a reason, and all the hours of practicing will lead to this amazing moment!",
  "Nancy Liu": "[Draft] Playing these remarkable pieces alongside such amazing musicians onstage would not only create lasting memories but also make me feel I have a purpose in life. This one-of-a-kind experience is an open door to a whole world of musical journeys, and I will commit to delivering my finest performance and step through that door satisfied, knowing I’ve left proof of living at all.",
  "Everett Platt": "[Draft] The experience of playing in the Walsh Honor Band is just phenomenal. We work hard and we support each other every day, and it's an amazing environment for growth and learning. Everyone knows everyone, the band directors are out of this world, and we can't have any better opportunities to showcase our musicianship than the Midwest Clinic! I love creating and telling stories through music with my friends and it's just amazing!",
  "SJ Kuk": "[Draft] Performing at the Midwest Clinic, I think, is a great opportunity as an individual and as a group to show the world how we make music together.",
  "Ana Luisa Salcedo": "[Draft] The band experience has been one of the best experiences of my life. I feel so fortunate to have abled to join the Walsh Honor Band this year. I hope to experience the same feeling again in my life!",
  "Zlata Karmalitova": "[Draft] I will be forever grateful for all the wonderful things I get to experience in this program, all the new friends, the most amazing music, and people we get to meet! This experience is just so meaningful in so many ways to me! It really brought me through my highest highs and my lowest lows, it just takes my mind off all the negative moments in my life. #Aquaphor!",
  "Hasini Hewa-Kasakarage": "[Draft] You never really understand what it's like to be in this program until you become a part of it and its legacy. We have made so many new friendships and amazing memories together in preparation for this concert, which makes me so thankful for this opportunity to play on the Midwest stage, as well as for the weeks of work that got us there.",
  "Irene Renjith": "[Draft] Going to Midwest is a huge accomplishment, and all of us in Honor Band got to do this not just because we're talented, but because we have worked so hard towards this. I'm so lucky to get to be a part of the band program, and I'm looking forward to the performance!",
  "Eli Shadle": "[Draft] Being invited has been a tremendous honor, and I’m proud to be part of this group who has worked so hard to get here.",
};
Object.entries(REAL_QUOTES).forEach(([n, quote]) => { window.PROGRAM.students[n] = Object.assign(window.PROGRAM.students[n] || {}, { quote }); });

/* Students who play more than their roster instrument (shown on their card) */
Object.assign(window.PROGRAM.students["Yuno Mishina"], { instrumentLabel: "Soprano & Alto Saxophone" });
Object.assign(window.PROGRAM.students["Asmi Alex Thomas"], { instrumentLabel: "Bass & Contrabass Clarinet" });

/* ---------- Mock text for review ([Draft]) ----------
 * Made-up but realistic quotes and bios so the drafts read like a finished program.
 * Real text wins: set students[name].quote or lessonStaff[i].bio and the mock is ignored.
 */
window.PROGRAM.mock = {
  studentQuotes: {
    "Hyein Lee": "[Draft] I used to be too nervous to play in front of my section. Now I'm playing in Chicago, and that still doesn't feel real.",
    "Laura Zhao": "[Draft] The flute section is like a second family. We've practiced the hard runs in Frequency together more times than I can count.",
    "Joie Park": "[Draft] My favorite moment is the silence right before the first note, when the whole band is breathing together.",
    "Abbie Ding": "[Draft] I want to remember this feeling forever — playing for people who love band as much as we do.",
    "Nancy Liu": "[Draft] Pale Blue Dot makes me think about how small we are, and how big it feels to play it together.",
    "Ana Luisa Salcedo": "[Draft] My whole family is in the audience today. I hope they can pick out the flutes!",
    "Amelie Pribadi": "[Draft] Every early-morning rehearsal was worth it for this moment.",
    "Navni Prasad": "[Draft] I learned that the way we do anything really is the way we do everything — even long tones.",
    "Sofia Russell": "[Draft] People always ask me what a bassoon is. Today I get to show them.",
    "Zlata Karmalitova": "[Draft] The low, sneaky bassoon parts in Ogres and Goblins are my favorite part of the whole program.",
    "Scarlet Mobley": "[Draft] Tuning the band is a lot of pressure, but I love being the note everyone listens for.",
    "Chasity Coburn": "[Draft] Rozana has the most beautiful oboe line. I get chills every time we play it.",
    "Serena Wang": "[Draft] Honor Band taught me that practicing isn't about being perfect. It's about getting a little better every day.",
    "Jake Hwang": "[Draft] I'm excited to hear the other groups at the clinic — and to try real Chicago deep-dish pizza.",
    "Connor Lee": "[Draft] Crosswalk is so fast that we joke our fingers need their own crosswalk.",
    "Jian Park": "[Draft] I never thought a middle school band could sound like this. I'm proud to be part of it.",
    "Eshan Nair": "[Draft] Sectionals were tough, but our clarinet section got so much closer this year.",
    "Elisabeth Terry": "[Draft] I hope someone in the audience hears us today and decides to start playing an instrument.",
    "Niki Karthikeyan": "[Draft] My favorite part is when the whole band crescendos together and the sound just fills the room.",
    "Aidan Vu": "[Draft] This is the biggest thing I've ever done. I'm nervous, but the good kind of nervous.",
    "Natalia Ybarra": "[Draft] Thank you to my parents for every ride to rehearsal. This one is for you.",
    "Abhinav Kankanala": "[Draft] Bass clarinets are the secret foundation of the band. You'd miss us if we were gone!",
    "Asmi Alex Thomas": "[Draft] Switching between bass and contrabass clarinet keeps me on my toes. I love that low rumble.",
    "Gabriel Zhang": "[Draft] Street Music has a groove that makes it really hard not to tap your foot while you play.",
    "Yuno Mishina": "[Draft] Getting to play soprano sax for this concert was a dream. I practiced my part every single night.",
    "Elli Hwang": "[Draft] Our sax section worked so hard this year, but we had a lot of fun doing it.",
    "Vedha Vigneswaran": "[Draft] I want to remember what it feels like to walk on stage with my best friends.",
    "Ekagra Saksham": "[Draft] Midwest showed me that if you put in the work, amazing things can happen.",
    "Hasini Hewa-Kasakarage": "[Draft] Being the only tenor sax means I have to be confident. This band helped me find that.",
    "Seungyu Kang": "[Draft] Bari sax holds everything down. Listen for the big low notes in Dystopia — that's us.",
    "Zack Bingham": "[Draft] The fanfare that opens Simple Suite is my favorite thing to play. It feels like announcing something important.",
    "Everett Platt": "[Draft] We practiced playing softly as much as playing loud. Trumpets can be gentle too!",
    "Sunwoo Jung": "[Draft] When I joined band in sixth grade, I didn't even know what Midwest was. Now we're here.",
    "Theo Nellans": "[Draft] I'm proud of how much our section listens to each other now.",
    "Yenny Chae": "[Draft] Chicago in December is freezing, but I'm too excited to notice.",
    "Malhar Bagal": "[Draft] This band taught me that every part matters, even the ones nobody notices.",
    "Jude Ferrero": "[Draft] I can't wait to look out from the stage and see everyone who came to hear us.",
    "SJ Kuk": "[Draft] People say horn is the hardest instrument, and that's exactly why I love it.",
    "Tamanna Narayan": "[Draft] The horn melody in Pale Blue Dot is my favorite moment of the whole concert.",
    "Thoshika Gali": "[Draft] I've grown so much as a musician this year — and as a person.",
    "Elianna Ma-Zepeta": "[Draft] When we're really together, our section sounds like one giant horn. That's the goal every rehearsal.",
    "Ethan Bergeron": "[Draft] Every time we play The Way We Do Anything..., I think about how far we've come since August.",
    "Neha Murali": "[Draft] I just hope we make Walsh proud today.",
    "Aaryesh Dasgupta": "[Draft] Bass trombone is all about that big, warm sound at the bottom. I love feeling it through the floor.",
    "Prisha Gupta": "[Draft] Ogres and Goblins is the most fun piece to play. You'll see why!",
    "Eli Shadle": "[Draft] Our slide positions had to be perfect for Frequency. We worked on it for weeks.",
    "Sevi Cochran": "[Draft] This is the coolest thing I've ever gotten to do, and I get to do it with my friends.",
    "Rishi Kotha": "[Draft] I learned to never give up on a hard passage. Eventually, it clicks.",
    "Miles Ledgerwood": "[Draft] Thank you to our directors and lesson teachers for believing in us.",
    "Aryav Bheemreddy": "[Draft] Euphonium might be the most underrated instrument in band. Listen for us!",
    "Aiden Kim": "[Draft] Playing at Midwest feels like the big game, except everyone's on the same team.",
    "Senuka Abeysinghe": "[Draft] The best part of this year was watching the whole band get better together.",
    "August Power": "[Draft] Tubas are the heartbeat of the band. If we're steady, everybody's steady.",
    "Sofia Chaves de Araujo": "[Draft] Carrying a tuba around Chicago is a workout, but it's worth it.",
    "Ethan Fisher": "[Draft] I'm going to remember this performance for the rest of my life.",
    "Darius Alagar": "[Draft] I love the moment at the end of a piece when the sound is still ringing and nobody moves.",
    "Adam Haas": "[Draft] Percussion gets to play the coolest instruments. Wait until you hear the sound effects in Ogres and Goblins.",
    "Irene Renjith": "[Draft] Frequency starts with percussion, so we set the groove for the whole band. No pressure!",
    "Adrian Meono-Monsivais": "[Draft] Moving all of our equipment is half the job. Playing it is the best half.",
    "Niyanth Raghuram": "[Draft] Counting rests is a skill too, and I've gotten really good at it this year.",
    "Euisung Jung": "[Draft] The mallet parts in Rozana are so delicate. I hope people listen closely.",
    "Leo Dumapat": "[Draft] Playing at Midwest is something I'll be telling people about for the rest of my life.",
    "William Wood": "[Draft] Our percussion section works like a team. Everyone knows exactly where they need to be.",
    "Avery Tyler": "[Draft] I hope the audience can feel how much fun we're having up here.",
  },
  staffBios: {
    "Beth Behning": "[Draft] Beth Behning is a flutist and teacher in the Austin area who has coached Walsh flute students for many years. She focuses on a beautiful, centered tone and strong fundamentals, and her students regularly perform in region bands and at solo and ensemble contests.",
    "Ji Soo Yoon": "[Draft] Ji Soo Yoon is a flutist who performs with chamber groups and orchestras throughout Central Texas. She loves helping young players find their own voice on the instrument and builds every lesson around tone, technique, and musical expression.",
    "Danny Cruz": "[Draft] Danny Cruz is an oboist and reed maker who teaches double-reed students across Round Rock ISD. He helps each student build a reliable reed and a confident sound, and he enjoys watching young oboists grow into leaders of their bands.",
    "Daniel Zaldana": "[Draft] Daniel Zaldana is a bassoonist who performs regularly in the Austin area. He has taught Walsh bassoonists for several seasons, guiding them from their very first notes to region and all-state audition music.",
    "Sam Spidle": "[Draft] Sam Spidle is a clarinetist and educator who teaches a large private studio in Round Rock. Sam's lessons focus on clean technique, a dark and resonant sound, and the practice habits that help students succeed long after middle school.",
    "Kevin Gibbs": "[Draft] Kevin Gibbs is a saxophonist who performs in both classical and jazz settings. He brings that versatility to his lessons, helping Walsh saxophonists develop a flexible sound, solid technique, and a love of improvisation.",
    "Dustin Hunter": "[Draft] Dustin Hunter is a saxophonist and teacher who has worked with Walsh students for several years. He is known for patient, encouraging lessons and for helping students prepare confidently for auditions and solo performances.",
    "Gilbert Elorreaga": "[Draft] Gilbert Elorreaga is a trumpeter who has performed across Texas in orchestras, jazz bands, and Latin ensembles. He teaches Walsh trumpet students the fundamentals of endurance, range, and a bright, singing sound.",
    "Dr. Emily Tourgeman": "[Draft] Dr. Emily Tourgeman is a trumpeter, educator, and active performer in Central Texas. Her teaching blends a performer's perspective with thoughtful pedagogy, and she loves helping students discover what they are capable of.",
    "Eileen Kane": "[Draft] Eileen Kane is a horn player who performs with orchestras and chamber ensembles in the Austin area. She has helped build the Walsh horn section into one of the strongest in the region, one student at a time.",
    "Alex Doolittle": "[Draft] Alex Doolittle is a low brass specialist who teaches trombone, euphonium, and tuba students throughout Round Rock ISD. His lessons emphasize a full, relaxed sound and efficient air, the foundation of every great low brass player.",
    "Ian Vinciguerra": "[Draft] Ian Vinciguerra is a trombonist who performs regularly in orchestral and commercial settings. He enjoys helping young trombonists develop smooth slide technique and the confidence to play out with a big, beautiful sound.",
    "Miguel Gonzales": "[Draft] Miguel Gonzales is a euphonium player and educator who has taught Walsh students for several years. He is passionate about lyrical playing and helps each student find the singing quality that makes the euphonium special.",
    "Zach Bixler": "[Draft] Zach Bixler is a tubist who performs with ensembles across Central Texas. He teaches Walsh tuba students to be the steady, resonant foundation that every band depends on.",
    "Jane Botkin": "[Draft] Jane Botkin is a percussionist and teacher with deep experience in concert, mallet, and marching percussion. She has guided many Walsh percussionists to region and all-state honors and helped prepare the program's award-winning percussion ensembles.",
    "Conor Nolan": "[Draft] Conor Nolan is a percussionist who performs in orchestral, chamber, and contemporary settings. He works with Walsh percussionists on snare, mallets, and timpani, with a focus on precision, musicality, and good practice habits.",
  },
};

/* ---------- helpers shared by all drafts ---------- */
window.PROGRAM_UTIL = {
  initials(name) {
    return name.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s+/, "").replace(/\[|\]/g, "")
      .split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  },
  hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  },
  student(name, instrument) {
    const d = (window.PROGRAM.students || {})[name] || {};
    const first = name.split(" ")[0];
    return {
      name, instrument: d.instrumentLabel || instrument,
      grade: d.grade || null,
      photo: d.photo || "",
      quote: d.quote || (window.PROGRAM.mock || {}).studentQuotes?.[name] || `[Placeholder quote — a sentence or two from ${first} about what playing at Midwest means to them.]`,
      quotePlaceholder: !d.quote,
    };
  },
  /** Lesson teacher with mock bio/link fallbacks. */
  staff(t) {
    return {
      ...t,
      role: `${t.instrument} · Private Lesson Teacher`,
      bio: t.bio || (window.PROGRAM.mock || {}).staffBios?.[t.name] || `[Placeholder bio] ${t.name} teaches private ${t.instrument.toLowerCase()} lessons for Walsh Band students.\n\n[Add their degrees, performing experience, ensembles, and how many years they have taught at Walsh.]`,
      bioPlaceholder: !t.bio,
      link: t.link || "",
      linkLabel: t.linkLabel || "Studio website",
      linkPlaceholder: !t.link,
    };
  },
  allStudents() {
    return window.PROGRAM.sections.flatMap(s => s.players.map(p => window.PROGRAM_UTIL.student(p, s.instrument)));
  },
  paras(text) { return String(text).split(/\n\s*\n/).map(t => "<p>" + window.PROGRAM_UTIL.esc(t) + "</p>").join(""); },
  /** Tie/sash color (hex) worn by an instrument section. */
  color(instrument) {
    const P = window.PROGRAM;
    return P.tieColors[P.sectionColor[instrument]] || P.tieColors.gold;
  },
  /** CSS gradient of all six tie colors as hard-edged bands (a "sash stripe"). */
  stripe(dir = "90deg") {
    const c = Object.values(window.PROGRAM.tieColors), n = c.length;
    return `linear-gradient(${dir}, ${c.map((x, i) => `${x} ${(i / n * 100).toFixed(2)}% ${((i + 1) / n * 100).toFixed(2)}%`).join(", ")})`;
  },
  /** Section photo group containing an instrument. */
  sectionPhoto(instrument) {
    return window.PROGRAM.sectionPhotos.find(g => g.instruments.includes(instrument));
  },
  /** The section photo group, but only for the FIRST instrument in it (so each photo shows once). */
  sectionPhotoStart(instrument) {
    const g = this.sectionPhoto(instrument);
    return g && g.instruments[0] === instrument ? g : null;
  },
  /** Names in a section photo, in display order (front row first, each row left to right). */
  photoOrder(g) { return g.rows.flatMap(r => r[1]); },
  /** Instrument a student plays (from the roster). */
  instrumentOf(name) {
    const s = window.PROGRAM.sections.find(s => s.players.includes(name));
    return s ? s.instrument : "";
  },
  /** Plain-text caption: "Front row: A, B · Back row: C" (or just the names for a single row). */
  rowsText(g, fmt = n => n) {
    return g.rows.map(([row, names]) => (row ? row + ": " : "") + names.map(fmt).join(", ")).join(" · ");
  },
  /** Names in a section photo group, for captions. */
  sectionPlayers(g) {
    return window.PROGRAM.sections.filter(s => g.instruments.includes(s.instrument)).flatMap(s => s.players);
  },
  slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
};
