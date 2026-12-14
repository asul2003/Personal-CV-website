(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});

  /**
   * Human-readable category labels keyed by filter slug.
   */
  Portfolio.CATEGORY_LABELS = {
    all: 'All Works',
    poster: 'Poster Design',
    social: 'Social Media Posting',
    photography: 'Photography'
  };

  /**
   * Single source of truth for portfolio cards, artwork, and modal case-study details.
   */
  Portfolio.PROJECTS = [
    {
      id: 'cavite-golden-hour',
      category: 'poster',
      categoryLabel: 'Poster Design',
      badge: 'Street Photo',
      frameClass: 'work-frame--torn-b',
      title: 'Golden Hour on the Cavite Seawall',
      year: '2026',
      summary:
        'Candid coastal documentary frame graded for warm 35mm film halation, long palm shadows, and atmospheric evening haze.',
      toolsSummary: '35mm • Photoshop',
      client: 'Personal Documentary Series',
      role: 'Photographer & Colorist',
      concept:
        'Captured along the Cavite coastline during late afternoon magic hour. I exposed for the warm coastal highlights to preserve rich silhouettes, then applied subtle halation and 35mm film grain to evoke nostalgic editorial warmth.',
      deliverables:
        '18-frame photo essay, custom Lightroom/Photoshop color profile, and print-ready 4:5 crops.',
      tools: ['35mm Film Look', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/MINJI.png',
        alt: 'Golden hour street photograph along a palm-lined Cavite coastal promenade',
        width: 736,
        height: 1029
      }
    },
    {
      id: 'cavite-golden-hour',
      category: 'poster',
      categoryLabel: 'Poster Design',
      badge: 'Street Photo',
      frameClass: 'work-frame--torn-b',
      title: 'Golden Hour on the Cavite Seawall',
      year: '2026',
      summary:
        'Candid coastal documentary frame graded for warm 35mm film halation, long palm shadows, and atmospheric evening haze.',
      toolsSummary: '35mm • Photoshop',
      client: 'Personal Documentary Series',
      role: 'Photographer & Colorist',
      concept:
        'Captured along the Cavite coastline during late afternoon magic hour. I exposed for the warm coastal highlights to preserve rich silhouettes, then applied subtle halation and 35mm film grain to evoke nostalgic editorial warmth.',
      deliverables:
        '18-frame photo essay, custom Lightroom/Photoshop color profile, and print-ready 4:5 crops.',
      tools: ['35mm Film Look', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/WISP (3).png',
        alt: 'Golden hour street photograph along a palm-lined Cavite coastal promenade',
        width: 736,
        height: 1029
      }
    },
    {
      id: 'cavite-golden-hour',
      category: 'poster',
      categoryLabel: 'Poster Design',
      badge: 'Street Photo',
      frameClass: 'work-frame--torn-b',
      title: 'Golden Hour on the Cavite Seawall',
      year: '2026',
      summary:
        'Candid coastal documentary frame graded for warm 35mm film halation, long palm shadows, and atmospheric evening haze.',
      toolsSummary: '35mm • Photoshop',
      client: 'Personal Documentary Series',
      role: 'Photographer & Colorist',
      concept:
        'Captured along the Cavite coastline during late afternoon magic hour. I exposed for the warm coastal highlights to preserve rich silhouettes, then applied subtle halation and 35mm film grain to evoke nostalgic editorial warmth.',
      deliverables:
        '18-frame photo essay, custom Lightroom/Photoshop color profile, and print-ready 4:5 crops.',
      tools: ['35mm Film Look', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/MKIV (1).png',
        alt: 'Golden hour street photograph along a palm-lined Cavite coastal promenade',
        width: 736,
        height: 1029
      }
    },
    {
      id: 'sari-sari-drop',
      category: 'social',
      categoryLabel: 'Social Media Posting',
      badge: '4:5 Carousel',
      frameClass: 'work-frame--social',
      title: 'Sari-Sari Wear — Drop 04 Carousel',
      year: '2026',
      summary:
        '5-slide Instagram & Facebook carousel kit crafted for fast thumb-stopping hooks, clear price callouts, and seamless horizontal swipe continuity.',
      toolsSummary: 'Photoshop • Canva',
      client: 'Sari-Sari Streetwear PH',
      role: 'Social Campaign Designer',
      concept:
        'Built around retention psychology for fashion drops: Slide 1 leads with bold heavy-cotton typography and transparent pricing, while slides 2–5 guide viewers through fabric close-ups, fit checks, and a quick-scan sizing table.',
      deliverables:
        '5-slide 4:5 Instagram/Facebook Carousel, matching Stories countdown stickers, and modular Canva handoff file.',
      tools: ['Photoshop', 'Canva'],
      media: {
        type: 'svg',
        viewBox: '0 0 400 500',
        ariaLabel: 'Sari-Sari Streetwear Instagram carousel design',
        markup: `
          <rect width="400" height="500" fill="#F7E968" />
          <rect x="20" y="20" width="360" height="460" rx="14" fill="#FFFFFF" stroke="#161616" stroke-width="3" />
          <circle cx="52" cy="52" r="14" fill="#1344C6" />
          <text x="76" y="57" fill="#161616" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">@sarisari.wear</text>
          <rect x="292" y="40" width="68" height="24" rx="12" fill="#161616" />
          <text x="326" y="56" text-anchor="middle" fill="#F7E968" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800">1 / 5</text>
          <rect x="36" y="84" width="328" height="260" rx="10" fill="#1344C6" />
          <text x="54" y="138" fill="#F7E968" font-family="Permanent Marker, cursive" font-size="24">DROP 04 IS LIVE</text>
          <text x="54" y="212" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="44" font-weight="800" letter-spacing="-1">HEAVY</text>
          <text x="54" y="258" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="44" font-weight="800" letter-spacing="-1">COTTON.</text>
          <rect x="54" y="282" width="132" height="36" rx="18" fill="#F7E968" />
          <text x="120" y="305" text-anchor="middle" fill="#161616" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">PHP 799 ONLY</text>
          <text x="38" y="384" fill="#161616" font-family="Syne, sans-serif" font-size="20" font-weight="800">SWIPE FOR FIT CHECK →</text>
          <text x="38" y="414" fill="#46433E" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">5-slide modular carousel system</text>
          <text x="38" y="446" fill="#1344C6" font-family="Caveat, cursive" font-size="22" font-weight="700">+ High-CTR hook slide &amp; size guide</text>
        `
      }
    },
    {
      id: 'cavite-food-crawl',
      category: 'social',
      categoryLabel: 'Social Media Posting',
      badge: '9:16 Reel Cover',
      frameClass: 'work-frame--social',
      title: '24-Hr Cavite Food Crawl — Reels Series',
      year: '2026',
      summary:
        'Short-form Reels & TikTok thumbnail pack plus motion edit template designed with safe-zone margins so titles never clash with platform UI icons.',
      toolsSummary: 'CapCut • Premiere Pro',
      client: 'Local Food & Travel Creator Collab',
      role: 'Video Editor & Thumbnail Designer',
      concept:
        'Short-form vertical storytelling engineered for the first 3 seconds. Every episode opens with beat-synced ambient sound design, kinetic marker callouts, and 9:16 cover graphics plotted inside TikTok and IG Reels safe zones.',
      deliverables:
        '6 short-form vertical edits (35–50s each), custom animated lower-thirds, and cohesive grid cover thumbnails.',
      tools: ['CapCut', 'Premiere Pro', 'Photoshop'],
      media: {
        type: 'svg',
        viewBox: '0 0 400 500',
        ariaLabel: '24-Hour Cavite Food Crawl Reel cover series',
        markup: `
          <rect width="400" height="500" fill="#161616" />
          <rect x="64" y="20" width="272" height="460" rx="26" fill="#1344C6" stroke="#FFFFFF" stroke-width="3" />
          <rect x="155" y="32" width="90" height="8" rx="4" fill="#0E359E" />
          <rect x="84" y="64" width="128" height="26" rx="13" fill="#F7E968" />
          <text x="148" y="81" text-anchor="middle" fill="#161616" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800">EPISODE 03 // REEL</text>
          <text x="84" y="160" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="38" font-weight="800">24 HRS</text>
          <text x="84" y="204" fill="#F7E968" font-family="Permanent Marker, cursive" font-size="34">CAVITE</text>
          <text x="84" y="246" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="34" font-weight="800">EATS</text>
          <circle cx="200" cy="322" r="38" fill="#F7E968" />
          <polygon points="190,305 220,322 190,339" fill="#161616" />
          <rect x="84" y="388" width="232" height="62" rx="12" fill="#0E359E" />
          <text x="100" y="414" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">BEAT-SYNCED CUTS • CAPCUT</text>
          <text x="100" y="436" fill="#F7E968" font-family="Caveat, cursive" font-size="20" font-weight="700">60fps B-roll + custom SFX</text>
        `
      }
    },
    {
      id: 'techweek-summit',
      category: 'social',
      categoryLabel: 'Social Media Posting',
      badge: 'Promo Grid',
      frameClass: 'work-frame--social',
      title: 'TechWeek Summit — Speaker Grid Kit',
      year: '2025',
      summary:
        'Reusable 12-template social media system built in Figma & Canva so student organizers could roll out speaker spotlights in minutes without losing cohesion.',
      toolsSummary: 'Figma • Canva',
      client: 'Cavite Campus Tech Organization',
      role: 'Brand & Social Systems Designer',
      concept:
        'Student orgs often struggle with last-minute speaker changes. Using my IT systems background, I built a componentized Figma & Canva template library with locked color tokens, badge variants, and rapid photo-masking.',
      deliverables:
        '12 reusable social templates (Keynote, Schedule, Countdown, Live Now) and a 1-page brand usage cheat sheet.',
      tools: ['Figma', 'Canva', 'Illustrator'],
      media: {
        type: 'svg',
        viewBox: '0 0 400 500',
        ariaLabel: 'TechWeek Campus Summit speaker spotlight social grid',
        markup: `
          <rect width="400" height="500" fill="#DFD9CE" />
          <rect x="24" y="24" width="352" height="452" rx="12" fill="#FFFFFF" stroke="#161616" stroke-width="2.5" />
          <rect x="44" y="44" width="312" height="172" rx="10" fill="#1344C6" />
          <text x="64" y="90" fill="#F7E968" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" letter-spacing="2">KEYNOTE ANNOUNCEMENT</text>
          <text x="64" y="138" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="36" font-weight="800">TECHWEEK</text>
          <text x="64" y="178" fill="#E6EEFF" font-family="Syne, sans-serif" font-size="28" font-weight="800">CAVITE ’25</text>
          <rect x="44" y="236" width="148" height="106" rx="10" fill="#F7E968" stroke="#161616" stroke-width="2" />
          <text x="58" y="272" fill="#161616" font-family="Permanent Marker, cursive" font-size="19">UI/UX</text>
          <text x="58" y="300" fill="#161616" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Design Systems</text>
          <text x="58" y="322" fill="#46433E" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">10:00 AM • HALL A</text>
          <rect x="208" y="236" width="148" height="106" rx="10" fill="#DFD9CE" stroke="#161616" stroke-width="2" />
          <text x="222" y="272" fill="#1344C6" font-family="Permanent Marker, cursive" font-size="19">AI + ART</text>
          <text x="222" y="300" fill="#161616" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Creative Stack</text>
          <text x="222" y="322" fill="#46433E" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">1:30 PM • LAB 2</text>
          <rect x="44" y="362" width="312" height="90" rx="10" fill="#161616" />
          <text x="64" y="400" fill="#FFFFFF" font-family="Syne, sans-serif" font-size="18" font-weight="800">MODULAR 12-POST SYSTEM</text>
          <text x="64" y="428" fill="#F7E968" font-family="Caveat, cursive" font-size="22" font-weight="700">Built for fast team turnarounds</text>
        `
      }
    },
    {
      id: 'cavite-golden-hour',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Street Photo',
      frameClass: 'work-frame--torn-b',
      title: 'Golden Hour on the Cavite Seawall',
      year: '2026',
      summary:
        'Candid coastal documentary frame graded for warm 35mm film halation, long palm shadows, and atmospheric evening haze.',
      toolsSummary: '35mm • Photoshop',
      client: 'Personal Documentary Series',
      role: 'Photographer & Colorist',
      concept:
        'Captured along the Cavite coastline during late afternoon magic hour. I exposed for the warm coastal highlights to preserve rich silhouettes, then applied subtle halation and 35mm film grain to evoke nostalgic editorial warmth.',
      deliverables:
        '18-frame photo essay, custom Lightroom/Photoshop color profile, and print-ready 4:5 crops.',
      tools: ['35mm Film Look', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_0ea33eac-21dd-4b7d-a16f-99a7682c2833.jpg',
        alt: 'Golden hour street photograph along a palm-lined Cavite coastal promenade',
        width: 500,
        height: 500
      }
    },
    {
      id: 'creative-desk-study',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Still Life',
      frameClass: 'work-frame--torn-a',
      title: 'Tactile Desk Study No. 02',
      year: '2026',
      summary:
        'Natural window-lit still life spotlighting handmade paper fibers, color swatches, and analog gear with crisp diagonal shadows.',
      toolsSummary: '50mm • Color Grade',
      client: 'Studio Still-Life Exploration',
      role: 'Art Direction & Still-Life Photography',
      concept:
        'An exercise in natural directional window light and material contrast—pairing matte ceramic, handmade cotton paper, and fanned earth-tone swatches on travertine stone to mirror the tactile identity of my design work.',
      deliverables:
        'Editorial hero imagery for web case studies and social moodboard carousels.',
      tools: ['50mm Prime', 'Color Grading', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_23dbdfeb-9718-4ebe-ba02-7da9bcf49b35.jpg',
        alt: 'Editorial still-life studio photograph of a coffee cup, color swatches, film camera, and cotton paper on stone',
        width: 750,
        height: 750
      }
    },
    {
      id: 'cobalt-sodium-night',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Night Series',
      frameClass: 'work-frame--torn-b',
      title: 'Cobalt & Sodium Vapor',
      year: '2025',
      summary:
        'Low-light Philippine street study pairing cool cobalt ambient shadows against warm tungsten streetlamps and passing jeepney light trails.',
      toolsSummary: 'Long Exposure • Grade',
      client: 'Night Street Study — Luzon',
      role: 'Street Photographer',
      concept:
        'Rain-slicked streets after dusk turn Philippine commuter corridors into natural dual-tone palettes. Slow shutter pacing lets jeepney headlights streak across deep cobalt shadows without losing street texture.',
      deliverables:
        'Curated 10-photo night series graded for balanced shadow depth and warm tungsten highlights.',
      tools: ['Long Exposure', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_a6c63a03-ab25-47cf-a34f-3064abd1689d.jpg',
        alt: 'Moody night street photography in the Philippines with cobalt blue shadows and warm jeepney light trails',
        width: 750,
        height: 750
      }
    },
    {
      id: 'cobalt-sodium-night',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Night Series',
      frameClass: 'work-frame--torn-b',
      title: 'Cobalt & Sodium Vapor',
      year: '2025',
      summary:
        'Low-light Philippine street study pairing cool cobalt ambient shadows against warm tungsten streetlamps and passing jeepney light trails.',
      toolsSummary: 'Long Exposure • Grade',
      client: 'Night Street Study — Luzon',
      role: 'Street Photographer',
      concept:
        'Rain-slicked streets after dusk turn Philippine commuter corridors into natural dual-tone palettes. Slow shutter pacing lets jeepney headlights streak across deep cobalt shadows without losing street texture.',
      deliverables:
        'Curated 10-photo night series graded for balanced shadow depth and warm tungsten highlights.',
      tools: ['Long Exposure', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_a9a8346d-4655-4b87-974f-da46207e07f3.jpg',
        alt: 'Moody night street photography in the Philippines with cobalt blue shadows and warm jeepney light trails',
        width: 750,
        height: 750
      }
    },
    {
      id: 'cobalt-sodium-night',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Night Series',
      frameClass: 'work-frame--torn-b',
      title: 'Cobalt & Sodium Vapor',
      year: '2025',
      summary:
        'Low-light Philippine street study pairing cool cobalt ambient shadows against warm tungsten streetlamps and passing jeepney light trails.',
      toolsSummary: 'Long Exposure • Grade',
      client: 'Night Street Study — Luzon',
      role: 'Street Photographer',
      concept:
        'Rain-slicked streets after dusk turn Philippine commuter corridors into natural dual-tone palettes. Slow shutter pacing lets jeepney headlights streak across deep cobalt shadows without losing street texture.',
      deliverables:
        'Curated 10-photo night series graded for balanced shadow depth and warm tungsten highlights.',
      tools: ['Long Exposure', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_f008be13-a474-4516-aba6-7224e5a33e4f.jpg',
        alt: 'Moody night street photography in the Philippines with cobalt blue shadows and warm jeepney light trails',
        width: 750,
        height: 750
      }
    },
    {
      id: 'cobalt-sodium-night',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Night Series',
      frameClass: 'work-frame--torn-b',
      title: 'Cobalt & Sodium Vapor',
      year: '2025',
      summary:
        'Low-light Philippine street study pairing cool cobalt ambient shadows against warm tungsten streetlamps and passing jeepney light trails.',
      toolsSummary: 'Long Exposure • Grade',
      client: 'Night Street Study — Luzon',
      role: 'Street Photographer',
      concept:
        'Rain-slicked streets after dusk turn Philippine commuter corridors into natural dual-tone palettes. Slow shutter pacing lets jeepney headlights streak across deep cobalt shadows without losing street texture.',
      deliverables:
        'Curated 10-photo night series graded for balanced shadow depth and warm tungsten highlights.',
      tools: ['Long Exposure', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_f76248a3-1016-4a52-8e42-49af38702862.jpg',
        alt: 'Moody night street photography in the Philippines with cobalt blue shadows and warm jeepney light trails',
        width: 750,
        height: 750
      }
    },
    {
      id: 'cobalt-sodium-night',
      category: 'photography',
      categoryLabel: 'Photography',
      badge: 'Night Series',
      frameClass: 'work-frame--torn-b',
      title: 'Cobalt & Sodium Vapor',
      year: '2025',
      summary:
        'Low-light Philippine street study pairing cool cobalt ambient shadows against warm tungsten streetlamps and passing jeepney light trails.',
      toolsSummary: 'Long Exposure • Grade',
      client: 'Night Street Study — Luzon',
      role: 'Street Photographer',
      concept:
        'Rain-slicked streets after dusk turn Philippine commuter corridors into natural dual-tone palettes. Slow shutter pacing lets jeepney headlights streak across deep cobalt shadows without losing street texture.',
      deliverables:
        'Curated 10-photo night series graded for balanced shadow depth and warm tungsten highlights.',
      tools: ['Long Exposure', 'Photoshop'],
      media: {
        type: 'image',
        src: 'assets/rn_image_picker_lib_temp_fbabcac3-e543-4351-9ef3-4b6576a26864.jpg',
        alt: 'Moody night street photography in the Philippines with cobalt blue shadows and warm jeepney light trails',
        width: 750,
        height: 750
      }
    }
  ];
})();
