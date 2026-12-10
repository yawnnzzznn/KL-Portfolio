/* Kimberly Liang portfolio: all the words, links and images shown on the site.
   Edit this file to change text; put new images in the assets folder and point to them here. */

const FISH_SRC = [
"assets/fish-goldfish.png",
"assets/fish-butterflyfish.png",
"assets/fish-powder-blue-tang.png",
"assets/fish-queen-angelfish.png",
"assets/fish-regal-angelfish.png",
"assets/fish-purple-tang.png",
"assets/fish-clownfish.png"
];

/* ===== Edit your details here ===== */
const PORTFOLIO = {
  name: "Kimberly Liang",
  role: "Social Media Marketing Manager",
  lede: "Hi! My name is Kimberly and I am currently leading Meet Fresh as the Social Media Marketing Manager. In my free time, I love studying photography, trying new foods, and embracing new challenges!",
  projects: [
    { title:"KODE KIMI", text:"A cyberpunk climbing game for phone and browser. I designed the concept, art direction and gameplay, and built it with an AI coding assistant over 50+ design iterations.", tags:["Game design","Art direction","Creative direction","UX & user flow","Pixel art","Playtesting","Visual storytelling","AI-assisted development"], year:"2026", hue:[290,190] },
    { title:"TikTok Beauty & Lifestyle", text:"Short-form beauty and lifestyle videos planned from trend research. 1.8M+ views in the past two months.", tags:["Content creation","TikTok"], year:"2022 – Now", hue:[330,290] },
    { title:"Brand Partnerships", text:"Influencer and affiliate campaigns with COSRX, OASAP, Mimi’s and JVL as a YesStyle partner. $10K+ in partnership revenue.", tags:["Influencer marketing","Affiliate"], year:"2022 – Now", hue:[350,20] },
    { title:"Meet Fresh", text:"Seasonal launches and promotions across Instagram, TikTok and Google/Yelp. 50+ videos and photo sets, 300K+ viewers reached.", tags:["Social strategy","Video"], year:"2026", hue:[35,15] }
  ],
  work: [
    { when:"Sep 2026 – Now", title:"Social Media Marketing Manager · Meet Fresh", points:[
      "Lead a team of 6 marketing staff, assigning projects, setting deadlines and reviewing content to keep the calendar on schedule and on brand.",
      "Build and run the social strategy across Instagram, TikTok and Google/Yelp, growing the local following and reaching 300K+ viewers.",
      "Direct 50+ short-form videos and photo shoots for seasonal launches and promotions, all aligned with brand guidelines.",
      "Track 5+ KPIs (reach, engagement, views, follower growth) in Instagram Insights and TikTok Analytics to shape each campaign."
    ]},
    { when:"Aug 2024 – Aug 2026", title:"Operations Manager · CJL Trading", points:[
      "Cross-checked invoices, checks and payment records, catching 10+ discrepancies a week before processing.",
      "Worked daily with 30+ customers, vendors and coworkers to verify payments and place purchase orders, keeping inventory stocked.",
      "Processed payroll for 50+ staff and ran monthly inventory inspections.",
      "Researched and recommended 5 digital inventory-tracking systems to cut recurring inventory errors."
    ]},
    { when:"Jul 2022 – Jun 2024", title:"Administrative Coordinator · Go Go Sales", points:[
      "Scheduled deliveries for 30+ restaurant clients and led the delivery team, adjusting routes as priorities shifted.",
      "Kept organized records for 500+ customers and 100+ vendor accounts so orders moved quickly.",
      "Recorded 1,000+ financial transactions in the POS system with accurate, reliable sales records."
    ]}
  ],
  about: [
    "I graduated from UC Riverside in June 2026 with a B.A. in Business Administration, concentrating in marketing, and spent a semester abroad at Fudan University in Shanghai.",
    "I enjoy learning about work that mixes creative and analytical thinking. I love to see where new ideas take me, as I’m always open to new opportunities, projects, or just a good conversation. Always happy to connect!"
  ],
  skills:["Social media strategy","Content creation","Influencer marketing","Brand partnerships","Market research","Data analysis","Game design","Art direction","Creative direction","Visual storytelling","Videography","UX & user flow","Playtesting & iteration","Team leadership"],
  tools:["CapCut","Canva","Photoshop","Instagram Insights","TikTok Analytics","HTML & JavaScript","AI-assisted development (Claude)"],
  languages:["English","Mandarin","Cantonese"],
  interests:["Photography","Beauty & skincare","Food & cafe culture","Gaming communities"],
  contact: [
    { label:"Email", value:"kimberlyliang8@gmail.com", copy:true },
    { label:"LinkedIn", value:"linkedin.com/in/kimberlyliang8", href:"https://www.linkedin.com/in/kimberlyliang8/" }
  ]
};
/* ================================== */
/* ===== Project detail windows: add examples here =====
   Each example can be { caption, src: "image or screenshot URL / data URI" } or { caption, url: "https://..." } for a link.
   An example with neither shows as an "Example coming soon" tile. */
