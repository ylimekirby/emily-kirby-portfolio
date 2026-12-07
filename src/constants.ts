export const CDN = 'https://res.cloudinary.com/dbaj7kskc/image/upload/';

export interface Project {
  id: string;
  number: string;
  title: string;
  role: string | string[];
  director: string;
  type: string;
  image: string;
  video: string;
  landingVideo?: string;
  trailer?: string;
  slug: string;
  year: string;
  quote: string;
  descriptionCol1: string;
  descriptionCol2: string;
  logline?: string;
  directorsStatement?: string;
  producersStatement?: string;
  createdBy?: string;
  streamer?: string;
  genre?: string;
  runTime?: string;
  technicalDetails?: {
    runTime: string;
    format: string;
    language: string;
    aspectRatio: string;
    sound: string;
  };
  btsGalleries?: string[][];
  btsImages: string[];
  credits: {
    section: string;
    items: { role: string; name: string }[];
  }[];
  cast?: { role: string; name: string }[];
  awardCount: number;
  awardDetails: {
    icon: string;
    count: string;
    label: string;
    subLabel: string;
    hasOwnWreath?: boolean; // true if the festival logo already includes laurels, so the site's wreath is hidden
  }[];
  status?: string;
  links?: string[];
  productionCompany?: string | null;
  location?: string;
  hideAwards?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: '0',
    number: '00',
    title: 'Showreel',
    role: ["Director/Producer"],
    director: 'Emily Kirby',
    type: 'Showreel',
    year: '2026',
    image: CDN + 'media/00_showreel/Showreel.png',
    video: 'https://www.youtube.com/embed/J4yPcCghzOM',
    landingVideo: 'https://player.vimeo.com/video/1193335744',
    slug: 'showreel',
    quote: "The first half of life is learning to be an adult. The second half is learning to be a child.",
    logline: "With a background in Graphic Design Communication from Central Saint Martins and a Master’s from the London Film School, she has worked as Head Producer on two feature films and across more than 30 short films in multiple departments. She now focuses on integrating emerging technologies, including AI, to develop more agile, collaborative, and future-facing approaches to filmmaking.",
    directorsStatement: `“The first half of life is learning to be an adult. The second half is learning to be a child.” - Pablo Picasso\n\nFilm is, to me, an attempt to articulate both the struggle and beauty of being alive, best approached through a kind of naive honesty—one that resists judgement and prioritises genuine observation. You can’t recreate life truthfully without first trying to understand it, and that same openness we extend to characters must also exist in how we work with one another. I’m interested in making films that are honest and poignant, but also playful—approaching the process with the intent of an adult and the curiosity of a child.\n\nAs the industry evolves, I’m drawn to using new technologies to create more efficient, cost-effective ways of working without losing sight of the human core of a project. What excites me most is the potential for film to foster connection—on set and beyond it—through shared patterns of experience that feel at once deeply personal and universally recognisable. At the end of the day, filmmaking should be taken seriously, but it should also be fun—a collaborative act of play that brings people together on and off screen.`,
    descriptionCol1: "",
    descriptionCol2: "",
    btsImages: [],
    btsGalleries: [
      [CDN + 'media/BTS/01_crackon/1.jpg'], 
      ['https://picsum.photos/seed/s13/1200/800', 'https://picsum.photos/seed/s14/1200/800', 'https://picsum.photos/seed/s15/1200/800', 'https://picsum.photos/seed/s16/1200/800', 'https://picsum.photos/seed/s17/1200/800', 'https://picsum.photos/seed/s18/1200/800', 'https://picsum.photos/seed/s19/1200/800', 'https://picsum.photos/seed/s20/1200/800', 'https://picsum.photos/seed/s21/1200/800', 'https://picsum.photos/seed/s22/1200/800', 'https://picsum.photos/seed/s23/1200/800', 'https://picsum.photos/seed/s24/1200/800'],
      ['https://picsum.photos/seed/s25/1200/800', 'https://picsum.photos/seed/s26/1200/800', 'https://picsum.photos/seed/s27/1200/800', 'https://picsum.photos/seed/s28/1200/800', 'https://picsum.photos/seed/s29/1200/800', 'https://picsum.photos/seed/s30/1200/800', 'https://picsum.photos/seed/s31/1200/800', 'https://picsum.photos/seed/s32/1200/800', 'https://picsum.photos/seed/s33/1200/800', 'https://picsum.photos/seed/s34/1200/800', 'https://picsum.photos/seed/s35/1200/800', 'https://picsum.photos/seed/s36/1200/800'],
      ['https://picsum.photos/seed/s37/1200/800', 'https://picsum.photos/seed/s38/1200/800', 'https://picsum.photos/seed/s39/1200/800', 'https://picsum.photos/seed/s40/1200/800', 'https://picsum.photos/seed/s41/1200/800', 'https://picsum.photos/seed/s42/1200/800', 'https://picsum.photos/seed/s43/1200/800', 'https://picsum.photos/seed/s44/1200/800', 'https://picsum.photos/seed/s45/1200/800', 'https://picsum.photos/seed/s46/1200/800', 'https://picsum.photos/seed/s47/1200/800', 'https://picsum.photos/seed/s48/1200/800']
    ],
    credits: [],
    awardCount: 0,
    awardDetails: [],
    productionCompany: "Kirby Productions",
    location: "London"
  },
  {
    id: '1',
    number: '01',
    title: 'Crack On',
    role: ["Writer", "Director", "Producer", "Editor"],
    director: 'Emily Kirby',
    type: 'Short Film',
    year: '2026',
    image: CDN + 'media/01_crackon/BTS/_7.jpg',
    video: 'https://www.youtube.com/embed/LF7V50WPrck',
    landingVideo: 'https://player.vimeo.com/video/1193732151?h=7fa8a2faee',
    trailer: 'https://www.youtube.com/embed/LF7V50WPrck',
    slug: 'crack-on',
    quote: "A raw exploration of resilience and the human spirit.",
    logline: "When 8-year-old Max discovers a dead fox, his childish superstitions spiral into a surreal quest to protect his family — a journey haunted by his father’s past",
    directorsStatement: `Do you remember the first time you truly became aware of death?\n\nFor Max, that moment comes when he spots a dead fox on the side of the road. It casts old family stories in a new and unsettling light, suddenly making mortality feel uncomfortably close to the people he loves. This discovery sends his childish superstitions spinning into surreal worlds that reflect his growing anxiety. At its core, the film is about finding the courage to face our fears and step into the unknown.\n\nThe story is inspired by my own family. My grandmother died of a brain aneurysm when my father was a young boy, and when my brother eventually learned about it, it sparked deep anxiety about our parents dying. I didn’t share those fears growing up, but I watched how profoundly it affected him. Now, I find myself confronting my own version of that uncertainty—especially as the world shifts so rapidly, and things that once felt permanent seem to change in ways we can’t predict.\n\nThis collision of childhood fear and modern anxiety inspired me to explore how imagination can transform dread into myth.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Coming of age / psychological thriller",
    runTime: "12:59",
    createdBy: "Emily Kirby",
    technicalDetails: {
      runTime: "12:59",
      format: "DJI Ronin 4",
      language: "English",
      aspectRatio: "2.39:1",
      sound: "Stereo or 5.1"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director', name: 'Emily Kirby' },
          { role: 'Director of Photography', name: 'Zhanbo Yu' },
          { role: 'Co-Producer', name: 'Star Johnson' },
          { role: 'Co-Producer', name: 'Emily Kirby' },
          { role: 'Production Designer', name: 'Tamar Lang' },
          { role: 'Sound Recordist', name: 'Rufus Ambler' },
          { role: 'Editor', name: 'Emily Kirby' },
          { role: 'Composer', name: 'Josh Curtis' }
        ]
      }
    ],
    cast: [
      { role: 'Max McCarthy', name: 'Max Crisp' },
      { role: 'Dad / Jay McCarthy', name: 'Rory Fleck Bryne' },
      { role: 'Danny', name: 'Jack Vakil Tcherniak' },
      { role: 'Grandma Jules', name: 'Niamh Doyle' },
      { role: 'Mother', name: 'Tamar Lang' }
    ],
    awardCount: 1,
    awardDetails: [
      {
        icon: '/media/logos/logo_cannes.png',
        count: 'x1',
        label: 'Cannes Indie Shorts Awards',
        subLabel: 'Award Winner 2026',
        hasOwnWreath: true
      }
    ],
    status: "Unreleased",
    productionCompany: "LFS",
    location: "London",
    links: ["https://www.instagram.com/crackon_film/"],
    btsImages: [],
    btsGalleries: [
      //01//
      [CDN + 'media/01_crackon/bts/_1.jpg',
CDN + 'media/01_crackon/bts/_2.jpeg',
CDN + 'media/01_crackon/bts/_3.jpeg',
CDN + 'media/01_crackon/bts/_4.jpeg',
CDN + 'media/01_crackon/bts/_5.jpeg',
CDN + 'media/01_crackon/bts/_6.jpg',
CDN + 'media/01_crackon/bts/_7.jpg',
CDN + 'media/01_crackon/bts/_8.jpeg',
CDN + 'media/01_crackon/bts/_9.jpeg',
CDN + 'media/01_crackon/bts/_10.jpeg',
CDN + 'media/01_crackon/bts/_11.jpeg',
CDN + 'media/01_crackon/bts/_12.jpeg',],
         //02//
       [CDN + 'media/01_crackon/bts/_13.jpeg',
CDN + 'media/01_crackon/bts/_14.jpeg',
CDN + 'media/01_crackon/bts/_15.jpeg',
CDN + 'media/01_crackon/bts/_16.jpeg',
CDN + 'media/01_crackon/bts/_17.jpeg',
CDN + 'media/01_crackon/bts/_18.jpeg',
CDN + 'media/01_crackon/bts/_19.jpeg',
CDN + 'media/01_crackon/bts/_20.jpeg',
CDN + 'media/01_crackon/bts/_21.jpeg',
CDN + 'media/01_crackon/bts/_22.jpeg',
CDN + 'media/01_crackon/bts/_23.jpeg',
CDN + 'media/01_crackon/bts/_24.jpeg',],
       //03//
       [CDN + 'media/01_crackon/bts/_25.jpeg', 
CDN + 'media/01_crackon/bts/_26.jpeg',
CDN + 'media/01_crackon/bts/_27.jpeg',
CDN + 'media/01_crackon/bts/_28.jpeg',
CDN + 'media/01_crackon/bts/_29.jpeg',
CDN + 'media/01_crackon/bts/_30.jpeg',
CDN + 'media/01_crackon/bts/_31.jpeg',
CDN + 'media/01_crackon/bts/_32.jpeg',
CDN + 'media/01_crackon/bts/_33.jpeg',
CDN + 'media/01_crackon/bts/_35.jpeg',
CDN + 'media/01_crackon/bts/_36.jpeg',],
      
          ]
  },
  {
    id: '2',
    number: '02',
    title: 'Fathoms',
    role: ["Writer", "Director", "Producer"],
    director: 'Emily Kirby',
    type: 'Short Film',
    year: '2024',
    image: CDN + 'media/02_fathoms/bts/_25.jpg',
    video: 'https://www.youtube.com/embed/4BJbqwMyAf8',
    landingVideo: 'https://player.vimeo.com/video/1193337888',
    slug: 'fathoms',
    quote: "Diving deep into the subconscious to find clarity.",
    logline: "On a mission to extract information from a foreign entity, two submariners experience a slip of reality, exacerbating the men’s opposing views, threatening both their relationship and the mission.",
    directorsStatement: `How does confronting mortality affect the pathology of the crew. How does this knowledge affect the way they interact?\n\nFathoms is a film about perspective, where the opposing viewpoints of its characters invite the viewer to draw their own conclusions about reality, raising questions about how uncertainty shapes relationships. In close collaboration with the actors, we aim to build a rich, layered world driven by subtext, expressed through nuanced performances, considered set design, and detailed set dressing. While the film engages with broader philosophical ideas, it is equally focused on how filmmaking techniques can deepen narrative—using tonality, tempo, and rhythm to shape atmosphere and fully establish the world of Fathoms.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Psychological thriller",
    runTime: "9:40",
    createdBy: "Emily Kirby",
    technicalDetails: {
      runTime: "9:40",
      format: "Alexa Mini",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director', name: 'Emily Kirby' },
          { role: 'Director of Photography', name: 'Tahsin Singh' },
          { role: 'Co-Producer', name: 'Mriganka Goswami' },
          { role: 'Co-Producer', name: 'Emily Kirby' },
          { role: 'AD', name: 'Tony Barroso' },
          { role: 'Production Designer', name: 'Qi Tao' },
          { role: 'Art Director/Costume', name: 'Joseph Lihou' },
          { role: 'Sound Recordist', name: 'Rufus Ambler' },
          { role: 'Editor/Cam Op', name: 'Xinyu Chen' },
          { role: 'Composer', name: 'Joseph Lihou' }
        ]
      }
    ],
    cast: [
      { role: 'Captain Lawrence', name: 'Sam Halpenny' },
      { role: 'Co-Captain Morgan', name: 'Connor Howe' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Unreleased",
    productionCompany: "LFS",
    location: "London",
    btsImages: [],
    btsGalleries: [
      //01//
[CDN + 'media/02_fathoms/bts/_1.jpeg',
CDN + 'media/02_fathoms/bts/_2.jpeg',
CDN + 'media/02_fathoms/bts/_3.jpeg',
CDN + 'media/02_fathoms/bts/_4.jpeg',
CDN + 'media/02_fathoms/bts/_5.jpeg',
CDN + 'media/02_fathoms/bts/_6.jpeg',
CDN + 'media/02_fathoms/bts/_7.jpeg',
CDN + 'media/02_fathoms/bts/_8.jpeg',
CDN + 'media/02_fathoms/bts/_9.jpeg',
CDN + 'media/02_fathoms/bts/_10.jpeg',
CDN + 'media/02_fathoms/bts/_11.jpeg',
CDN + 'media/02_fathoms/bts/_12.jpeg'],
//02//
[CDN + 'media/02_fathoms/bts/_13.jpeg',
CDN + 'media/02_fathoms/bts/_14.jpeg',
CDN + 'media/02_fathoms/bts/_15.jpeg',
CDN + 'media/02_fathoms/bts/_16.jpeg',
CDN + 'media/02_fathoms/bts/_17.jpeg',
CDN + 'media/02_fathoms/bts/_18.jpeg',
CDN + 'media/02_fathoms/bts/_19.jpeg',
CDN + 'media/02_fathoms/bts/_20.jpeg',
CDN + 'media/02_fathoms/bts/_21.jpeg',
CDN + 'media/02_fathoms/bts/_22.jpeg',
CDN + 'media/02_fathoms/bts/_23.jpeg',
CDN + 'media/02_fathoms/bts/_24.jpeg'],
//03//
[CDN + 'media/02_fathoms/bts/_25.jpg',
CDN + 'media/02_fathoms/bts/_26.jpeg',
CDN + 'media/02_fathoms/bts/_27.jpeg',
CDN + 'media/02_fathoms/bts/_28.jpeg',
CDN + 'media/02_fathoms/bts/_29.jpeg',
CDN + 'media/02_fathoms/bts/_30.jpeg',
CDN + 'media/02_fathoms/bts/_31.jpeg',
CDN + 'media/02_fathoms/bts/_32.jpeg',
CDN + 'media/02_fathoms/bts/_33.jpeg',
CDN + 'media/02_fathoms/bts/_34.jpeg',
CDN + 'media/02_fathoms/bts/_35.jpeg',
CDN + 'media/02_fathoms/bts/_36.jpeg'],

        ]
  },
  {
    id: '3',
    number: '03',
    title: 'Lobby',
    role: ["Writer", "Director", "Producer", "Editor"],
    director: 'Emily Kirby',
    type: 'Short Film',
    year: '2023',
    image: CDN + 'media/03_lobby/bts/still.jpg',
    video: 'https://www.youtube.com/embed/oqFABSXIhCA',
    landingVideo: 'https://player.vimeo.com/video/1193445178?h=8d16ec8bfd',
    slug: 'the-lobby',
    quote: "Waiting is an art form in itself.",
    logline: "An agoraphobic social media addict watches as her drug of choice consumes her room, creating an inescapable internet purgatory.",
    directorsStatement: `What do we lose when a life that feels better replaces a life that is real? Is the desire for “more” actually a sign that we need less—and if so, why is that so hard to accept?\n\nThe Lobby grows out of that tension. It’s a film about a girl who doesn’t so much fall into technology as dissolve into it, and about how seductive that dissolution can be when reality feels flat by comparison. What excites me most is using animation as both a narrative cheat code and a kind of visual mischief—letting information, psychology, and sensation blur together so that exposition becomes something you can see and feel rather than just hear. I’m interested in that playful overlap: where images carry ideas, where humor softens something heavier, and where the audience is invited to enjoy the spectacle even as it quietly implicates them. Ultimately, this project is less a warning than an exploration—of excess, of escape, and of the slightly absurd, very human desire to optimize ourselves out of being human at all.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Psychological thriller/Coming of age",
    runTime: "31:34",
    createdBy: "Emily Kirby",
    technicalDetails: {
      runTime: "31:34",
      format: "FX6",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director', name: 'Emily Kirby' },
          { role: 'Cinematography', name: 'Will Rollinson' },
          { role: 'Cinematography', name: 'Andreas Kristoff' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: 'Sound', name: 'Liam Talbot' },
          { role: 'SFX/Make up', name: 'Emilia Conroy' },
          { role: 'Art Director', name: 'Ella Bas-Backer' }
        ]
      }
    ],
    cast: [
      { role: 'Eve', name: 'Anie Rose Daly' },
      { role: 'Martha', name: 'Izzy Stevenson' },
      { role: 'Narrator', name: 'Hattie Ford' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Unreleased",
    hideAwards: true,
    productionCompany: "Kirby Productions",
    location: "London",
    btsImages: [],
    btsGalleries: [
      //01//
[CDN + 'media/03_lobby/bts/_0.jpeg',
CDN + 'media/03_lobby/bts/_1.jpeg',
CDN + 'media/03_lobby/bts/_2.jpeg',
CDN + 'media/03_lobby/bts/_3.jpeg',
CDN + 'media/03_lobby/bts/_4.jpeg',
CDN + 'media/03_lobby/bts/_5.jpeg',
CDN + 'media/03_lobby/bts/_6.jpeg',
CDN + 'media/03_lobby/bts/_7.jpeg',
CDN + 'media/03_lobby/bts/_8.jpeg',
CDN + 'media/03_lobby/bts/_9.jpeg',
CDN + 'media/03_lobby/bts/_10.jpeg',
CDN + 'media/03_lobby/bts/_11.jpeg'],
//02//
[CDN + 'media/03_lobby/bts/_12.jpeg',
CDN + 'media/03_lobby/bts/_13.jpeg',
CDN + 'media/03_lobby/bts/_15.jpeg',
CDN + 'media/03_lobby/bts/_16.jpeg',
CDN + 'media/03_lobby/bts/_17.jpeg',
CDN + 'media/03_lobby/bts/_18.jpeg',
CDN + 'media/03_lobby/bts/_19.jpeg',
CDN + 'media/03_lobby/bts/_20.jpeg',
CDN + 'media/03_lobby/bts/_21.jpeg',
CDN + 'media/03_lobby/bts/_22.jpeg',
CDN + 'media/03_lobby/bts/_23.jpeg',
CDN + 'media/03_lobby/bts/_24.jpeg'],
       
    ]
  },
  {
    id: '4',
    number: '004',
    title: 'Damaged Goods',
    role: ["Co-Producer"],
    director: 'Sherice Griffiths',
    type: 'Feature Film',
    year: '2025',
    image: CDN + 'media/04_damagedgoods/bts/still.png',
    video: 'https://res.cloudinary.com/dbaj7kskc/video/upload/v1779160167/foqxlitg8afehprnozod.mov',
    slug: 'damaged-goods',
    quote: "Estimated Completion end of 2026",
    logline: "After killing her abusive fiancé in self-defense, a refined woman and her drug-addled best friend embark on a chaotic, blood-soaked night of body disposal that spirals into a high-stakes turf war with a ruthless crime lord.",
    producersStatement: `Collaborating with BAFTA-winning screenwriter Sherice Griffiths on Damaged Goods was an immediate 'yes'—the script’s razor-sharp wit and visceral tension demanded to be brought to life. Navigating the challenges of a micro-budget, I leveraged my extensive background in short-form cinema to masterfully bridge the gap between ambitious vision and fiscal reality. By strategically funneling resources, we achieved an incredible production value that belies our budget, securing seven distinct locations, a full professional crew, and complex practical SFX, including automotive stunts and high-intensity ballistic squib sequences.\n\nAnchored by the powerhouse performances of Kevin McNally (Pirates of the Caribbean) and Bryony Corrigan (The Goes Wrong Show), our team executed a rigorous two-week principal photography schedule with surgical precision. The result is a film that balances polished, high-end aesthetics with raw, relentless energy. Damaged Goods is a testament to what can be achieved when elite talent and resourceful producing converge, delivering a cinematic experience that is as narratively daring as it is technically impressive.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Dark Comedy Thriller",
    runTime: "75",
    createdBy: "Sherice Griffiths",
    technicalDetails: {
      runTime: "75",
      format: "RED Komodo 6K",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director/Producer', name: 'Sherice Griffiths' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: 'AD', name: 'Enzo Kaletta' },
          { role: 'Cinematography', name: 'Ross Yeandle' },
          { role: 'Gaffer/1st AC', name: 'Dominic Sohail' },
          { role: 'Script Supervisor', name: 'Josh Cully' },
          { role: 'Production Designer', name: 'Joseph Lihou' },
          { role: 'Sound Mixer', name: 'Glyn L Bevan' },
          { role: 'Stunt Coordinator', name: 'Ronin Traynor' }
        ]
      }
    ],
    cast: [
      { role: 'Emma Robson', name: 'Emma Robson' },
      { role: 'Bryony Corrigan', name: 'Bryony Corrigan' },
      { role: 'Kevin McNally', name: 'Kevin McNally' },
      { role: 'Kieran Thompsett', name: 'Kieran Thompsett' },
      { role: 'Jacob Fowler', name: 'Jacob Fowler' },
      { role: 'Emma Vansittart', name: 'Emma Vansittart' },
      { role: 'Chris Newman', name: 'Chris Newman' },
      { role: 'Susan Bovell', name: 'Susan Bovell' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "In Development – Est. Completion 2026",
    productionCompany: "Roguish Films",
    location: "London",
    links: ["https://www.imdb.com/title/tt36437089/", "https://www.instagram.com/damagedgoodsfilm/"],
    btsImages: [],
    btsGalleries: [
         //01//
[CDN + 'media/04_damagedgoods/bts/_1.jpeg',
CDN + 'media/04_damagedgoods/bts/_2.JPG',
CDN + 'media/04_damagedgoods/bts/_3.jpeg',
CDN + 'media/04_damagedgoods/bts/_4.jpeg',
CDN + 'media/04_damagedgoods/bts/_6.jpeg',
CDN + 'media/04_damagedgoods/bts/_7.jpeg',
CDN + 'media/04_damagedgoods/bts/_8.jpeg',
CDN + 'media/04_damagedgoods/bts/_9.jpeg',
CDN + 'media/04_damagedgoods/bts/_10.jpeg',
CDN + 'media/04_damagedgoods/bts/_11.jpeg',
CDN + 'media/04_damagedgoods/bts/_12.jpeg',
CDN + 'media/04_damagedgoods/bts/_13.JPG'],
//02//
[CDN + 'media/04_damagedgoods/bts/_14.jpeg',
CDN + 'media/04_damagedgoods/bts/_15.jpeg',
CDN + 'media/04_damagedgoods/bts/_16.jpeg',
CDN + 'media/04_damagedgoods/bts/_17.JPG',
CDN + 'media/04_damagedgoods/bts/_18.jpeg',
CDN + 'media/04_damagedgoods/bts/_19.jpeg',
CDN + 'media/04_damagedgoods/bts/_21.jpeg',
CDN + 'media/04_damagedgoods/bts/_22.jpeg',
CDN + 'media/04_damagedgoods/bts/_24.jpeg',
CDN + 'media/04_damagedgoods/bts/_5.jpeg',
CDN + 'media/04_damagedgoods/bts/_20.jpeg',
CDN + 'media/04_damagedgoods/bts/_23.jpeg'],
    ]
  },
  {
    id: '5',
    number: '005',
    title: 'VVS',
    role: ["Co-Producer"],
    director: 'Oliver Crawford',
    type: 'Feature Film',
    year: '2025',
    image: CDN + 'media/05_vvs/bts/still.png',
    video: 'https://www.youtube.com/embed/GWLRuUPIGw0',
    slug: 'vvs',
    quote: "Estimated Completion end of 2026",
    logline: "To ascend the ranks of a surreal criminal underworld, a rising rap duo must navigate a drug-fueled \"circus from hell\" where every ally wears a mask and the line between the performance and the nightmare is non-existent.",
    producersStatement: `Collaborating with Oliver Crawford—an award-winning music video director and seasoned Warner Bros. location scout—elevated the visual language of V.V.S Villains to a cinematic scale. Crawford’s industry-leading expertise allowed us to secure a series of iconic, high-contrast environments, ranging from the claustrophobic depths of a submarine at Historic Dockyard Chatham to the neon-drenched labyrinth of God’s Own Junk Yard and the brutalist grandeur of the Barbican. This project represents a bold, avant-garde fusion of high-concept music video aesthetics and narrative feature filmmaking, blending the two formats into a singular, experimental cinematic experience.\n\nManaging this gritty, high-stakes production required navigating a complex logistical landscape of shifting locations and a sprawling cast and crew. Beyond the core performances, we successfully integrated a diverse array of professional dancers, trained animals, and specialized craftspeople, including street artists and pyrotechnicians. From fire-breathers at the gates to a 'Last Supper' of masked villains, the film is a testament to our team's ability to execute a large-scale, experimental vision with technical precision and raw, uninhibited energy`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Feature Music video",
    runTime: "59:35",
    createdBy: "Oliver Crawford",
    technicalDetails: {
      runTime: "59:35",
      format: "Alexa Mini",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo or 7.1"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Director/Writer', name: 'Oliver Crawford' },
          { role: 'Writer', name: 'Shaneesa' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: '1st AD', name: 'Reece Bagrowski' },
          { role: '1st AD', name: 'Callum Fletcher' },
          { role: 'Stunt Co-ordinator', name: 'Fenix Searle' },
          { role: 'Editor', name: 'Alec Baldwin' },
          { role: 'DOP', name: 'Brendan Harvey' },
          { role: 'Focus Puller', name: 'Jason Henwood' },
          { role: 'Focus Puller', name: 'Ben Banayo' },
          { role: 'Loader', name: 'Ozzy Miller' },
          { role: 'Loader', name: 'Jav Davis' },
          { role: 'Series Gaffer', name: 'Mathew Nolan' }
        ]
      }
    ],
    cast: [
      { role: 'Lead', name: 'Shavaughn Quavar' },
      { role: 'Lead', name: 'Joao Paulo Cruse' },
      { role: 'Patricia/Lead Dance', name: 'Shaneesa' },
      { role: 'Actress', name: 'Gabriela Abrahao Pino de Oliverira' },
      { role: 'Hostess/Jose', name: 'Birdie' },
      { role: 'B/Dancer', name: 'Botshelo Nkolobe' },
      { role: 'Key dancer', name: 'Alexa Norman' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "In Development – Est. Completion 2026",
    productionCompany: null,
    location: "London",
    btsImages: [],
    btsGalleries: [
      ///01//
[CDN + 'media/05_vvs/BTS/_0.jpeg',
CDN + 'media/05_vvs/BTS/_1.jpeg',
CDN + 'media/05_vvs/BTS/_2.jpeg',
CDN + 'media/05_vvs/BTS/_3.jpeg',
CDN + 'media/05_vvs/BTS/_4.jpeg',
CDN + 'media/05_vvs/BTS/_5.jpeg',
CDN + 'media/05_vvs/BTS/_6.jpeg',
CDN + 'media/05_vvs/BTS/_7.jpeg',
CDN + 'media/05_vvs/BTS/_8.jpeg',
CDN + 'media/05_vvs/BTS/_9.jpeg',
CDN + 'media/05_vvs/BTS/_10.jpeg',
CDN + 'media/05_vvs/BTS/_11.jpeg'],
//02//
[CDN + 'media/05_vvs/BTS/_12.jpeg',
CDN + 'media/05_vvs/BTS/_13.jpeg',
CDN + 'media/05_vvs/BTS/_14.jpeg',
CDN + 'media/05_vvs/BTS/_15.jpeg',
CDN + 'media/05_vvs/BTS/_16.jpeg',
CDN + 'media/05_vvs/BTS/_17.jpeg',
CDN + 'media/05_vvs/BTS/_18.jpeg',
CDN + 'media/05_vvs/BTS/_19.jpeg',
CDN + 'media/05_vvs/BTS/_22.jpeg',
CDN + 'media/05_vvs/BTS/_23.jpeg',
CDN + 'media/05_vvs/BTS/_24.jpeg',
CDN + 'media/05_vvs/BTS/_25.jpeg'],
      ]
  },
  {
    id: '6',
    number: '006',
    title: 'Resonate',
    role: ["Director", "Producer"],
    director: 'Emily Kirby',
    type: 'Short Film',
    year: '2024',
    image: CDN + 'media/06_resonate/bts/still.png',
    video: 'https://www.youtube.com/embed/nDkENePBcqM',
    slug: 'resonate',
    quote: "The echoes of our actions define our future.",
    logline: "A sound artist navigates the aggressive, pulsating soundscape of London to transform urban noise into a meditative \"symphony of deep listening,\" discovering that the path to absolute silence lies within the heart of the city's chaos.",
    producersStatement: `RESONATE is an experimental film that depicts how sound affects the inhabitance of a city. Simone, who acts as a conduit for the audience, guides us through his experience of how sound can agitate or relax — an exposional documentary style to give a brief essence of how sound affects us.\n\nThe poetic imagery of London will display how Simone can accept sounds as they arrive without sending them through a hierarchy. Thus, the audience is pushed to question themselves about how open they are to sound.\nKnowing that we are screening this film and will have auditory control, we decided to use this to enhance the emotional potency of the film. Using frequencies with specific effects, we will take the audience on an experience that will take them from overwhelmed to focused/open.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Documentary",
    runTime: "9:40",
    createdBy: "Emily Kirby",
    technicalDetails: {
      runTime: "9:40",
      format: "FX6",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director', name: 'Emily Kirby' },
          { role: 'Cinematography', name: 'Daniel Mizrachi' },
          { role: 'Producer', name: 'Zoe Hao' },
          { role: 'Co-Producer', name: 'Emily Kirby' },
          { role: 'Sound/Edit', name: 'Dhairya Zaveri' },
          { role: 'Score', name: 'Joseph Lihou' },
          { role: 'Mixed by', name: 'Cecile Janet' }
        ]
      }
    ],
    cast: [
      { role: 'Simonê Salvåtici', name: 'Simonê Salvåtici' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Unreleased",
    productionCompany: "LFS",
    location: "London",
    btsImages: [],
    btsGalleries: [
      //01//
[CDN + 'media/06_resonate/bts/_1.jpeg',
CDN + 'media/06_resonate/bts/_2.jpeg',
CDN + 'media/06_resonate/bts/_3.jpeg',
CDN + 'media/06_resonate/bts/_4.jpeg',
CDN + 'media/06_resonate/bts/_5.jpeg',
CDN + 'media/06_resonate/bts/_6.jpeg',
CDN + 'media/06_resonate/bts/_7.jpeg',
CDN + 'media/06_resonate/bts/_8.jpeg',
CDN + 'media/06_resonate/bts/_9.jpeg',
CDN + 'media/06_resonate/bts/_10.jpeg',
CDN + 'media/06_resonate/bts/_11.jpeg',
CDN + 'media/06_resonate/bts/_12.jpeg'],
//02//
[CDN + 'media/06_resonate/bts/_13.jpeg',
CDN + 'media/06_resonate/bts/_14.jpeg',
CDN + 'media/06_resonate/bts/_15.jpeg',
CDN + 'media/06_resonate/bts/_16.jpeg'],
       ]
  },
  {
    id: '7',
    number: '007',
    title: 'Keep',
    role: ["Producer"],
    director: 'Charlie Cracknell',
    type: 'Short Film',
    year: '2025',
    image: CDN + 'media/07_keep/bts/still.jpg',
    video: 'https://www.youtube.com/embed/w00FlHCRgxA',
    slug: 'keep',
    quote: "Big Fringe film festival, Screening 29/03/26",
    logline: "A boy retreats from the pressures of his troubled home life by building a secret fort in the woods with his friends—until fantasy collides with reality.",
    producersStatement: `My goal as a producer for Keep was to translate the script’s delicate exploration of childhood loss into a tangible, immersive reality. Working closely with the director, I played an active role in refining the narrative, casting actors capable of carrying the weight of early awareness, and managing the full assembly of our cast and crew. A pivotal challenge was finding a location that felt both well-loved and run-down—a search that was difficult but essential for creating a world the characters could naturally inhabit. This setting provided the vital contrast between the cold, emptying house and the warmth of the boys' sanctuary, grounding the film's themes of grief and memory in a physical, emotional space.\n\nTo elevate the film’s visual tension, I facilitated a unique collaboration by sourcing a crew of architects from Central Saint Martins to lead the ideation and construction of the fort. This architectural approach ensured the structure felt like a desperate, authentic attempt to preserve the past rather than a simple set piece. From managing the complex logistics of sourcing accommodation to overseeing the creative assembly of the fort’s "stolen" furniture, my focus was on building a seamless production environment that bridged high-level design with logistical precision. By protecting the film's intimate heart through creative problem-solving, we have created a vessel that truly reflects the bittersweet process of letting go.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Coming of age, Drama",
    runTime: "14:35",
    createdBy: "Charlie Cracknell",
    technicalDetails: {
      runTime: "14:35",
      format: "Alex 35",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer/Director', name: 'Charlie Cracknell' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: 'Cinematography', name: 'Albert Owsiejew' },
          { role: 'AD', name: 'Cesar Velasco' },
          { role: 'Edit', name: 'Jade Guest' },
          { role: 'Mixed by', name: 'Thomas Moss' }
        ]
      }
    ],
    cast: [
      { role: 'Ruben', name: 'Harrison Metcalf' },
      { role: 'Mike', name: 'Steven O’Neil' },
      { role: 'Jack', name: 'Djanomy Cherry-Brunoir' },
      { role: 'Kieran', name: 'Oliver Grange' }
    ],
    awardCount: 1,
    awardDetails: [
      { 
        icon: 'https://storage.googleapis.com/msgsndr/2bowhhEUtE27IFchaZGd/media/68f8f3915da419d3062d85a1.png', 
        count: 'x1', 
        label: 'Big Fringe Film Festival', 
        subLabel: 'Screening 29/03/2026' 
      }
    ],
    productionCompany: "LFS",
    location: "London",
    links: ["https://www.instagram.com/keepshortfilm/?hl=en"],
    btsImages: [],
    btsGalleries: [
      //01
      //01//
[CDN + 'media/07_keep/bts/_1.jpeg',
CDN + 'media/07_keep/bts/_2.jpeg',
CDN + 'media/07_keep/bts/_3.jpeg',
CDN + 'media/07_keep/bts/_4.jpeg',
CDN + 'media/07_keep/bts/_5.jpeg',
CDN + 'media/07_keep/bts/_6.jpeg',
CDN + 'media/07_keep/bts/_7.jpeg',
CDN + 'media/07_keep/bts/_8.jpeg',
CDN + 'media/07_keep/bts/_9.jpeg',
CDN + 'media/07_keep/bts/_10.jpeg',
CDN + 'media/07_keep/bts/_11.jpeg',
CDN + 'media/07_keep/bts/_12.jpeg'],
//02//
[CDN + 'media/07_keep/bts/_13.jpeg',
CDN + 'media/07_keep/bts/_14.jpeg',
CDN + 'media/07_keep/bts/_15.jpeg',
CDN + 'media/07_keep/bts/_16.jpeg',
CDN + 'media/07_keep/bts/_17.jpeg',
CDN + 'media/07_keep/bts/_18.jpeg',
CDN + 'media/07_keep/bts/_19.jpeg',
CDN + 'media/07_keep/bts/_20.jpeg',
CDN + 'media/07_keep/bts/_21.jpeg',
CDN + 'media/07_keep/bts/_22.jpeg',
CDN + 'media/07_keep/bts/_23.jpeg',
CDN + 'media/07_keep/bts/_24.jpeg'],
    ]
  },
  {
    id: '8',
    number: '008',
    title: 'Stargazing – Stereo Cupid',
    role: ["Producer", "DoP"],
    director: 'Joseph Lihou',
    type: 'Music Video',
    year: '2025',
    image: CDN + 'media/08_stargazing/bts/still.png',
    video: 'https://www.youtube.com/embed/VFVDrYNcOY4',
    slug: 'stargazing',
    quote: "A celestial journey through sound and light.",
    logline: "Stargazing by Stereo Cupid describes the inexplicable balance between jealousy, disdain and a need to be desired by peers. A commentary on the class divide in Britain, highlighted by the bands experiences since becoming residents in the capital, London.",
    producersStatement: `My role as Producer and Cinematographer was to transform a high-concept surrealist pitch into a polished, visual reality for under £200. The film functions as a fragmented, intoxicated projection within a sleeping girl’s mind—a chaotic memory of the night before that doubles as a subversive commentary on the English class divide. To achieve this on a shoestring budget, I leaned into a rigorous technical workflow: we captured high-resolution background plates of oversized "mundane" objects first, which I then used to map out complex lighting plans. By meticulously matching the light temperature and shadows of the miniature sets to our green-screen performances, we were able to key and composite the band into the world with a precision that belied our limited resources.\n\nVisually, I moved away from the typical DIY aesthetic, instead drawing heavy influence from the clean, edgy, and futuristic fashion photography of Nick Knight. This "high-fashion" approach to cinematography provided a sharp, polished contrast to the "run-down" thematic elements of the class struggle being portrayed. By prioritizing pre-visualization and technical discipline—from grading to complex green-screen execution—we were able to create a sophisticated, high-end look that bridged the gap between avant-garde music video and social critique, proving that ambitious world-building is driven by creative ingenuity rather than capital.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Music Video",
    runTime: "3:44",
    createdBy: "Joseph Lihou",
    technicalDetails: {
      runTime: "3:44",
      format: "Panasonic Lumix Mark II",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Director', name: 'Joseph Lihou' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: 'Cinematography', name: 'Emily Kirby' },
          { role: 'AD', name: 'Cesar Velasco' },
          { role: 'Gaffer', name: 'Rauri Chambers' }
        ]
      }
    ],
    cast: [
      { role: 'STEREO CUPID', name: 'Match Montana, Ralph McCarthy Schofield, Bruno, Luca Arshad, Zak Waller' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Unreleased",
    hideAwards: true,
    productionCompany: "Kirby Productions",
    location: "London",
    links: ["https://youtu.be/VFVDrYNcOY4"],
    btsImages: [],
    btsGalleries: [ //01//
[CDN + 'media/08_stargazing/bts/still2.jpeg',
CDN + 'media/08_stargazing/bts/_1.jpeg',
CDN + 'media/08_stargazing/bts/_2.jpeg',
CDN + 'media/08_stargazing/bts/_3.jpeg',
CDN + 'media/08_stargazing/bts/_4.jpeg',
CDN + 'media/08_stargazing/bts/_5.jpeg',
CDN + 'media/08_stargazing/bts/_6.jpeg',
CDN + 'media/08_stargazing/bts/_7.jpeg',
CDN + 'media/08_stargazing/bts/_8.jpeg',
CDN + 'media/08_stargazing/bts/_9.jpeg',
CDN + 'media/08_stargazing/bts/_10.jpeg',
CDN + 'media/08_stargazing/bts/_11.jpg'],
//02//
[CDN + 'media/08_stargazing/bts/_12.jpeg',
CDN + 'media/08_stargazing/bts/_13.jpeg',
CDN + 'media/08_stargazing/bts/_14.jpeg',
CDN + 'media/08_stargazing/bts/_16.jpeg',
CDN + 'media/08_stargazing/bts/_17.jpeg',
CDN + 'media/08_stargazing/bts/_19.jpeg',
CDN + 'media/08_stargazing/bts/_20.jpeg',
CDN + 'media/08_stargazing/bts/_21.jpeg',
CDN + 'media/08_stargazing/bts/_23.jpeg',
CDN + 'media/08_stargazing/bts/_24.jpeg',
CDN + 'media/08_stargazing/bts/still1.jpeg',],
  ]
  },
  {
    id: '9',
    number: '009',
    title: 'The Couch',
    role: ["Co-Producer"],
    director: 'Lara Kuijper',
    type: 'Short Film',
    year: '2025',
    image: CDN + 'media/09_thecouch/bts/_18.png',
    video: 'https://res.cloudinary.com/dbaj7kskc/video/upload/v1779160175/pokoxizaoomqy8sxxyoy.mp4',
    slug: 'the-couch',
    quote: "A strange journey through the suburbs of London.",
    logline: "A strange journey through the suburbs of London - starring three childhood friends on the edge of a breakup, and a second hand couch.",
    producersStatement: `The Couch is a tragicomedy centered on three childhood friends—Tom, Dash, and Reggie—who attempt to transport a second-hand Gumtree find to their new flat. Upon realizing the couch is too large for their car, they embark on an absurd, miles-long journey to carry it home through the suburbs of London. As the day fades into a "dodgy" night, the physical burden of the furniture serves as a catalyst for suppressed frustrations, exposing deep fractures in their friendship. The mission eventually collapses under the weight of their mutual resentment, leading them to abandon the couch and walk away from the very thing meant to furnish their shared future.\nProducing this script was a feat of logistical ingenuity, as we operated on a very small budget and filmed exclusively on the street. To make our limited funds stretch as far as possible, we adopted a highly flexible production style that allowed for total freedom in how we captured the city's natural energy. We prioritized thorough preparation for unpredictable weather and shifting light conditions to ensure the environment remained a tactile, evolving character in the story. By maintaining a lightweight and mobile presence, we empowered the director and cast to inhabit the public space authentically, capturing unscripted moments and the raw, weary reality of a friendship on the brink.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Coming of age, Drama",
    runTime: "15",
    createdBy: "Lara Kuijper",
    technicalDetails: {
      runTime: "15",
      format: "Alexa 35",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Writer director', name: 'Lara Kuijper' },
          { role: 'Co-producer', name: 'Emily Kirby' },
          { role: 'Produced by', name: 'Damo Alexander & Karina Stephan' },
          { role: '1st ad', name: 'Voy Bach' },
          { role: 'Cinematography', name: 'Rastine Mir' },
          { role: 'Camera operator', name: 'Karina Stephan' },
          { role: 'Gaffers', name: 'Moritz Lips & Yi Chao Chen' },
          { role: 'Production design', name: 'Carina Tamer & Irene Kim' },
          { role: 'Styling consultant', name: 'Ilona Halderman' },
          { role: 'Composer', name: 'Will Dan' },
          { role: 'Sound recordist', name: 'Jack Cameron' },
          { role: 'Editing & grading', name: 'Lara Kuijper' }
        ]
      }
    ],
    cast: [
      { role: 'Tom', name: 'Daniel Solbe' },
      { role: 'Dash', name: 'Ewan S. Henry' },
      { role: 'Reggie', name: 'Jordan Aloy' }
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Unreleased",
    hideAwards: true,
    productionCompany: "LFS",
    location: "London",
    links: ["https://larakpr.myportfolio.com/the-couch", "https://www.imdb.com/title/tt36816225/"],
    btsImages: [],
    btsGalleries: [
      //01//
[CDN + 'media/09_thecouch/bts/_1.jpeg',
CDN + 'media/09_thecouch/bts/_2.jpeg',
CDN + 'media/09_thecouch/bts/_3.jpeg',
CDN + 'media/09_thecouch/bts/_4.jpeg',
CDN + 'media/09_thecouch/bts/_5.jpeg',
CDN + 'media/09_thecouch/bts/_6.jpeg',
CDN + 'media/09_thecouch/bts/_7.jpeg',
CDN + 'media/09_thecouch/bts/_8.jpeg',
CDN + 'media/09_thecouch/bts/_9.jpeg',
CDN + 'media/09_thecouch/bts/_10.jpeg',
CDN + 'media/09_thecouch/bts/_11.jpeg',
CDN + 'media/09_thecouch/bts/_12.jpeg'],
//02//
[CDN + 'media/09_thecouch/bts/_13.jpeg',
CDN + 'media/09_thecouch/bts/_14.jpeg',
CDN + 'media/09_thecouch/bts/_15.jpeg',
CDN + 'media/09_thecouch/bts/_16.jpeg',
CDN + 'media/09_thecouch/bts/_17.jpeg',
CDN + 'media/09_thecouch/bts/_18.jpeg',
CDN + 'media/09_thecouch/bts/_19.jpeg',
CDN + 'media/09_thecouch/bts/_20.jpeg',
CDN + 'media/09_thecouch/bts/_21.jpeg',
CDN + 'media/09_thecouch/bts/_22.jpeg',
CDN + 'media/09_thecouch/bts/23.jpeg'], ]
  },
  {
    id: '10',
    number: '010',
    title: 'Ace In The Face',
    role: ["Producer"],
    director: 'Charlie Wernham',
    type: 'Short Film',
    year: '2026',
    image: CDN + 'media/10_Aces/bts/stillace.jpeg',
    video: 'https://res.cloudinary.com/dbaj7kskc/video/upload/v1779160171/bd56vg7momwiqryefcia.mov',
    slug: 'ace-in-the-face',
    quote: "A strange journey through the suburbs of London.",
    logline: "When his best friend drags him into a late-night underground poker game, Stevie's birthday becomes the worst — and most dangerous — night of his life.",
    producersStatement: `When the script for Ace in the Face arrived, the concept was impossible to ignore — a wickedly crafted dark comedy built on escalating tension, pitch-black humour, and a premise that walks the knife-edge between hysteria and horror. From the outset, the challenge was clear: deliver something that felt cinematic, visceral, and authentically dangerous, all within the constraints of a tight independent budget.
As sole producer, I oversaw every dimension of the production — from casting and crewing to location securing, accommodation logistics, creative development, and financing. Shooting a 15-page script over three days across two locations in Essex, including a fully dressed MMA gym that became the film's central battleground, demanded that every decision be precise and purposeful. With a crew of twenty and ten high-calibre actors, there was no room for inefficiency — and none was needed.
By absorbing the logistical pressure entirely, I was able to create the conditions for everyone else to do their best work. The actors committed fully to the material's volatile, darkly comedic tone, and the crew executed with a focus and fluidity that belies the scale of what was achieved. The result is a film that punches well above its weight — visually striking, narratively daring, and alive with the kind of raw, unpredictable energy that only comes when preparation meets performance.`,
    descriptionCol1: "",
    descriptionCol2: "",
    genre: "Dark Comedy",
    runTime: "15",
    createdBy: "John Barry Willson",
    technicalDetails: {
      runTime: "15",
      format: "Alexa 35",
      language: "English",
      aspectRatio: "16:9",
      sound: "Stereo"
    },
    credits: [
      {
        section: 'Crew',
        items: [
          { role: 'Director', name: 'Charlie Wernham' },
          { role: 'Writer', name: 'John Barry Willson' },
          { role: 'Producer', name: 'Emily Kirby' },
          { role: '1st ad', name: 'Enzo Kaletta' },
          { role: 'Cinematography', name: 'Max Slater' },
          { role: 'Gaffers', name: '(Zwee) Tran Anh Duy' },
          { role: 'Production design', name: 'Tamar Lang' },
          { role: 'Styling consultant', name: 'Anna Cantes Freeman' },
          { role: 'Composer', name: 'Stereo Cupid' },
          { role: 'Sound recordist', name: 'Pierre-Antoine Perichon' },
          { role: 'Editing & grading', name: 'TBD' }
        ]
      }
    ],
    cast: [
      { role: 'Stevie', name: 'Jonney Labey' },
      { role: 'Diamond Del', name: 'Ross Boatman' },
      { role: 'Mr Moseley', name: 'Robert Firth' },
      { role: 'Jin', name: 'Angela May' },
      { role: 'Stumblebum', name: 'Ryan Winsley' },
      { role: 'Jin', name: 'Jessica Gardiner' },
      { role: 'Levi', name: 'Ayden Callaghan' },
      { role: 'Shankie', name: 'Cameron Jack' },
      { role: 'Leith', name: 'John Barry Willson'},
      { role: 'Nuggie', name: 'Jack Bence' },
      { role: 'Colin', name: 'Majid Jerdy' },
    ],
    awardCount: 0,
    awardDetails: [],
    status: "Post Production",
    hideAwards: true,
    productionCompany: "Kirby Productions",
    location: "Essex",
    links: [],
    btsImages: [],
    btsGalleries: [
      //01//
[CDN + 'media/10_aces/bts/_01.jpeg',
CDN + 'media/10_aces/bts/_4.jpeg',
CDN + 'media/10_aces/bts/_04.jpeg',
CDN + 'media/10_aces/bts/_5.jpeg',
CDN + 'media/10_aces/bts/_6.jpeg',
CDN + 'media/10_aces/bts/_7.jpeg',
CDN + 'media/10_aces/bts/_8.jpeg',
CDN + 'media/10_aces/bts/_10.jpeg',
CDN + 'media/10_aces/bts/_11.jpeg',
CDN + 'media/10_aces/bts/_12.jpeg',
CDN + 'media/10_aces/bts/_13.jpeg',
CDN + 'media/10_aces/bts/_14.jpeg'],
//02//
[CDN + 'media/10_aces/bts/_15.jpeg',
CDN + 'media/10_aces/bts/_16.jpeg',
CDN + 'media/10_aces/bts/_17.jpeg',
CDN + 'media/10_aces/bts/_18.jpeg',
CDN + 'media/10_aces/bts/_20.jpeg',
CDN + 'media/10_aces/bts/_21.jpeg',
CDN + 'media/10_aces/bts/_23.jpeg',
CDN + 'media/10_aces/bts/_26.jpeg',
CDN + 'media/10_aces/bts/_29.jpeg'],
        ],
    
  },
];

