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
      composerWrites: true,
      description: "*Crosswalk* is a piece inspired by various street musicians throughout my life. As I have listened to these musicians, I am often impressed by their creativity. I wanted to bring something like this to the concert band stage while adding a theatrical element to the piece. The piece begins with a percussionist on buckets and incorporates other types of street music including a quote from Bach's *Well-Tempered Klavier*, jazz, tango, and banda.",
      afterNote: "This piece was commissioned by the Walsh Band Program for its world premiere at The Midwest Clinic.",
      composerBio: "Dennis Llinás is a Cuban-Colombian conductor and composer serving as the Director of Bands at the University of Oregon, where he conducts the wind ensemble, teaches conducting, and oversees the band area. A native of Hialeah, Florida, Llinás studied at Florida International University and the University of Texas at Austin. As an active clinician, he has conducted in Colombia, Austria, and across the United States including engagements with the Dallas Winds and the West Point Band. Additionally, he has presented sessions at the Midwest Clinic, WASBE, TMEA (Texas), FMEA, and CBDNA.\n\nHis compositions and arrangements have been featured at events such as the Midwest Clinic, the Music for All National Concert Band Festival, the TMEA Clinic/Convention, and the American Bandmasters Association Convention. His works have been performed and recorded by ensembles including the Dallas Winds, the United States Air Force Band, the United States Navy Band, the Brooklyn Wind Symphony, and the University of Texas Wind Ensemble. In the marching arts, Llinás arranges for numerous high school and collegiate programs nationwide, including Louisiana State University, the University of Texas at Austin, Penn State University, the University of South Florida, and the University of Tennessee.",
    },
    {
      title: "Dystopia",
      composer: "Jay Coles",
      composerPhoto: "images/composers/jay-coles.webp",
      year: "2017",
      grade: 1,
      duration: "2:25",
      description: "Imagine the most perfect, happiest world you can think of — that's a utopia. A dystopia is the exact opposite. It's an imaginary world where something has gone seriously wrong. It's a place filled with unfair rules, mystery, or total chaos, where the future feels completely uncertain and the people have to stick together to survive.\n\nThis dark and brooding piece takes us on a journey through a world filled with deep mystery and uncertainty, where nobody knows what tomorrow will bring. Filled with driving rhythms, blazing dissonances, and rapid-fire full band moments, this dramatic piece places us right at the center of the action.",
      composerBio: "Jay Coles (b. 1995) is a composer, conductor, and clinician residing in Indiana. He holds degrees in liberal arts, English, education, and music from Vincennes University and Ball State University. Known as an emerging composer whose works are rapidly appearing on programs worldwide, Coles had his first wind ensemble composition, a self-published piece titled *Orchesis: Legends of Thailand*, premiered in Wakayama-shi, Japan, by the Kinrinkai Junior and Senior High School Wind Ensemble under the direction of Masago Hirokazu.\n\nColes’s performance background is eclectic. He has performed in numerous jazz ensembles, wind ensembles, and pep bands, and currently performs professionally on bassoon and euphonium. He also serves as the lead pianist and composer-in-residence for his church, where he has arranged and composed numerous works for small choirs and chamber orchestras. Alongside an active schedule of composing, arranging, performing, and traveling, he has written works for wind band across nearly every grade level, published by Carl Fischer Music, Birch Island Music Press, and C. Alan Publications, in addition to self-published works available on his website. Coles credits composers and mentors Brian Balmages, Larry Clark, Ryan Main, and Michael Markowski for the guidance and lessons that continue to shape his music and motivate him to thrive as a composer.",
      sources: ["https://c-alanpublications.com/dystopia/"],
    },
    {
      title: "Rozana",
      composer: "Reena Esmail",
      composerPhoto: "images/composers/reena-esmail.webp",
      year: "2025",
      grade: 2,
      duration: "4:00",
      composerWrites: true,
      description: "The title, *Rozana* (रोज़ाना), is a Hindi word meaning ‘daily’ or ‘day after day’—a nod to the rituals, habits, and small acts that quietly shape our lives. These are the things that, over time, become inseparable from who we are. The idea of ‘daily bread’ is both literal and metaphorical: it can be food, faith, art, love, connection, purpose—anything that sustains us, body and spirit alike. For each of us, that sustenance takes a different form.\n\n*Rozana* invites listeners to reflect: What is your daily bread? What gives you strength to face each day? And how do you choose to welcome it into your life, over and over again, as the days unfold?",
      composerBio: "Reena Esmail’s music weaves together the traditions of Hindustani and Western classical music, drawing musicians from diverse perspectives into shared creative spaces. Dividing her attention evenly between orchestral, chamber, and choral works, she has written commissions for the Los Angeles Master Chorale, Seattle Symphony, Philadelphia Orchestra, and San Francisco Symphony, and her music has appeared on multiple Grammy-nominated albums, including *The Singing Guitar* (Conspirare), *BRUITS* (Imani Winds), and *Healing Modes* (Brooklyn Rider). Many of her choral works are published by Oxford University Press with her piece *TaReKiTa* selling over 100,000 copies worldwide. She has held prestigious residencies with the Los Angeles Master Chorale (2020–2025 Swan Family Artist in Residence), Seattle Symphony, Tanglewood Music Center, Spoleto Festival, and Marlboro Music Festival. Her life and work have also been profiled on PBS’s *Great Performances* (*Now Hear This*) and the Metropolitan Museum of Art’s podcast *Frame of Mind*.\n\nEsmail holds composition degrees from The Juilliard School (BM) and the Yale School of Music (MM, MMA, DMA), where her primary teachers included Susan Botti, Aaron Jay Kernis, Christopher Theofanidis, Christopher Rouse, and Samuel Adler. Supported by a Fulbright-Nehru grant, she studied Hindustani music in India with Srimati Lakshmi Shankar and Gaurav Mazumdar, and she continues to study and collaborate with Saili Oak. Her doctoral thesis, *Finding Common Ground: Uniting Practices in Hindustani and Western Art Musicians*, explores the collaborative process between Hindustani musicians and Western composers.",
      sources: ["https://www.jwpepper.com/rozana-11628239/p"],
    },
    {
      title: "Ogres and Goblins and Trolls, Oh My!",
      composer: "Julie Giroux",
      composerPhoto: "images/composers/julie-giroux.webp",
      year: "2025",
      grade: 4,
      duration: "4:15",
      description: "Imagine walking into a dark, enchanted forest. The trees are twisting around you, and suddenly, you realize you aren't alone. *Ogres and Goblins and Trolls, Oh My!* is a thrilling, cinematic escapade that plunges the ensemble into a whimsical yet perilous mythical world. Through character-driven motifs, listeners can easily track the lumbering heavy steps of ogres, the frantic, mischievous scurrying of goblins, and the menacing rumblings of trolls. Filled with colorful orchestration and high-energy pacing, this piece is a brilliant, action-packed adventure from the first note to the final, breathless escape.",
      composerBio: "Julie Ann Giroux (b. 1961) was born in Fairhaven, Massachusetts, and graduated from Louisiana State University in Baton Rouge in 1984. She began playing the piano at age three and composing at age eight, writing her first published work for concert band, issued by Southern Music Company, at the age of thirteen.\n\nGiroux began composing commercially in 1984 when she was hired as an orchestrator by Oscar-winning composer Bill Conti, starting with the miniseries *North and South*. With over 100 film, television, and video game credits, she has collaborated with numerous composers, producers, and artists, including Samuel Goldwyn, Martin Scorsese, Clint Eastwood, Madonna, Liza Minnelli, Celine Dion, Paula Abdul, Michael Jackson, Paul Newman, and Harry Connick Jr. Her projects have earned nominations for Oscars, Emmys, Grammys, and Golden Globes, and she has won three Emmy Awards for Outstanding Individual Achievement in Music Direction, becoming both the first woman and the youngest person to receive the honor upon her first win.",
      sources: ["https://www.girouxmusic.com/products/ogres-and-goblins-and-trolls-oh-my"],
    },
    {
      title: "Simple Suite",
      composer: "Tyler S. Grant",
      composerPhoto: "images/composers/tyler-s-grant.webp",
      year: "2026",
      grade: 2,
      duration: "4:15",
      composerWrites: true,
      description: "*Simple Suite for Band* is a four-movement work designed to be a versatile showpiece for developing ensembles. I have long admired many of the iconic suites written for concert band: *Mini-Suite* by Morton Gould, *Symphonette for Band* by Frank Erickson, and of course the many suites of Gustav Holst, to name just a few. When Jared Brockmeyer approached me about contributing my own work to the repertoire, I was thrilled for the opportunity to craft a suite that would introduce young ensembles to a wide variety of meters, keys, and styles.\n\nThe work opens with ‘Intrada’ (B-flat Major, 4/4), a majestic and confident introduction that sets a bold, ceremonial tone. Next comes the mischievous and comical ‘Dance’ (C minor, 6/8), full of playful energy and rhythmic sparkle. The third movement, ‘Song’ (E-flat Major, 3/4), provides a lyrical contrast, featuring a luscious, sweeping melody passed through every section of the ensemble. The suite concludes with a quick-paced ‘March’ (F Major, 2/2), offering an exciting yet achievable introduction to cut-time while reprising material from the opening movement.",
      composerBio: "Described as a composer whose music is “evolving into some of today's leading educational resources in music education,” Tyler S. Grant is an internationally known composer, whose music is performed by bands, orchestras, and chamber ensembles of all levels. His music is featured regularly in performances by both region and all-state honor ensembles and is also featured annually on Editor’s or Publisher’s Choice Repertoire Lists around the world.\n\nTyler is a graduate of the University of Alabama where he earned a Bachelor’s degree in Instrumental Music Education. Before becoming a full-time composer, arranger, and publisher, Tyler served as the Director of Bands at Holy Innocents’ Episcopal School from 2019–2023. He currently resides in Atlanta, Georgia with his husband, John, and maintains an active composing, conducting, and presentation schedule. His published works are available through The FJH Music Company, Inc., Alfred/MakeMusic Publications, and Tyler S. Grant Music Works, LLC.",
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
      composerBio: "Minoo Dixon (b. 1999) is a Korean-American composer who has been recognized by ASCAP and the National Band Association (NBA) and has been on the rise composing meaningful and exciting music meant for a variety of audiences in the Concert Hall. He also has been an enthusiastic supporter for bringing diversity into the Concert Hall. Minoo grew up in Suwanee, Georgia, where he was a passionate member of the music community, which eventually led him to develop his aspirations for becoming a composer.\n\nMinoo earned his Bachelor of Music in Composition from New England Conservatory, where he studied under the tutelage of Michael Gandolfi. He also earned his Master of Music in composition at University of Texas at Austin’s Butler School of Music where he was under the tutelage of Omar Thomas. He is now (2026) at CU Boulder where he is working towards his DMA under the tutelage of Carter Pann.",
      sources: ["https://www.jwpepper.com/frequency-11665008/p", "https://www.minoodixon.com/about"],
    },
    {
      title: "Pale Blue Dot",
      composer: "James M. David",
      composerPhoto: "images/composers/james-m-david.webp",
      year: "2025",
      grade: 2,
      duration: "4:30",
      composerWrites: true,
      description: "*Pale Blue Dot: A Song for Carl* is a tribute to visionary American writer and scientist Carl Sagan. In 1977, the Voyager I spacecraft left Earth on a one-way journey beyond our solar system. In 1990 and at the suggestion of Sagan, it took a photograph of the Earth some six billion miles away which appeared as a tiny blue dot in a massive emptiness. The blue coloration comes from distortion of the planet's atmosphere — the thin layer of gases that has supported all life, human or otherwise.\n\nMy short work for concert band depicts Voyager's flight in two parts: first, leaving the earth and breaking beyond the solar system, and second, looking backward at home in its fragility. Hopefully, a sense of both optimism and apprehension is captured as we all continue to cling to our sacred, beautiful, damaged, pale, blue dot.",
      composerBio: "Dr. James M. David (b. 1978) is an American composer for winds and percussion who serves as professor of music theory and composition at Colorado State University. His works have been performed and recorded by prominent ensembles worldwide, including the U.S. Air Force Band, the U.S. Army Band “Pershing's Own,” the U.S. Navy Band, the Showa Wind Symphony, the Osaka Shion Wind Orchestra, and the North Texas Wind Symphony. His honors include the 2025 CBDNA Frederick Fennell Prize, the 2022 William D. Revelli Composition Contest, an ASCAP Morton Gould Award, and three finalist selections for the Sousa-ABA Ostwald Award. Commissions include projects for the National Band Association, Joseph Alessi (New York Philharmonic), John Bruce Yeh (Chicago Symphony), and James Markey (Boston Symphony), among hundreds of university ensembles. He is an elected member of the American Bandmasters Association.\n\nA native of southern Georgia, Dr. David began his musical training under his father, music educator Joe A. David III—a background reflected in his fusion of jazz, Southern traditional music, and contemporary idioms. He earned degrees in music education and composition from the University of Georgia and the Florida State University College of Music, studying composition with Ellen Taaffe Zwilich, Ladislav Kubik, Lewis Nielson, and Clifton Callender, as well as jazz arranging with Sammy Nestico.",
      sources: ["https://www.windrep.org/Pale_Blue_Dot"],
    },
    {
      title: "Street Music",
      composer: "Aakash Mittal",
      composerPhoto: "images/composers/aakash-mittal.webp",
      year: "2026",
      grade: 4,
      duration: "3:30",
      composerWrites: true,
      description: "From bucket drumming in Times Square and Haitian Rara bands in Port-au-Prince to dholis playing during Kolkata's Durga Pooja, I have encountered people from all walks of life gathering to make sound together. This music often defies category. It is rarely found in the concert hall. It is more performative than a jam session, less transactional than busking. It can include a person with years of instrumental training and someone who is playing an instrument for the first time. Not knowing what to call it, I affectionately refer to these sonic experiences as Street Music. *Street Music for Wind Ensemble* is my latest tribute to this form of communal music making.\n\nThe piece begins with punctuated hits and quickly transitions into a percussion groove reminiscent of outdoor Indian drumming. The second half of the piece drops the listener into the New York subway system where you might encounter a brass band, hip hop beats and singer-songwriters. It is here that any number of people may take an improvised solo bringing our listening deeply into the current moment. Most of the piece was written using a single pentatonic mode. This series of notes hints at both South Asian raga and the blues while being neither. It is a scale that I love to use when I am playing music collectively with other people. And so, in homage to that part of each of us that needs to make some noise, I hope you enjoy *Street Music for Wind Ensemble*.",
      composerBio: "Hailed as “A fiery alto saxophonist and prolific composer” by the Star Tribune (Minneapolis), Aakash Mittal’s work “points toward new possibilities in improvised music.” (Denver Post) With over one hundred and twenty new works to his name, Mittal’s compositions range from the large ensemble piece *Salt March*, which celebrates Gandhi’s non-violent protest action, to his more intimate Awaz Trio album *Nocturne*, which reimagines Indian night ragas within jazz improvisation. Mittal’s ever growing body of work reflects his love of sound, playing with musical convention, and the exploration of hybrid culture.\n\nAakash Mittal’s awards and honors include the Chamber Music America/ASCAP Award for Adventurous Programming of Contemporary Music (2012), the Herb Alpert/ASCAP Young Jazz Composers Award (2013), and the American Institute of Indian Studies Creative and Performing Arts Fellowship (2013). Mittal is currently a Gabriela Lena Frank Creative Academy of Music Fellow. Aakash Mittal lives in Brooklyn, New York with his wife, son, and a collection of tabletop games.",
      sources: ["https://www.windrep.org/Aakash_Mittal"],
    },
    {
      title: "The Way We Do Anything...",
      composer: "Randall Standridge",
      composerPhoto: "images/composers/randall-standridge.webp",
      year: "2026",
      grade: 3,
      duration: "3:00",
      description: "Commissioned by the Walsh Band Program for its world premiere at The Midwest Clinic, *The Way We Do Anything* is a vibrant celebration of intentionality, resilience, and the transformative power of daily habits.\n\nThe work takes its title and driving philosophy from the Walsh Band's core mantra: “The way we do anything is the way we do everything.” These words serve as both an artistic standard and a personal compass. In the band room, this philosophy means rejecting shortcuts and bringing focus, pride, and care to every single note, every rehearsal, and every interaction. Beyond the podium, it serves as a vital anchor through life's personal challenges and a steady reminder to keep moving forward, putting one foot in front of the other with purpose and grace.\n\nMusically, Standridge translates this ethos into a work defined by relentless energy, rhythmic drive, and unbridled joy. The piece pulses with optimism and forward momentum, capturing the spirit of an ensemble united by a shared commitment to excellence. Through soaring melodies, crisp articulation, and radiant brass fanfares, *The Way We Do Anything* honors the truth that greatness is never an accident; instead, it is built in the small, everyday details that define who we are.",
      composerBio: "Randall Standridge (b. 1976) earned both his Bachelor’s in Music Education and Master’s in Music Composition from Arkansas State University, where he studied composition with Dr. Tom O’Connor and Dr. Tim Crist. From 2001 to 2013, he served as Director of Bands at Harrisburg High School in Harrisburg, Arkansas, before leaving the classroom to pursue a full-time career as a composer and marching arts designer.\n\nStandridge’s music is performed internationally, with numerous works featured on the J.W. Pepper Editors’ Choice list, at the Midwest Clinic, and in the *Teaching Music Through Performance in Band* series (including *Snake Charmer*, *Gently Blows the Summer Wind*, and *Angelic Celebrations*). Notable premieres include *Art(isms)* at the 2010 CBDNA conference and *Stonewall: 1969* at the 2019 National LGBA conference. His works *Stonewall: 1969*, *unBroken*, and *Animation (Episode 1: WABBIT!)* have received honorable mentions for The American Prize in Composition, while his *Symphony No. 1: A Ghost Story* (premiered in 2023) earned Third Place in 2025. Additionally, his “unBroken Project”—a musical initiative addressing mental health—has garnered widespread acclaim for normalizing mental health discussions among music students and audiences.\n\nBeyond composing, Standridge is the owner and chief editor of Randall Standridge Music, LLC, and Grand Mesa Marching, and remains in demand nationwide as a conductor, clinician, and marching arts designer. He resides in Jonesboro, Arkansas, with his husband, Steven, and their very spoiled pets.",
      sources: ["https://www.randallstandridge.com/about"],
    },
    {
      title: "Dancing in the Sun",
      composer: "Nathan Hervey",
      composerPhoto: "images/composers/nathan-hervey.webp",
      year: "2026",
      grade: 2,
      duration: "3:00",
      composerWrites: true,
      description: "Dancing is an activity that reaches across time, culture and humanity. It has been present in every moment throughout history and is a unique human quality. *Dancing in the Sun* is a piece about having fun. Personally, dancing is a way to express joy, give humor or boost my mood if I am feeling down. We've all heard the old adage, ‘dance like no one is watching.’ When we do that, we express the fullest sense of ourselves in that moment by moving our body in ways unique to us and who we are as people.\n\nDancing has long been associated with good times, and brings people together. There is something about dancing that brings joy, and lifts your mood, which is what I intend when musicians perform this piece and audience members listen. I hope you are uplifted by performing and listening to this music, and feel free to dance!",
      composerBio: "Nathan Hervey graduated from the University of Texas at Arlington with a bachelor’s degree in music education and from the University of North Texas with a master’s degree in trombone performance. While at UNT, he performed with the symphony orchestra, the Two O’Clock Lab Band, and the premier trombone choir under the direction of Tony Baker, Vern Kagarice, and Jan Kagarice, experiences that exposed him to diverse musical styles and strongly influenced his writing.\n\nHervey began writing and arranging music during his senior year of high school and later expanded into chorales and larger-scale performance works for his own ensembles after becoming a band director. His music has been published since 2015, and he has served as an assistant band director in the Dallas–Fort Worth, Texas area since 2012.",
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
      rows: [["Front row", ["Hyein Lee", "Laura Zhao", "Joie Park", "Abbie Ding"]], ["Back row", ["Nancy Liu", "Ana Luisa Salcedo Suriani", "Amelie Pribadi", "Navni Prasad"]]] },
    { id: "double-reeds",  title: "Oboes & Bassoons",       instruments: ["Oboe", "Bassoon"],
      rows: [["Front row", ["Sofia Russell", "Zlata Karmalitova"]], ["Back row", ["Scarlet Mobley", "Chasity Coburn"]]] },
    { id: "clarinet",      title: "Clarinets",              instruments: ["Clarinet"],
      rows: [["Front row", ["Serena Wang", "Jake Hwang", "Connor Lee"]], ["Middle row", ["Jian Park", "Eshan Nair", "Elisabeth Terry"]], ["Back row", ["Niki Karthikeyan", "Aidan Vu", "Natalia Ybarra"]]] },
    { id: "bass-clarinet", title: "Bass Clarinets",         instruments: ["Bass Clarinet"],
      rows: [[null, ["Abhinav Kankanala", "Asmi Alex Thomas", "Gabriel Zhang"]]] },
    { id: "saxophone",     title: "Saxophones",             instruments: ["Alto Saxophone", "Tenor Saxophone", "Baritone Saxophone"],
      rows: [[null, ["Yuno Mishina", "Elli Hwang", "Vedha Vigneswaran", "Ekagra Saksham", "Hasini Hewa-Kasakarage", "Seungyu Kang"]]] },
    { id: "horn",          title: "Horns",                  instruments: ["Horn"],
      rows: [["Front row", ["SeoJun Kuk", "Tamanna Narayan", "Thoshika Gali"]], ["Back row", ["Elianna Ma", "Ethan Bergeron", "Neha Murali"]]] },
    { id: "trumpet",       title: "Trumpets",               instruments: ["Trumpet"],
      rows: [["Front row", ["Zack Bingham", "Everett Platt", "Sunwoo Jung", "Theo Nellans"]], ["Back row", ["Yeeun (Yenny) Chae", "Malhar Bagal", "Jude Ferrero"]]] },
    { id: "trombone",      title: "Trombones",              instruments: ["Trombone", "Bass Trombone"],
      rows: [[null, ["Aaryesh Dasgupta", "Prisha Gupta", "Eli Shadle", "Sevi Cochran", "Rishi Kotha", "Miles Ledgerwood"]]] },
    { id: "euphonium",     title: "Euphoniums",             instruments: ["Euphonium"],
      rows: [[null, ["Aryav Bheemreddy", "Geun Bum (Aiden) Kim", "Senuka Abeysinghe"]]] },
    { id: "tuba",          title: "Tubas",                  instruments: ["Tuba"],
      rows: [[null, ["August Power", "Sofia Chaves de Araujo", "Shaby Fisher", "Darius Alagar"]]] },
    { id: "percussion",    title: "Percussion",             instruments: ["Percussion"],
      rows: [["Front row", ["Adam Haas", "Irene Renjith", "Adrian Meono-Monsivais"]], ["Middle row", ["Niyanth Raghuram", "Euisung Jung"]], ["Back row", ["Leonardo Dumapat", "William Wood", "Avery Tyler"]]] },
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
    { instrument: "Flute", players: ["Abbie Ding", "Hyein Lee", "Nancy Liu", "Joie Park", "Navni Prasad", "Amelie Pribadi", "Ana Luisa Salcedo Suriani", "Laura Zhao"] },
    { instrument: "Oboe", players: ["Chasity Coburn", "Scarlet Mobley"] },
    { instrument: "Bassoon", players: ["Zlata Karmalitova", "Sofia Russell"] },
    { instrument: "Clarinet", players: ["Jake Hwang", "Niki Karthikeyan", "Connor Lee", "Eshan Nair", "Jian Park", "Elisabeth Terry", "Aidan Vu", "Serena Wang", "Natalia Ybarra"] },
    { instrument: "Bass Clarinet", players: ["Asmi Alex Thomas", "Abhinav Kankanala", "Gabriel Zhang"] },
    { instrument: "Alto Saxophone", players: ["Elli Hwang", "Yuno Mishina", "Ekagra Saksham", "Vedha Vigneswaran"] },
    { instrument: "Tenor Saxophone", players: ["Hasini Hewa-Kasakarage"] },
    { instrument: "Baritone Saxophone", players: ["Seungyu Kang"] },
    { instrument: "Horn", players: ["Ethan Bergeron", "Thoshika Gali", "SeoJun Kuk", "Elianna Ma", "Neha Murali", "Tamanna Narayan"] },
    { instrument: "Trumpet", players: ["Malhar Bagal", "Zack Bingham", "Yeeun (Yenny) Chae", "Jude Ferrero", "Sunwoo Jung", "Theo Nellans", "Everett Platt"] },
    { instrument: "Trombone", players: ["Sevi Cochran", "Prisha Gupta", "Rishi Kotha", "Miles Ledgerwood", "Eli Shadle"] },
    { instrument: "Bass Trombone", players: ["Aaryesh Dasgupta"] },
    { instrument: "Euphonium", players: ["Senuka Abeysinghe", "Aryav Bheemreddy", "Geun Bum (Aiden) Kim"] },
    { instrument: "Tuba", players: ["Darius Alagar", "Sofia Chaves de Araujo", "Shaby Fisher", "August Power"] },
    { instrument: "Percussion", players: ["Leonardo Dumapat", "Adam Haas", "Euisung Jung", "Adrian Meono-Monsivais", "Niyanth Raghuram", "Irene Renjith", "Avery Tyler", "William Wood"] },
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
      bio: `Jennifer Bergeron is in her twenty-third year of teaching and has served as a band director at Walsh Middle School in Round Rock, Texas, since 2012.

Under Ms. Bergeron's leadership, the Walsh bands have earned numerous state and national recognitions for excellence in music education. Notable national performances under her direction include The Midwest Clinic in Chicago in December 2021 and December 2026, The National Concert Band Festival in 2024, and the Percussive Arts Society International Convention in 2018. The Walsh Band has repeatedly been recognized among the top 10 CCC bands in Texas.

Alongside concert band performance, Ms. Bergeron cultivates a robust chamber music program frequently performing at community events throughout the year. The Walsh Premier Brass Ensemble was a featured chamber group at the Texas Music Educators 2024 convention.

A sought-after guest clinician and lecturer, Ms. Bergeron holds a Bachelor of Music Education degree from Louisiana State University, where she performed with the Wind Ensemble under Frank Wickes. She is grateful to work alongside a dedicated staff who share her commitment to high-quality music education and creating a nurturing environment for every child in the Walsh program. The Walsh Band's mantra, *The way we do anything is the way we do everything*, serves as a cornerstone for the program's culture of expressive music-making, joyful teaching, and a detailed approach to helping every student succeed.`,
    },
    {
      name: "Stone Wang",
      role: "Assistant Director of Bands",
      photo: "images/staff/stone-wang.webp",
      bio: `Stone Wang is a Texas native who grew up in Houston. Mr. Wang attended The University of Texas at Austin, where he studied horn under Pat Hughes and received his Bachelor's degree in Music Studies. During his time at UT, he performed in many ensembles including the UT Wind Ensemble under the direction of Jerry Junkin.

Mr. Wang's teaching experience includes a diverse range of students and ensembles. He has been a part of the Phantom Regiment Drum and Bugle Corps brass education staff since the 2019 Drum Corps International season, and is a regular consultant, choreographer, and adjudicator of the marching arts.

Mr. Wang is grateful to be a part of the Walsh Band family and is excited to share his love for music, learning, and community with the students, parents, and teachers of the Walsh Band. In his spare time, he enjoys learning new recipes, lifting weights, reading, and taking naps under the sun in his backyard.`,
    },
    {
      name: "Zachary Glaser",
      role: "Assistant Director of Bands",
      photo: "images/staff/zachary-glaser.webp",
      bio: `Zachary Glaser, a native of Salem, Oregon, holds a Bachelor of Music in Trombone Performance from Rice University, where he performed in the Shepherd School Symphony Orchestra under the direction of Larry Rachleff as well as numerous chamber groups in Houston. He earned a Master of Music in Wind Conducting Performance from the University of Oregon.

Mr. Glaser has taught a diverse range of ensembles spanning middle school, high school, and collegiate levels, including concert bands, jazz ensembles, chamber groups, and marching bands, as well as conducting and leadership courses. His musical and educational philosophies have been shaped by mentors including Allen Barnhill, Dr. Dennis Llinás, Jerry Hou, Todd Zimbelman, and Carson Keeble.

At Walsh, Mr. Glaser is excited to inspire and nurture the musical talents of his students, fostering a love of music that will last a lifetime. In his leisure time he enjoys reading, cooking, tending to his house plant collection, and discovering new hiking trails.`,
    },
    {
      name: "Chris Fauries",
      role: "Percussion Director",
      photo: "images/staff/chris-fauries.webp",
      bio: `Chris Fauries has volunteered as a percussion teacher at Walsh Middle School since the 2024–2025 school year. He teaches the beginning percussion class and the percussionists in the seventh and eighth grade bands, and directs the Walsh Percussion Ensemble after school.

Mr. Fauries is no stranger to the Walsh band hall. He served as an Assistant Band Director at Walsh from 2016 to 2019, where he taught the Symphonic and Concert Bands, taught the horn, percussion, and double reed beginner classes, assisted with the clarinet and low brass beginner classes, and directed the Walsh Percussion Ensemble. In 2018, the ensemble was named the middle school division winner of the International Percussion Ensemble Competition and traveled to Indianapolis, Indiana, where they performed an hour-long concert on the world stage at the Percussive Arts Society International Convention.

Originally from New Orleans, Mr. Fauries is a graduate of Louisiana State University, where he received a bachelor's degree in Music Education and Music Performance under the direction and guidance of Dr. Brett W. Dietz. He began his career as a band director in 2009 and taught in Louisiana and Texas before leaving the classroom for a career in software engineering, which he continues today at Google. When not teaching or coding, he loves spending time with his wife, Emily, and their two boys, Nathan and Jude.`,
    },
  ],

  // ---- Private lesson staff (from the Fall Concert program) -------------
  lessonStaff: [
    { name: "Beth Behning", instrument: "Flute", photo: "images/staff/beth-behning.webp",
      bio: `Beth has been a private flute instructor in Round Rock ISD for 30 years, and is grateful to support the exciting Walsh Band Program. She studied Flute and Music Education at the University of Iowa and Indiana University, and continues to learn from her amazing directors, colleagues and students.

Beth is passionate about helping students discover their unique talents and gifts, nurturing their love for music and excellence in creating and sharing it, and building character, confidence and relationships through the life lessons a strong caring band program like Walsh provides.` },
    { name: "Ji Soo Yoon", instrument: "Flute", photo: "images/staff/ji-soo-yoon.webp",
      bio: `Ji Soo Yoon is an Austin-area flutist and educator dedicated to inspiring young musicians. She holds a Master of Music in Flute Performance from The University of Texas at Austin (2025). Currently serving on the private lesson faculty for the Walsh Middle School Band in Round Rock ISD, Ji Soo brings strong performance training and a supportive, student-centered approach to helping flutists build solid fundamentals and confidence.` },
    { name: "Danny Cruz", instrument: "Oboe", photo: "images/staff/danny-cruz.webp",
      bio: `Danny Cruz is an active performer and educator now serving the Greater Austin area. Holding a degree in Oboe Performance and Music Education from the Eastman School of Music, he brings 11 years of teaching experience, including in Klein ISD and his online private studio. A freelancer and Orchestra of the Americas member, he has performed over nine solo recitals across the U.S. and appeared at festivals in Germany, Luxembourg, Aruba, and Banff. Above all, he is passionate about helping students find their voice through their instrument.` },
    { name: "Daniel Zaldana", instrument: "Bassoon", photo: "images/staff/daniel-zaldana.webp",
      bio: `Daniel Zaldana is a bassoonist and educator in the greater Austin area. He holds degrees from the University of Michigan (B.Mus) and McGill University (M.Mus). Daniel has performed professionally and as a fellow with various ensembles across North America and Spain, including L'Orchestre Classique de Montréal, Illinois Symphony Orchestra, Orquesta Sinfonica Freixenet del Encuentro, and St. Louis Opera Theatre. As an educator, Daniel enjoys working with students of all ages and helping them develop their musical skills, confidence, and enjoyment of music!` },
    { name: "Sam Spidle", instrument: "Clarinet", photo: "images/staff/sam-spidle.webp",
      bio: `Sam Spidle is a Round Rock native and clarinet instructor who teaches all clarinet students at Walsh Middle School. A graduate of the University of North Texas with a degree in music education, he specializes in tailoring private lessons to align directly with what individual students and the Walsh Band program need to thrive. He helps young musicians build strong fundamentals and reach their full potential.` },
    { name: "Kevin Gibbs", instrument: "Saxophone", photo: "images/staff/kevin-gibbs.webp",
      bio: `Kevin earned his bachelor's degree in music performance with emphasis in classical saxophone from The University of Texas at Austin where he studied with world-renowned saxophonist and teacher, Harvey Pittel. While at UT, Kevin performed with the UT Symphony Band, the UT Wind Ensemble, Tex Sax, and the UT Jazz Ensemble. He has played in several rock, jazz, and funk influenced bands in Austin, such as Navin's Thermos, About:Blank, and Price Hill.

Kevin has been teaching private lessons at schools in Austin, Leander, and Round Rock ISD since 2003. He lives with his wife, Sarah, their twin sons, and their dog, Mattie, in Round Rock.` },
    { name: "Dustin Hunter", instrument: "Saxophone", photo: "images/staff/dustin-hunter.webp",
      bio: `Dustin Hunter is an active performer and music educator. He regularly freelances, playing all styles of music: contemporary, classical, jazz, funk, Latin, and show music. Dustin works with many high school and middle school students teaching private lessons, marching band camps, and giving masterclasses. Noteworthy performances include being featured as a soloist with the Louisiana State University Wind Ensemble, the Cool Winter Nights and Hot Jazz Big Band, and a performance at the 2012 North American Saxophone Alliance Regional Conference. He is also a member of local Austin band, Honey Made. Dustin holds a Bachelor of Music Performance degree from Louisiana State University and a Master of Music from the University of New Mexico.` },
    { name: "Gilbert Elorreaga", instrument: "Trumpet", photo: "images/staff/gilbert-elorreaga.webp",
      bio: `Gilbert Elorreaga is a trumpeter for Latin-funk and cumbia powerhouse Grupo Fantasma and the progressive funk ensemble Brownout, based in Austin, Texas. With Grupo Fantasma, he was a 2008 Grammy Award nominee and a 2010 Grammy winner in the Best Latin Rock category for the album *El Existencial*, and the band served as the backing ensemble for several tours with the late artist Prince. In 2013, Gilbert was inducted into the Austin Music Hall of Fame for his contributions to the Austin music scene.

He is also a dedicated teacher, having maintained a studio of approximately 80 trumpet students since 2000. He's placed students in the highly competitive Texas All-State Bands and Orchestras every year for the last decade. Many of his students have earned scholarships to prestigious music programs, including The University of Texas at Austin; University of North Texas; Baylor; Cleveland Institute of Music; San Francisco Conservatory; Mannes School of Music; and Eastman. Gilbert lives in Austin with his wife, Laura, and two daughters, Elena and Ashley. He is an alumnus of Texas State University, where he studied with Dr. Keith Winking.` },
    { name: "Dr. Emily Tourgeman", instrument: "Trumpet", photo: "images/staff/emily-tourgeman.webp",
      bio: `Dr. Emily Tourgeman is a greater Austin-area middle school trumpet instructor, performer with the Central Texas Philharmonic and Austin Symphony, and Visiting Adjunct Professor at Southwestern University. She holds a DMA from UT Austin, an MM from Mannes, and dual BMs from the Hartt School. A 2023 National Trumpet Competition first-prize winner, she emphasizes strong fundamentals alongside digital fluency and recording skills to prepare students for versatile musical futures.` },
    { name: "Eileen Kane", instrument: "Horn", photo: "images/staff/eileen-kane.webp",
      bio: `Eileen Kane is a horn player and educator who has developed a strong, extensive private studio of horn students from Round Rock, Leander, and Lake Travis ISD. This is Ms. Kane's 8th year teaching at Walsh, and she is grateful to have the opportunity to help so many students find enjoyment and success through horn playing. In addition to teaching and performing in the area, Ms. Kane also serves as a Camp Director and Co-Founder for Austin Horn Camp. Prior to living in Austin, Ms. Kane earned her Master's in Horn Performance at the University of Akron, her Bachelor's in Music Education at Indiana University of Pennsylvania, and taught private horn lessons in Pennsylvania, Michigan, and Ohio.` },
    { name: "Alex Doolittle", instrument: "Trombone & Low Brass", photo: "images/staff/alex-doolittle.webp",
      bio: `Alex Doolittle is an Austin-based low-brass specialist, educator, and performer. He holds a Master's in Euphonium Performance from Columbus State University and a Bachelor's in Music Education and Performer's Certificate from the University of South Carolina. A Carolina Crown brass staff member and alumnus releasing his debut solo album in 2026, Alex focuses on building strong fundamentals, efficient practice habits, and artistic expression to help students succeed in the classroom, on stage, and beyond.` },
    { name: "Ian Vinciguerra", instrument: "Trombone", photo: "images/staff/ian-vinciguerra.webp",
      bio: `Ian Vinciguerra is an Austin-based low brass educator serving on the brass staffs for the Crossmen and Lonestar Regiment. He also maintains an active private lesson studio in Round Rock and Liberty Hill ISDs, where his students regularly earn top honors at TMEA auditions and solo competitions. An accomplished performer, he is a six-year drum corps alum with Genesis and the Crossmen, where he served as a three-time soloist and Horn Sergeant.` },
    { name: "Miguel Gonzales", instrument: "Euphonium", photo: "images/staff/miguel-gonzales.webp",
      bio: `Miguel Gonzales is a euphonium player and educator teaching euphonium and tuba in the Austin area. He holds a B.M. in Euphonium Performance from the University of Texas at Austin and has been recognized in many regional and international euphonium competitions. His lessons focus on developing gorgeous tone, advanced musicianship and technique, and a lasting love of music among his students.` },
    { name: "Zach Bixler", instrument: "Tuba", photo: "images/staff/zach-bixler.webp",
      bio: `Zach Bixler is a North Austin tuba performer and private lesson teacher with a studio of over 70 students. He holds a Bachelor's in Music Education from Texas Tech University, where he studied with Dr. Kevin Wass and performed with the Lubbock Symphony Orchestra and Hub City Brass Quintet. A Round Rock native and Teupha Camp instructor since 2018, Zach draws on his own Texas band background to mentor local students through the unique challenges and rewards of school band programs.` },
    { name: "Jane Botkin", instrument: "Percussion", photo: "images/staff/jane-botkin.webp",
      bio: `Jane Botkin brings 35 years of music education experience to the Austin community. She holds a BME from Bowling Green State University and a Master's in percussion performance from the University of Michigan. Her distinguished career includes serving on the Interlochen Percussion Faculty, Longhorn Band Faculty, and as the founding head band director at Cedar Park Middle School. Now retired from public school teaching, she gives back as a dedicated private lesson instructor and freelance musician.` },
    { name: "Conor Nolan", instrument: "Percussion", photo: "images/staff/conor-nolan.webp",
      bio: `Conor Nolan is an Austin-based percussion instructor who holds degrees from Central Michigan University and a Master's from the University of Wyoming. He currently teaches with the award-winning band programs at Vista Ridge High School, Wiley Middle School, Stiles Middle School, and Walsh Middle School. Known for his dedication and personalized approach, Conor focuses on building strong technical foundations and fostering confidence, ensuring every student has the tools needed to achieve their full potential.` },
  ],
  lessonStaffIntro: "Our wonderful team of private lesson teachers are accomplished performers and dedicated educators. They bring decades of experience to help our students reach the highest level of performance excellence. The Walsh Band would not be the same without the collaboration of ideas and dedication to the success of every student in our program.",
  lessonStaffBioPlaceholder: "[Draft] A short paragraph about this teacher's background, performing career, and how long they have taught Walsh students.",

  // ---- Administration -------------------------------------------------
  administration: [
    { name: "Rudy Reyes", role: "Principal, Walsh Middle School" },
    { name: "Jager Loyde", role: "RRISD Fine Arts Director of Instrumental Music" },
    { name: "Tim Lowke", role: "RRISD Fine Arts Director of Visual & Performing Arts" },
    { name: "Dr. Hafedh Azaiez", role: "Superintendent of Schools" },
  ],

  // About the Walsh Band program (director's text)
  aboutProgram: {
    heading: "The Walsh Band Program",
    body: `The band program at Walsh Middle School serves more than 400 students, with seventh and eighth graders enrolled in one of four performing bands and sixth grade beginning band classes in a homogeneous setting.

Under the direction of Jennifer Bergeron, The Walsh Honor Band performed at The Midwest Clinic in 2021 and the Music for All National Concert Band Festival in 2024. In 2025, the Walsh Middle School Honor Band was a finalist in the TMEA Class CCC Honor Band contest. The Walsh Honor Band has enjoyed performing across the state and country as a large ensemble and in smaller chamber groups. The Walsh Premier Brass chamber ensemble was a featured performance ensemble at the Texas Music Educators Association Conference in 2025. The Walsh Percussion Ensemble has been featured at the Percussive Arts Society International Convention as the middle school division winner of the International Percussion Ensemble Competition.

The Walsh program prides itself on providing a variety of music making opportunities. In addition to the traditional concert band format, students have numerous opportunities to participate in small and large chamber ensembles and solo recitals throughout the year.

The Walsh band directors enjoy spreading their love of teaching music with the larger band community, having presented at The Midwest Clinic in 2024, and the Texas Music Educators Association Conference and Texas Bandmasters Association Conference in 2025.

Throughout the year, Walsh Band students participate in multiple mentoring programs including student-led rehearsals, sectionals, and tutoring of younger students. Through the dedicated work of many individuals, the program has built a tradition of excellence that has flourished within the school and community. The way we do anything is the way we do everything!`,
  },

  // Thank-you letter to the 2025–2026 Honor Band, the ensemble whose recording earned the invitation (director's text)
  qualifyingBand: {
    photo: "images/band-2025-26.webp",
    caption: "The 2025–2026 Walsh Honor Band",
    letterHeading: "To the 2025–2026 Honor Band",
    letter: `You showed us what was possible. Your expressive performances, leadership, and example set new heights that we are only able to follow because you led the way.

Thank you for the hours you poured into building unforgettable moments of artistry. You filled our school with color, kindness, and selflessly mentored the next generation of the Walsh Band.

Never let anyone simplify your success by saying that you're just talented. You worked for every success you have achieved and we could not be more proud of you. Thank you for the musical memories that we've shared together. We could not be more proud of you.`,
    signedBy: "— The Walsh Band Directors",
  },

  // Directors together, shown in the closing section
  directorsPhoto: { photo: "images/directors.webp", width: 1600, height: 918, caption: "The Walsh Band directors: Stone Wang, Jennifer Bergeron, Zachary Glaser, and Chris Fauries" },

  thanksHeading: "To Our Wonderful Walsh Band Parents",
  thanks: `Words can barely capture how grateful the Walsh Band Directors are for your implicit trust in our program and your tireless commitment to your child's music education. Behind every great performance is a dedicated community of parents who never hesitate to step up. Whether you are organizing extra meals during hectic concert weeks, hauling percussion equipment, helping with uniform fittings, or quietly handling a hundred small tasks that go unseen, your generosity keeps this program moving forward.

Please know that we see your children for who they are and all that they can be every single day. Seeing their dedication, resilience, and musical growth is our greatest joy, and we have the highest appreciation for the families who make it possible. The success of the Walsh Honor Band belongs to you just as much as it does to them. Thank you for being the kind of supportive village any child would be lucky to grow up in.`,
  thanksSignedBy: "— The Walsh Band Directors",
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
    "Ana Luisa Salcedo Suriani": "flute-4",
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
    "Yeeun (Yenny) Chae": "trumpet-2",
    "Jude Ferrero": "trumpet-6",
    "Malhar Bagal": "trumpet-4",
    "Sunwoo Jung": "trumpet-5",
    "Theo Nellans": "trumpet-7",
    "Everett Platt": "trumpet-3",
    "Elianna Ma": "horn-1",
    "SeoJun Kuk": "horn-2",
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
    "Geun Bum (Aiden) Kim": "euphonium-2",
    "Aryav Bheemreddy": "euphonium-1",
    "August Power": "tuba-1",
    "Sofia Chaves de Araujo": "tuba-2",
    "Shaby Fisher": "tuba-3",
    "Darius Alagar": "tuba-4",
    "Leonardo Dumapat": "percussion-1",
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

