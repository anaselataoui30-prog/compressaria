/**
 * Master Tool Registry
 * Add any new compressor page to `tools/` and register one entry here.
 * index.html and tool navigation automatically render from this array!
 */
const SITE_CONFIG = {
  name: "LitePress Tools",
  tagline: "Free, fast, private browser-based file compressors.",
  domain: "https://YOUR-DOMAIN.pages.dev", // Update after deploying
  counterNamespace: "litepress-tools-v1"   // Change to a unique string for your live counter
};

const TOOLS_REGISTRY = [
  {
    id: "image-compressor",
    title: "Image Compressor (JPG, PNG, WebP)",
    shortTitle: "Image Compressor",
    category: "Images",
    status: "live", // "live" | "soon"
    url: "tools/image-compressor.html",
    icon: "🖼️",
    description: "Shrink JPG, PNG, and WebP photos by up to 85% directly in your browser without uploading files to any server.",
    keywords: ["compress image online", "reduce photo size", "jpg png webp compressor"],
    badge: "Most Popular"
  },
  {
    id: "target-size-image",
    title: "Compress Image to Exact KB (20KB, 50KB, 100KB)",
    shortTitle: "Compress to Exact KB",
    category: "Images",
    status: "live",
    url: "tools/compress-image-to-kb.html",
    icon: "🎯",
    description: "Hit strict upload limits for forms, passports, CVs, and portals by automatically compressing images under an exact KB target.",
    keywords: ["compress image to 50kb", "compress jpg to 20kb", "reduce photo kb"],
    badge: "High Search"
  },
  {
    id: "pdf-compressor",
    title: "PDF Compressor",
    shortTitle: "PDF Compressor",
    category: "Documents",
    status: "soon",
    url: "#",
    icon: "📄",
    description: "Reduce heavy PDF document sizes for email attachments and online portals.",
    keywords: ["compress pdf", "reduce pdf size"],
    badge: "Coming Next"
  },
  {
    id: "video-compressor",
    title: "Video Compressor (MP4, WebM)",
    shortTitle: "Video Compressor",
    category: "Video",
    status: "soon",
    url: "#",
    icon: "🎬",
    description: "Compress large MP4 and mobile videos for WhatsApp, Discord, and web uploads.",
    keywords: ["compress video", "reduce mp4 size"],
    badge: "Planned"
  },
  {
    id: "audio-compressor",
    title: "Audio Compressor (MP3, WAV)",
    shortTitle: "Audio Compressor",
    category: "Audio",
    status: "soon",
    url: "#",
    icon: "🎵",
    description: "Shrink voice notes, podcasts, and MP3 tracks with adjustable bitrate.",
    keywords: ["compress audio", "mp3 reducer"],
    badge: "Planned"
  },
  {
    id: "text-code-minifier",
    title: "Text, JSON & Code Minifier",
    shortTitle: "Text & Code Compressor",
    category: "Text & Code",
    status: "soon",
    url: "#",
    icon: "🗜️",
    description: "Minify HTML, CSS, JavaScript, JSON, or compress plain text strings instantly.",
    keywords: ["minify json", "compress text", "html minifier"],
    badge: "Planned"
  }
];
