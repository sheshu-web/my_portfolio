/**
 * ============================================================================
 * BIRAM SHESHU — ADVERTISING PORTFOLIO DATA
 * ============================================================================
 * Easily add, remove, or replace your projects below.
 *
 * HOW TO ADD YOUR OWN MEDIA:
 * - For Graphic Design images: set `thumbnailUrl` (and optional `mediaUrl`)
 *   to your image path (e.g. "/assets/my-poster.jpg" or an HTTPS URL).
 * - For Video projects: set `thumbnailUrl` to your video thumbnail image, and
 *   set `mediaUrl` to your MP4 / WebM video file path or URL.
 * - When `thumbnailUrl` or `mediaUrl` is left empty (""), a clean minimalist
 *   studio preview placeholder is displayed automatically.
 */

export type ProjectCategoryId =
  | 'graphic-design'
  | 'video-advertisements'
  | 'animation-motion'
  | 'story-explainers';

export type ProjectAspectRatio =
  | 'wide'
  | 'landscape'
  | 'square'
  | 'portrait'
  | 'vertical';

export interface PortfolioProject {
  id: string;
  title: string;
  categoryId: ProjectCategoryId;
  categoryLabel: string;
  mediaType: 'image' | 'video';
  aspectRatio: ProjectAspectRatio;
  /** Replace with your image or video poster thumbnail URL */
  thumbnailUrl: string;
  /** Replace with your full-resolution image or MP4/WebM video URL */
  mediaUrl: string;
  /** Optional video duration label (e.g. "0:15", "0:30") */
  duration?: string;
  /** Optional short description shown in the preview modal */
  description?: string;
  /** Subtle dark studio lighting tones used while placeholder is active */
  studioTone: 'silver' | 'slate' | 'plum' | 'amber' | 'cobalt' | 'obsidian';
}

export interface ProjectCategoryGroup {
  id: ProjectCategoryId;
  number: string;
  navLabel: string;
  title: string;
  description: string;
  layoutType: 'gallery' | 'commercial' | 'motion' | 'vertical';
  projects: PortfolioProject[];
}