/* Student quotes (Midwest Program Quote form, approved by the directors Dec 4, 2026), typos fixed. */
const REAL_QUOTES = {
  "Abbie Ding": "Representing our ensemble at Midwest is an incredible honor. It’s the culmination of countless hours of dedication, and I’m grateful to share this milestone with my section and directors.",
  "Hyein Lee": "I am so thankful for my wonderful section and all the incredible memories we’ve made together! Preparing for Midwest has been a joy, and I’m excited to share this performance with everyone.",
  "Nancy Liu": "Playing these remarkable pieces alongside such amazing musicians onstage will not only create lasting memories but also give me a deep sense of purpose. This one-of-a-kind experience opens the door to a whole world of musical journeys, and I’m grateful to share my very best with this ensemble.",
  "Joie Park": "I learned so many valuable lessons playing with this ensemble full of amazing individuals. When people watch our final performance, I hope they can see all of the hard work we have put in and imagine the unforgettable memories we made on the way.",
  "Navni Prasad": "Playing at The Midwest Clinic means to me that teamwork and dedication can lead to amazing opportunities and experiences, even if it seems impossible at such a young age!",
  "Amelie Pribadi": "For me, music is such an important part of my life, and it’s one of the ways I can express feelings and emotions. Being able to share our music and play at Midwest is a great honor. I am excited to be able to convey the story of each piece we play together.",
  "Ana Luisa Salcedo Suriani": "Playing in this ensemble has been one of the best experiences of my life. I feel so fortunate to have joined the Walsh Honor Band this year!",
  "Laura Zhao": "The Midwest Clinic isn’t just a concert; it’s the mirror of every long rehearsal, every early-morning sectional, and every measure we have strived to perfect together.",
  "Darius Alagar": "I’ve always loved listening to and playing music. Getting the opportunity to play the music I love at The Midwest Clinic feels so surreal, and I’m glad I’m here to enjoy it, surrounded by this band program and everyone in it.",
  "Sofia Chaves de Araujo": "Playing in Chicago is an extraordinary opportunity for the 2026–2027 Honor Band, and I’m excited to share our hard work and dedication with the Midwest audience.",
  "Shaby Fisher": "I’m only here because of the support from the wonderful people in my life. Thank you for believing in me!",
  "August Power": "I’m thankful for all the people who help make this possible and for the band directors who spent countless hours working to make this trip perfect.",
  "Leonardo Dumapat": "Earning the opportunity to perform at Midwest is proof that hard work pays off, and I’m thankful to everyone who supported us along the way.",
  "Adam Haas": "Music reaches people in ways words alone never could. Making it to a stage like Midwest isn’t just about natural talent. It’s the result of hours, months, and years of dedication, teamwork, and the guidance of directors who help us to grow.",
  "Euisung Jung": "Being part of the Walsh Honor Band has helped me grow as a musician and learn the importance of teamwork and hard work. Performing at the Midwest Clinic is a very special opportunity to play music and learn from other musicians.",
  "Adrian Meono-Monsivais": "Being able to perform at the 2026 Midwest Clinic is a very big honor. I know that this experience and performance will be one that I will remember and look back on as an incredible experience, with the best music and the most fun I have ever had, for the rest of my life.",
  "Niyanth Raghuram": "Hundreds of hours of hard work with this crew all led to this Midwest performance. I’m grateful to be part of a section where we push each other to grow and make the most of every day!",
  "Irene Renjith": "Going to Midwest is a huge accomplishment, and all of us in Honor Band got to do this not just because we’re talented, but because we have worked so hard towards this. I’m so lucky to get to be a part of the band program, and I’m looking forward to the performance!",
  "Avery Tyler": "Watching my section grow from our very first rehearsal to preparing for the Midwest Clinic has been the best part of this journey. I’m so thankful for how we encourage one another every day and proud of everything we’ve accomplished together.",
  "William Wood": "Setting high standards and putting in the work every rehearsal brought us to Midwest, and I’m thankful to share this milestone with an ensemble that brings out my best.",
  "Chasity Coburn": "This Midwest experience is especially meaningful to me, as it showed me how I can express myself musically and physically, rather than verbally, with the amazing people around me.",
  "Scarlet Mobley": "Performing at the Midwest Clinic feels like a huge accomplishment, and being able to do this is such a great feeling!",
  "Zlata Karmalitova": "I will be forever grateful for all the wonderful things I get to experience in this program: all the new friends, the most amazing music, and the people we get to meet! This experience is just so meaningful to me in so many ways! Being part of this band has meant so much to me and has been a constant source of joy and encouragement.",
  "Sofia Russell": "As a musician, the greatest thing I can do is share music with the world. This experience gives me the opportunity to do so alongside the people I enjoy performing with most.",
  "Jake Hwang": "This once-in-a-lifetime opportunity to perform at the Midwest Clinic has shown me what it feels like to work really hard for something I truly want to achieve.",
  "Niki Karthikeyan": "All the hours of hard work and support from our directors and section have brought us to this amazing moment, and I’m honored to be part of it.",
  "Connor Lee": "Performing at Midwest is a once-in-a-lifetime opportunity that I will never forget.",
  "Eshan Nair": "When we step onto the Midwest stage, I’m proud and grateful to represent the Walsh Band program alongside my peers and directors. The supportive culture we’ve built together is what makes an opportunity like this possible.",
  "Jian Park": "Playing at the Midwest Clinic is the biggest stage of my life. It has also brought me so much closer to my band friends and our awesome band directors!",
  "Elisabeth Terry": "The preparation for Midwest has been so much hard work, but it’s also been so fun, and I wish I could do it all again. This experience has taught me about being a good musician, leader, and friend. I’m so thankful I get to do it all with such great people.",
  "Aidan Vu": "The Midwest Clinic is really special to me because we get to share the stage with countless other world-class musicians who came before us!",
  "Serena Wang": "Playing at Midwest is such a wonderful and unique experience I’ll get to have with my friends. I love making memories with them, and I’m very thankful I get this opportunity.",
  "Natalia Ybarra": "Being part of the Walsh Honor Band and getting a chance to perform at The Midwest Clinic is an experience I will always cherish. We have all worked so hard, and I can’t wait to see it all come together on the big stage.",
  "Asmi Alex Thomas": "Being in the Walsh Band program has taught me that every little thing you do impacts you, the music, and the whole band. Honor Band made me strive to be a better musician and person.",
  "Abhinav Kankanala": "Band is an activity that only gets more rewarding with every rehearsal. I am so grateful for my section and excited every time I get to pick up my instrument and play.",
  "Gabriel Zhang": "Performing at the Midwest Clinic is an absolute wonder to me, and Honor Band has been really fun and engaging. I’ve put a lot of hard work into band, and I think it’s been paying off really well. I couldn’t be happier to be in this amazing band!",
  "Hasini Hewa-Kasakarage": "You never really understand what it’s like to be in this program until you become a part of it and its legacy. We have made so many new friendships and amazing memories together in preparation for this concert, which makes me so thankful for this opportunity to play on the Midwest stage.",
  "Elli Hwang": "Never in a million years would I have ever imagined myself being able to perform at Midwest. I can’t stress enough how grateful I am to get this once-in-a-lifetime opportunity.",
  "Seungyu Kang": "Performing at Midwest is an incredible opportunity to share our passion for music and showcase all the hard work we’ve put in as a band. I’m excited to represent our school and create unforgettable memories.",
  "Yuno Mishina": "I am so thankful to be part of the Walsh Honor Band! I have grown so much through music, friendship, and hard work, and made so many amazing memories along the way. I am proud of our journey and excited to share it at Midwest!",
  "Ekagra Saksham": "Midwest is not just a performance; it is a journey of hard work, dedication, long hours, and tons of fun!",
  "Vedha Vigneswaran": "Playing alto saxophone at the Midwest Clinic will be a memorable experience. Honor Band taught me discipline and hard work. Thank you to our band directors!",
  "Malhar Bagal": "Preparing for and performing at the Midwest Clinic has been a truly inspiring, one-of-a-kind experience.",
  "Zack Bingham": "Don’t count the days; make the days count. I’ve loved every moment in preparation for this concert, and I can’t wait to perform at The Midwest Clinic!",
  "Yeeun (Yenny) Chae": "Performing at the Midwest Clinic means to me that our band community is recognized for the efforts and contributions each one of us makes to bring the music together. Working, learning, and having fun with others in Honor Band has helped me enjoy and bond over music with many people!",
  "Jude Ferrero": "Playing at Midwest means that I get to perform in this amazing concert and truly make the most of the music with my friends.",
  "Sunwoo Jung": "I believe that music brought us together, hard work got us to Chicago, and this experience will be a memory I’ll cherish for a lifetime.",
  "Theo Nellans": "When rehearsals felt challenging, having supportive directors and section mates made all the difference, and I’m so grateful to see all of our hard work come together at Midwest.",
  "Everett Platt": "The experience of playing in the Walsh Honor Band is just phenomenal. We work hard and we support each other every day, and it’s an amazing environment for growth and learning. Everyone knows everyone, the band directors are out of this world, and we can’t have any better opportunities to showcase our musicianship than the Midwest Clinic! I love creating and telling stories through music with my friends, and it’s just amazing!",
  "Ethan Bergeron": "So many people have put so much into making this performance spectacular. I am excited to be able to share the performance with my friends, directors, and our audience!",
  "Thoshika Gali": "Being able to play at Midwest is a wonderful honor, and I’m so grateful for the opportunity to step onto that stage. I’m very thankful for the band directors helping us get to this moment, and I’m so thankful for all my friends for encouraging me and always being supportive!",
  "SeoJun Kuk": "Performing at the Midwest Clinic is a great opportunity as an individual and as a group to show the world how we make music together.",
  "Elianna Ma": "Being in the Walsh Band is such an honor and a joy! I’m so grateful I get the opportunity to perform with all these wonderful people. Band is truly where the magic happens!",
  "Neha Murali": "Performing at the Midwest Clinic is a tremendous honor, but what truly makes it an unforgettable experience is being able to share the experience with my Honor Band family.",
  "Tamanna Narayan": "Being part of the Walsh Honor Band family has taught me the true meaning of dedication, hard work, and teamwork. I will forever cherish our journey to Midwest, the incredible friendships, and the unforgettable memories we’ve made together.",
  "Sevi Cochran": "Being in the Walsh Band, I have grown so much, not only as a musician but also as a person! I am incredibly grateful for this once-in-a-lifetime opportunity to perform at The Midwest Clinic with the Walsh Honor Band!",
  "Aaryesh Dasgupta": "Playing at Midwest is really exciting! I am honored to share this incredible music with the rest of the world.",
  "Prisha Gupta": "I feel honored and proud to have this amazing opportunity to perform at the Midwest Clinic alongside my favorite people, making unforgettable music and memories!",
  "Rishi Kotha": "All the hard work that we have put into this performance has been incredible! I am so excited for everyone to hear this music we have prepared!",
  "Miles Ledgerwood": "It’s not being a talented musician that got us here; it’s the hard work that we put in every day to make this incredible experience possible.",
  "Eli Shadle": "Being invited has been a tremendous honor, and I’m proud to be part of this group who has worked so hard to get here.",
  "Senuka Abeysinghe": "Going into middle school, one of my biggest goals was to be in the Walsh Honor Band, and I couldn’t be happier to be in such a great band and have the chance to perform at the Midwest Clinic. Performing at the Midwest Clinic is an absolute dream, and it shows that the hard work I have put into playing my instrument really has paid off.",
  "Aryav Bheemreddy": "I am very excited to go to Midwest and showcase all our hard work to the rest of the world!",
  "Geun Bum (Aiden) Kim": "It is such a wonderful experience to perform at the Midwest Clinic, and I’m deeply thankful to everyone who supported our band and helped make this dream a reality.",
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
    "Ana Luisa Salcedo Suriani": "[Draft] My whole family is in the audience today. I hope they can pick out the flutes!",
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
    "Yeeun (Yenny) Chae": "[Draft] Chicago in December is freezing, but I'm too excited to notice.",
    "Malhar Bagal": "[Draft] This band taught me that every part matters, even the ones nobody notices.",
    "Jude Ferrero": "[Draft] I can't wait to look out from the stage and see everyone who came to hear us.",
    "SeoJun Kuk": "[Draft] People say horn is the hardest instrument, and that's exactly why I love it.",
    "Tamanna Narayan": "[Draft] The horn melody in Pale Blue Dot is my favorite moment of the whole concert.",
    "Thoshika Gali": "[Draft] I've grown so much as a musician this year — and as a person.",
    "Elianna Ma": "[Draft] When we're really together, our section sounds like one giant horn. That's the goal every rehearsal.",
    "Ethan Bergeron": "[Draft] Every time we play The Way We Do Anything..., I think about how far we've come since August.",
    "Neha Murali": "[Draft] I just hope we make Walsh proud today.",
    "Aaryesh Dasgupta": "[Draft] Bass trombone is all about that big, warm sound at the bottom. I love feeling it through the floor.",
    "Prisha Gupta": "[Draft] Ogres and Goblins is the most fun piece to play. You'll see why!",
    "Eli Shadle": "[Draft] Our slide positions had to be perfect for Frequency. We worked on it for weeks.",
    "Sevi Cochran": "[Draft] This is the coolest thing I've ever gotten to do, and I get to do it with my friends.",
    "Rishi Kotha": "[Draft] I learned to never give up on a hard passage. Eventually, it clicks.",
    "Miles Ledgerwood": "[Draft] Thank you to our directors and lesson teachers for believing in us.",
    "Aryav Bheemreddy": "[Draft] Euphonium might be the most underrated instrument in band. Listen for us!",
    "Geun Bum (Aiden) Kim": "[Draft] Playing at Midwest feels like the big game, except everyone's on the same team.",
    "Senuka Abeysinghe": "[Draft] The best part of this year was watching the whole band get better together.",
    "August Power": "[Draft] Tubas are the heartbeat of the band. If we're steady, everybody's steady.",
    "Sofia Chaves de Araujo": "[Draft] Carrying a tuba around Chicago is a workout, but it's worth it.",
    "Shaby Fisher": "[Draft] I'm going to remember this performance for the rest of my life.",
    "Darius Alagar": "[Draft] I love the moment at the end of a piece when the sound is still ringing and nobody moves.",
    "Adam Haas": "[Draft] Percussion gets to play the coolest instruments. Wait until you hear the sound effects in Ogres and Goblins.",
    "Irene Renjith": "[Draft] Frequency starts with percussion, so we set the groove for the whole band. No pressure!",
    "Adrian Meono-Monsivais": "[Draft] Moving all of our equipment is half the job. Playing it is the best half.",
    "Niyanth Raghuram": "[Draft] Counting rests is a skill too, and I've gotten really good at it this year.",
    "Euisung Jung": "[Draft] The mallet parts in Rozana are so delicate. I hope people listen closely.",
    "Leonardo Dumapat": "[Draft] Playing at Midwest is something I'll be telling people about for the rest of my life.",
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
  paras(text) { return String(text).split(/\n\s*\n/).map(t => "<p>" + window.PROGRAM_UTIL.rich(t) + "</p>").join(""); },
  /** Escaped text with *titles* in italics. */
  rich(t) { return window.PROGRAM_UTIL.esc(t).replace(/\*([^*\n]+)\*/g, "<em>$1</em>"); },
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