export const ARCHIVED_PROJECTS = [
  { 
    id: '11', 
    title: 'IDLES x Gift Horse', 
    role: ['Camera Trainee'], 
    type: 'Music Video', 
    image: CDN + 'media/archivedwork/gifthorse/still1.png', 
    instagram: 'https://youtu.be/_HQrM5L9T1g',
    awards: [{ name: 'BEST CINEMATOGRAPHY', year: '2024' }]
  },
  { 
    id: '10', 
    title: 'A Film in Another Language', 
    role: ['2nd AC'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/filminanotherlang/still3.jpg', 
    instagram: 'https://www.instagram.com/afilminanotherlanguage/',
    awards: [
      { name: 'BAFTA Qualifying', year: '2024' },
      { name: 'Academy Award Qualifying', year: '2024' },
      { name: 'Indy Shorts Festival', year: '2024' }
    ]
  },
  { 
    id: '12', 
    title: 'Skate', 
    role: ['Sound Recordist'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/skate/still1.PNG', 
    instagram: 'https://www.instagram.com/skateshortfilm/',
    awards: [{ name: 'Slamdance Film Festival – Screened 22/02/2025', year: '2024' }]
  },
  { 
    id: '13', 
    title: 'Horse in the Blue Tuxedo', 
    role: ['Spark', 'Sub-Gaffer'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/horseinbluetux/still1.png', 
    instagram: 'https://youtu.be/9zzzavpQs4I',
    awards: [{ name: 'BSCE Best Cinematography Nomination', year: '' }]
  },
  { 
    id: '14', 
    title: 'Robot – Jimothy Lacoste', 
    role: ['B-Cam DoP'], 
    type: 'Music Video', 
    image: CDN + 'media/archivedwork/roboto/still1.PNG', 
    instagram: 'https://youtu.be/7YtOxpLs-GM',
    awards: []
  },
  { 
    id: '15', 
    title: 'The Screenwriter', 
    role: ['Graphic Designer'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/elguionista/still1.png', 
    instagram: 'https://www.instagram.com/elguionistafilm/',
    awards: [{ name: 'Clermont-Ferrand Short Film Wire', year: '' }]
  },
  { 
    id: '16', 
    title: 'Good Vibrations', 
    role: ['AD', 'B-Roll'], 
    type: 'Music Video', 
    image: CDN + 'media/archivedwork/goodvibrations.PNG', 
    instagram: 'https://youtu.be/6PARdULRRzQ',
    awards: []
  },
  { 
    id: '17', 
    title: 'Addio Ben Travati', 
    role: ['2nd AC'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/abt/still1.PNG', 
    instagram: 'https://www.imdb.com/title/tt37694278/',
    awards: []
  },
  { 
    id: '18', 
    title: 'Being Quiet in Another Language', 
    role: ['Art Assistant'], 
    type: 'Short Film', 
    image: CDN + 'media/archivedwork/quietinforiegnlang/still1.PNG', 
    instagram: 'https://www.instagram.com/beingquiet.film/',
    awards: []
  },
  { 
    id: '19', 
    title: 'Peake – Odile', 
    role: ['Spark'], 
    type: 'Music Video', 
    image: CDN + 'media/archivedwork/peake/still1.PNG', 
    instagram: 'https://youtu.be/ZtLqkTSQyOI',
    awards: []
  },
];

export const CLIENTS = [
  'Apple', 'Meta', 'Samsung', 'Nike', 'Google', 'Coca-Cola', 'Disney', 'Calvin Klein', 'McDonald’s', 'Puma', 'Adidas', 'KFC', 'Spotify', 'Chanel', 'American Express', 'YSL', 'Pinterest', 'Remy Martin', 'Dolce & Gabbana', 'Uber', 'Smartwarer', 'Lyft', 'Rihanna', 'Cardi B', 'Megan Thee Stallion', 'Selena Gomez', 'Drake'
];

/**
 * DOCUMENTATION: VIDEO PLAYBACK EXAMPLES
 * 
 * 1. Standard Autoplay Trailer (Muted, Loop, playsInline)
 * <video
 *   autoPlay
 *   muted
 *   loop
 *   playsInline
 *   className="w-full h-full object-contain"
 *   src={videoSource}
 * />
 * 
 * 2. Video with Audio Toggle Logic
 * const [isMuted, setIsMuted] = useState(true);
 * ...
 * <video
 *   autoPlay
 *   muted={isMuted} // Controlled by state
 *   loop
 *   playsInline
 *   src={videoSource}
 * />
 * <button onClick={() => setIsMuted(!isMuted)}>
 *   {isMuted ? 'Unmute' : 'Mute'}
 * </button>
 * 
 * 3. Fullscreen Player with Auto-Hide UI
 * (See src/pages/Player.tsx for full implementation of inactivity timeout)
 * 
 * 4. Local Assets Example (Store in /public folder)
 * // For a file at /public/videos/my-film.mp4
 * // const videoUrl = "/videos/my-film.mp4";
 * 
 * // For an image at /public/images/poster.jpg
 * // const imageUrl = "/images/poster.jpg";
 */