export const PROJECT_CATEGORIES: ProjectCategoryGroup[] = [
  {
    id: 'graphic-design',
    number: '01',
    navLabel: 'Graphic Design',
    title: 'Graphic Design',
    description:
      'Posters, banners, thumbnails, promotional graphics, and social media designs.',
    layoutType: 'gallery',
    projects: [
      {
        id: 'gd-advertising-banners',
        title: 'Advertising Banners',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'wide',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'High-impact digital and campaign banner layouts crafted for clarity, visual hierarchy, and immediate brand recall.',
        studioTone: 'silver',
      },
      {
        id: 'gd-promotional-posters',
        title: 'Promotional Posters',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'portrait',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Bold promotional poster compositions combining editorial typography with crisp product focal points.',
        studioTone: 'plum',
      },
      {
        id: 'gd-social-media-posters',
        title: 'Social Media Posters',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'square',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Scroll-stopping square and feed-ready social campaign graphics tailored for high engagement.',
        studioTone: 'slate',
      },
      {
        id: 'gd-product-posters',
        title: 'Product Posters',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'portrait',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Studio-styled product visuals designed to spotlight texture, form, and key selling points.',
        studioTone: 'amber',
      },
      {
        id: 'gd-youtube-thumbnails',
        title: 'YouTube Thumbnails',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Click-worthy widescreen thumbnails engineered with strong contrast, expressive framing, and clean legibility.',
        studioTone: 'cobalt',
      },
      {
        id: 'gd-social-media-thumbnails',
        title: 'Social Media Thumbnails',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'square',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Cohesive cover frames and reel thumbnails built to elevate profile grids and campaign consistency.',
        studioTone: 'obsidian',
      },
      {
        id: 'gd-brand-promotional-graphics',
        title: 'Brand Promotional Graphics',
        categoryId: 'graphic-design',
        categoryLabel: 'Graphic Design',
        mediaType: 'image',
        aspectRatio: 'wide',
        thumbnailUrl: '',
        mediaUrl: '',
        description:
          'Unified promotional assets that translate brand guidelines into memorable visual campaigns.',
        studioTone: 'silver',
      },
    ],
  },
  {
    id: 'video-advertisements',
    number: '02',
    navLabel: 'Video Advertisements',
    title: 'Video Advertisements',
    description:
      'Creative product advertisements, UGC-style ads, promotional videos, and brand commercials.',
    layoutType: 'commercial',
    projects: [
      {
        id: 'va-ai-product-ads',
        title: 'AI-Generated Product Advertisements',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:30',
        description:
          'Next-generation product commercials combining creative direction with modern AI visual generation workflows.',
        studioTone: 'plum',
      },
      {
        id: 'va-cinematic-product-commercials',
        title: 'Cinematic Product Commercials',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:45',
        description:
          'Widescreen commercial spots featuring dramatic lighting, moody pacing, and theatrical visual polish.',
        studioTone: 'silver',
      },
      {
        id: 'va-ugc-style-ads',
        title: 'UGC-Style Advertisements',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:25',
        description:
          'Authentic, relatable creator-style ad formats engineered for social feeds and direct audience connection.',
        studioTone: 'amber',
      },
      {
        id: 'va-promotional-video-ads',
        title: 'Promotional Video Ads',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:20',
        description:
          'Focused launch and seasonal campaign spots built to communicate key offers cleanly and memorably.',
        studioTone: 'cobalt',
      },
      {
        id: 'va-brand-ad-videos',
        title: 'Brand Advertisement Videos',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:40',
        description:
          'Identity-driven brand films that unite visual atmosphere, message clarity, and emotional storytelling.',
        studioTone: 'slate',
      },
      {
        id: 'va-product-showcase-videos',
        title: 'Product Showcase Videos',
        categoryId: 'video-advertisements',
        categoryLabel: 'Video Advertisements',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:30',
        description:
          'Detail-focused product spotlights highlighting design angles, materials, and real-world use cases.',
        studioTone: 'obsidian',
      },
    ],
  },
  {
    id: 'animation-motion',
    number: '03',
    navLabel: 'Animation & Motion Design',
    title: 'Animation & Motion Design',
    description:
      '2D animations, 3D product animations, AI-powered motion graphics, and animated advertisements.',
    layoutType: 'motion',
    projects: [
      {
        id: 'am-3d-animation',
        title: '3D Product Animation',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:24',
        description:
          'Dimensional 3D animated sequences featuring smooth camera choreography, lighting depth, and tactile surfaces.',
        studioTone: 'cobalt',
      },
      {
        id: 'am-2d-animation',
        title: '2D Animation',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:20',
        description:
          'Expressive 2D visual storytelling with crisp timing, fluid transitions, and stylized illustration.',
        studioTone: 'plum',
      },
      {
        id: 'am-motion-graphics',
        title: 'AI-Powered Motion Graphics',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:18',
        description:
          'Kinetic typography, modular layouts, and AI-enhanced graphic motion built for modern digital channels.',
        studioTone: 'silver',
      },
      {
        id: 'am-motion-ad-videos',
        title: 'Motion Advertisement Videos',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:30',
        description:
          'Fast-paced motion-driven commercials crafted to hold attention from the opening frame to the call to action.',
        studioTone: 'amber',
      },
      {
        id: 'am-animated-product-visuals',
        title: 'Animated Product Visuals',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:15',
        description:
          'Dynamic product reveals and feature callouts that showcase craftsmanship and functionality in motion.',
        studioTone: 'slate',
      },
      {
        id: 'am-logo-animations',
        title: 'Logo Animations',
        categoryId: 'animation-motion',
        categoryLabel: 'Animation & Motion Design',
        mediaType: 'video',
        aspectRatio: 'landscape',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:08',
        description:
          'Memorable animated brand marks and sonic-ready stingers designed for intros, outros, and campaigns.',
        studioTone: 'obsidian',
      },
    ],
  },
  {
    id: 'story-explainers',
    number: '04',
    navLabel: 'Story Videos & Explainers',
    title: 'Story Videos & Explainers',
    description:
      'Story-based advertisements, animated explainers, cartoon videos, and creative storytelling projects.',
    layoutType: 'vertical',
    projects: [
      {
        id: 'se-instagram-story-ads',
        title: 'Instagram Story Advertisements',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:15',
        description:
          'Full-bleed 9:16 story spots paced for instant mobile impact and seamless viewer engagement.',
        studioTone: 'plum',
      },
      {
        id: 'se-vertical-story-videos',
        title: 'Vertical Story Videos',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:22',
        description:
          'Mobile-native vertical narratives built for Reels, Shorts, and high-retention social storytelling.',
        studioTone: 'cobalt',
      },
      {
        id: 'se-product-storytelling',
        title: 'Product Storytelling Videos',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:30',
        description:
          'Short visual arcs that frame a product inside a relatable problem-to-solution story.',
        studioTone: 'amber',
      },
      {
        id: 'se-explainer-videos',
        title: 'Animated Explainer Videos',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:45',
        description:
          'Clear, structured visual explainers that break down features and brand concepts effortlessly.',
        studioTone: 'silver',
      },
      {
        id: 'se-cartoon-videos',
        title: 'Cartoon & Character Stories',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:30',
        description:
          'Playful cartoon and character-based visual stories crafted to entertain, explain, and promote.',
        studioTone: 'slate',
      },
      {
        id: 'se-narrative-ad-videos',
        title: 'Narrative Advertisement Videos',
        categoryId: 'story-explainers',
        categoryLabel: 'Story Videos & Explainers',
        mediaType: 'video',
        aspectRatio: 'vertical',
        thumbnailUrl: '',
        mediaUrl: '',
        duration: '0:35',
        description:
          'Story-first vertical advertisements combining cinematic pacing with clear product messaging.',
        studioTone: 'obsidian',
      },
    ],
  },
];
