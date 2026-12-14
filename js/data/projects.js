(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});

  /**
   * Human-readable category labels keyed by filter slug.
   */
  Portfolio.CATEGORY_LABELS = {
    all: 'All Works',
    poster: 'Poster Design',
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
