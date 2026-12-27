/* Every price on the site lives here, in US dollars. Change a number here and the home page
   and pricing.html both update. All amounts are starting prices, shown as "From $X". */
window.CINECRAFT_PRICING = {
  plans: [
    {
      id: "starter",
      name: "Starter",
      price: 249,
      for: "For creators who need consistent short-form content.",
      features: [
        "8 short-form videos per month",
        "Each video up to 60 seconds",
        "Clean cuts and pacing",
        "Basic color correction",
        "Captions and subtitles",
        "Background music",
        "2 revision rounds per video",
        "Standard delivery queue",
      ],
    },
    {
      id: "growth",
      name: "Growth",
      price: 499,
      recommended: true,
      for: "For growing creators and businesses that publish regularly.",
      features: [
        "12 short-form videos per month, up to 60 seconds each",
        "2 long-form videos per month, up to 10 minutes each",
        "Advanced pacing and transitions",
        "Captions and subtitles",
        "Sound cleanup and music",
        "Basic motion graphics",
        "2 revision rounds per video",
        "Priority delivery",
      ],
    },
    {
      id: "professional",
      name: "Professional",
      price: 849,
      for: "For brands and creators with a larger content schedule.",
      features: [
        "20 short-form videos per month, up to 60 seconds each",
        "4 long-form videos per month, up to 15 minutes each",
        "Advanced editing and storytelling",
        "Premium motion graphics",
        "Advanced color grading",
        "Sound design and audio cleanup",
        "Captions and subtitles",
        "3 revision rounds per video",
        "Highest delivery priority",
      ],
    },
  ],

  planNotes: [
    "Plans are monthly service packages, not unlimited editing.",
    "You supply the original footage, brand assets and any instructions.",
    "Extra-long videos, complex animation, extensive footage, paid stock assets and rush work may need an additional quote.",
  ],

  // Popular one-off services. Prices are looked up in the rate card below, so each one is set in one place.
  // "label" changes only the name shown.
  popular: [
    { item: "Instagram Reels" },
    { item: "TikTok Videos" },
    { item: "Facebook Reels" },
    { item: "YouTube Shorts" },
    { item: "UGC Video Editing" },
    { item: "Social Media Promo" },
    { item: "Basic YouTube Video (5–10 min)" },
    { item: "Standard YouTube Video (10–20 min)" },
    { item: "Gaming Videos" },
    { item: "Podcast Shorts (per clip)" },
    { item: "Video Podcast (30 min)" },
    { item: "Facebook / Instagram Ads", label: "Facebook / Instagram Ad" },
    { item: "Product Advertisement" },
    { item: "Property Tour Video" },
    { item: "Online Course Video" },
  ],
  // The short selection on the home page, shown as tiles. "frame" draws the video's shape on the tile
  // (tall, wide or portrait). "type" is the kind of video the tile picks in the quote form: it must match
  // one of the form's options in index.html word for word.
  homePopular: [
    { item: "Instagram Reels", frame: "tall", type: "Short clips for Reels, Shorts or TikTok" },
    { item: "YouTube Shorts", frame: "tall", type: "Short clips for Reels, Shorts or TikTok" },
    { item: "UGC Video Editing", frame: "tall", type: "Brand or ad video" },
    { item: "Basic YouTube Video (5–10 min)", frame: "wide", type: "YouTube video" },
    { item: "Facebook / Instagram Ads", label: "Facebook / Instagram Ad", frame: "portrait", type: "Brand or ad video" },
    { item: "Video Podcast (30 min)", frame: "wide", type: "Podcast or interview" },
  ],

  categories: [
    { id: "social", tab: "Social media", name: "Social media video editing", items: [
      ["Instagram Reels", 20], ["Facebook Reels", 20], ["TikTok Videos", 20], ["YouTube Shorts", 25],
      ["Social Media Promo", 40], ["UGC Video Editing", 35], ["Influencer Content", 40], ["Social Media Compilation", 50],
    ] },
    { id: "youtube", tab: "YouTube", name: "YouTube video editing", items: [
      ["Basic YouTube Video (5–10 min)", 50], ["Standard YouTube Video (10–20 min)", 85], ["Professional YouTube Video (20–30 min)", 125],
      ["Gaming Videos", 50], ["Vlogs", 60], ["Travel Videos", 85], ["Documentary-style Videos", 170],
      ["YouTube Intro / Outro", 25], ["YouTube Thumbnail", 12],
    ] },
    { id: "business", tab: "Business", name: "Business and corporate videos", items: [
      ["Corporate Video", 125], ["Company Profile Video", 175], ["Business Presentation", 85], ["Brand Promotional Video", 130],
      ["Interview Editing", 70], ["Testimonial Video", 50], ["Recruitment Video", 85], ["Internal Training Video", 85],
    ] },
    { id: "ads", tab: "Ads", name: "Commercial and advertising videos", items: [
      ["Facebook / Instagram Ads", 60], ["YouTube Video Ads", 85], ["Product Advertisement", 100], ["Brand Commercial", 175],
      ["Cinematic Advertisement", 220], ["E-commerce Product Video", 65], ["Dropshipping Ad", 50], ["Promotional Campaign Video", 125],
    ] },
    { id: "podcast", tab: "Podcasts", name: "Podcast video editing", items: [
      ["Audio Podcast Editing", 30], ["Video Podcast (30 min)", 85], ["Video Podcast (60 min)", 125], ["Multi-camera Podcast", 150],
      ["Podcast Shorts (per clip)", 20], ["Podcast Highlight Reel", 40], ["Full Podcast Episode + 5 Shorts", 175],
    ] },
    { id: "events", tab: "Weddings and events", name: "Wedding and event videos", items: [
      ["Wedding Highlight Film", 175], ["Full Wedding Film", 300], ["Wedding Teaser", 85], ["Birthday Video", 65],
      ["Anniversary Video", 85], ["Event Highlight Video", 125], ["Conference / Seminar Video", 125], ["Concert Highlight Video", 175],
      ["Graduation Video", 85],
    ] },
    { id: "property", tab: "Real estate", name: "Real estate and property videos", items: [
      ["Property Tour Video", 65], ["Real Estate Promotional Video", 100], ["Luxury Property Film", 175], ["Drone Footage Editing", 50],
      ["Airbnb / Hotel Video", 85], ["Interior Design Showcase", 100], ["Architecture Cinematic Video", 150],
    ] },
    { id: "music", tab: "Music", name: "Music and entertainment videos", items: [
      ["Music Video Editing", 200], ["Lyric Video", 80], ["Music Visualizer", 50], ["Cinematic Music Video", 300],
      ["Dance Video Editing", 65], ["Performance Video", 85], ["Short Film Editing", 250], ["Movie Trailer", 125],
    ] },
    { id: "education", tab: "Education", name: "Educational and e-learning videos", items: [
      ["Online Course Video", 50], ["Tutorial Video", 40], ["Educational YouTube Video", 65], ["Lecture Editing", 40],
      ["Screen Recording Editing", 30], ["Corporate Training Course", 100], ["Webinar Editing", 85], ["Educational Animation", 125],
    ] },
    { id: "motion", tab: "Motion graphics", name: "Motion graphics and animation", items: [
      ["Animated Logo", 50], ["2D Animation", 125], ["3D Animation", 250], ["Explainer Video", 175], ["Whiteboard Animation", 125],
      ["Kinetic Typography", 65], ["Infographic Animation", 85], ["Motion Graphics Video", 100], ["Logo Intro Animation", 40],
    ] },
    { id: "other", tab: "Other", name: "Other specialized editing", items: [
      ["Automotive Video", 100], ["Fitness / Gym Video", 50], ["Food & Restaurant Video", 60], ["Fashion / Beauty Video", 65],
      ["Sports Highlights", 85], ["Gaming Montage", 50], ["Travel Cinematic Reel", 65], ["Charity / NGO Video", 100],
      ["News / Broadcast Editing", 85], ["Green Screen Editing", 50],
    ] },
  ],

  // Add-ons. "display" replaces the price text where the add-on is not a dollar amount.
  // Not shown on the site since Rayhan's review on 2026-12-25 (the add-ons section was taken out of pricing.html).
  // Kept here so the section can come back: add a <ul class="rates" data-addons> to a page.
  addons: [
    { name: "Subtitles / Captions", price: 8 },
    { name: "Advanced Color Grading", price: 25 },
    { name: "Sound Design", price: 20 },
    { name: "Background Music Selection", price: 8 },
    { name: "Thumbnail Design", price: 12 },
    { name: "Stock Footage Research", price: 15 },
    { name: "Rush Delivery (subject to availability)", display: "+25%" },
    { name: "Additional Revision Round", price: 12 },
    { name: "Vertical / Horizontal Resize", price: 12 },
    { name: "Custom Motion Graphics", price: 40 },
  ],
  addonsNote: "Stock footage licences, premium music, voiceovers and other third-party assets may be billed separately.",
};