const MF_SHOTS = ["assets/meet-fresh-insights-60-day.jpg","assets/meet-fresh-insights-30-day.jpg","assets/meet-fresh-insights-reach.jpg"];
const TT_SHOTS = ["assets/tiktok-local-attractions.jpg","assets/tiktok-destination-marketing.jpg"];
const BP_SHOTS = ["assets/brand-cosrx-giveaway.jpg","assets/brand-korean-skincare.jpg","assets/brand-romand-cushion.jpg"];
const TT_BEAUTY = "assets/tiktok-3ce-palette.jpg";
const PROJECT_DETAILS = [
  { // KODE KIMI
    summary: "KODE KIMI is a cyberpunk, browser-based arcade game where players guide a small pixel robot up an endless neon megacity. The robot bounces from hover pad to hover pad while the player steers, collects coins, rides boosts and dodges security drones. The goal is simple: climb as high as you can.",
    stats: [["50+","rounds of design and playtesting"],["Phone + web","touch controls, saved progress"],["Daily","quests with coin rewards"]],
    points: ["Led the concept, art direction, game design and testing, directing the visuals, gameplay and user flow with an AI coding assistant (Claude).",
      "Designed an original pixel-art robot with separate poses for landing, rising, floating and falling.",
      "Built the gameplay around solid, moving and breakable hover pads, launch rings, energy-core boosts and drones that cost one of 3 hearts.",
      "Added collectible coins, a shop for suits, visors, headgear and trails, plus power-ups and a soundtrack with separate music and sound controls."],
    exLabel: "See it in action",
    examples: [{ caption:"A run through the neon megacity", src:"assets/kode-kimi-gameplay.jpg" }, { caption:"Play KODE KIMI", url:"https://yawnnzzznn.github.io/kode-kimi/" }]
  },
  { // TikTok Beauty & Lifestyle
    summary: "I plan, film and edit short-form beauty and lifestyle videos for my own TikTok, using trend research and audience insights to decide what to make next.",
    stats: [["1.8M+","views in the past two months"],["Since 2022","making content"],["YesStyle","brand partner"]],
    points: ["Spot rising trends and sounds early, then adapt them to beauty and lifestyle topics.","Use audience insights to choose formats, hooks and posting times.","Handle every step myself: concept, filming, editing in CapCut and captions."],
    shape: "tall",
    examples: [{ caption:"Using visual storytelling and videography to highlight local attractions", src: TT_SHOTS[0] }, { caption:"3CE makeup palette review for audience", src: TT_BEAUTY }, { caption:"Creating marketing videos to drive visitor engagement", src: TT_SHOTS[1] }]
  },
  { // Brand Partnerships
    summary: "As a YesStyle partner creator, I run influencer and affiliate campaigns with beauty and fashion brands, from the brief to the final post.",
    stats: [["$10K+","partnership revenue"],["$1K+","affiliate sales"],["4","brand partners"]],
    points: ["Partnered with COSRX, OASAP, Mimi’s and JVL.","Turn each brand brief into content that fits my audience and still hits the brand’s goals.","Track affiliate links and results to report back on each campaign."],
    shape: "tall",
    examples: [{ caption:"YesStyle x COSRX skincare set giveaway", src: BP_SHOTS[0] }, { caption:"ROM&ND beauty cushion review", src: BP_SHOTS[2] }, { caption:"Korean skincare review", src: BP_SHOTS[1] }]
  },
  { // Meet Fresh Social
    summary: "I lead social media for Meet Fresh across Instagram, TikTok and Google/Yelp, growing the local following and promoting seasonal launches. Below are the store’s Instagram insights.",
    exLabel: "Analytics / Insights",
    stats: [["300K+","viewers reached"],["50+","videos and photo sets"],["6","person team I lead"]],
    points: ["Set the content calendar and review every post so it stays on schedule and on brand.","Direct short-form video and photo shoots for seasonal menus and promotions.","Track reach, engagement, views and follower growth to guide the next campaign."],
    shape: "tall",
    examples: [{ caption:"60-day summary: 14,082 views, up 1,376%", src: MF_SHOTS[0] }, { caption:"30-day performance: 5,494 viewers, up 317.5%", src: MF_SHOTS[1] }, { caption:"Reach beyond followers: 10,070 non-follower views", src: MF_SHOTS[2] }]
  }
];
PORTFOLIO.projects.forEach((p, i) => Object.assign(p, PROJECT_DETAILS[i] || {}));

const PHOTO_FACE = "assets/kimberly-about.jpg";
