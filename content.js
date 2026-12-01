/*
  PHANTOM STACK — MAIN EDITING FILE
  ----------------------------------------------------------
  1. Change developer details / tagline / services in SITE.
  2. Add an app inside `games: [ ... ]` using the example below.
  3. Delete an app by removing its entire {...} entry.
  4. Change image to your uploaded image path or online image URL.
  5. Set featured: true on one game for the highlighted position.
  6. Add social accounts inside `socials: []` when you have them.
  7. Replace assets/logo.svg with your own logo (same filename).

  Example game (remove the // comments and put inside games array):
  {
    title: "Your Game Name",
    category: "Action",  // Action, Simulation, Racing, Casual, Other
    description: "A brief and accurate description of your game.",
    image: "assets/games/my-game.jpg",
    store: "Google Play", // Or "App Store"
    url: "https://play.google.com/store/apps/details?id=YOUR_GAME_ID",
    tags: ["Mobile", "3D"],
    screenshots: ["assets/games/my-game.jpg"],
    featured: true
  }

  IMPORTANT: There are no published game claims until you add your real games.
*/
const SITE = {
  name: "PHANTOM STACK (PRIVATE) LIMITED",
  shortName: "PHANTOM STACK",
  logo: "assets/logo.svg",
  email: "phantomplayconsule@gmail.com",
  tagline: "Where imagination becomes interactive.",
  heroHeading: "Worlds worth <span>playing.</span>",
  heroDescription: "Building bold mobile game experiences through creativity, gameplay and immersive design.",
  aboutHeading: "Creative thinking. <span>Playable outcomes.</span>",
  aboutDescription: "PHANTOM STACK (PRIVATE) LIMITED is a game development studio focused on bringing engaging interactive ideas to life. We explore gameplay, visual worlds and memorable mobile experiences across different genres.",
  gamesHeading: "Explore our <span>games.</span>",
  gamesDescription: "Our game collection will appear here. Stay connected as we grow our portfolio.",
  contactHeading: "Let's build something <span>great.</span>",
  contactDescription: "Have a partnership, publishing or business inquiry? We'd love to hear from you.",
  socials: [
    // { name: "Facebook", url: "https://facebook.com/your-page" },
    // { name: "YouTube", url: "https://youtube.com/@your-channel" }
  ],
  services: [
    { number: "01", title: "Mobile Game Development", description: "Interactive mobile experiences with a strong focus on fun and accessibility.", icon: "gamepad" },
    { number: "02", title: "3D Worlds & Simulation", description: "Creative environments and simulation concepts designed around player immersion.", icon: "cube" },
    { number: "03", title: "Action & Arcade", description: "Fast-paced gameplay ideas built for engaging sessions and exciting challenges.", icon: "zap" },
    { number: "04", title: "Updates & Iteration", description: "Refinement, performance improvements and ongoing player-focused development.", icon: "refresh" }
  ],
  games: [
    // Add your real games here. There are intentionally no fake game listings.
  ]
};
