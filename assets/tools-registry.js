/**
 * Compressaria Master Tool Registry
 * All 6 core compressor tools are LIVE and auto-rendered on index.html.
 */
const SITE_CONFIG = {
  name: "Compressaria",
  tagline: "Free, fast, private browser-based file compressors.",
  domain: "https://compressaria.pages.dev",
  counterNamespace: "compressaria-live-v1"
};

const TOOLS_REGISTRY = [
  {
    id: "image-compressor",
    title: "Image Compressor (JPG, PNG, WebP)",
    shortTitle: "Image Compressor",
    category: "Images",
    status: "live",
    url: "tools/image-compressor.html",
    icon: "🖼️",
    description: "Shrink JPG, PNG, and WebP photos by up to 85% directly in your browser with batch ZIP download.",
    keywords: ["compress image online", "reduce photo size", "jpg png webp compressor", "batch image optimizer"],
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
    description: "Hit strict upload limits for forms, passports, CVs, and portals by compressing images under an exact KB target.",
    keywords: ["compress image to 50kb", "compress jpg to 20kb", "reduce photo kb", "passport photo size reducer"],
    badge: "High Search"
  },
  {
    id: "pdf-compressor",
    title: "PDF Compressor Online (Reduce PDF Size)",
    shortTitle: "PDF Compressor",
    category: "Documents",
    status: "live",
    url: "tools/pdf-compressor.html",
    icon: "📄",
    description: "Shrink heavy PDF documents in your browser using structural cleanup or smart page raster optimization.",
    keywords: ["compress pdf", "reduce pdf size", "shrink pdf online free", "pdf optimizer"],
    badge: "Free Tool"
  },
  {
    id: "video-compressor",
    title: "Video Compressor (MP4, WebM, MOV)",
    shortTitle: "Video Compressor",
    category: "Video",
    status: "live",
    url: "tools/video-compressor.html",
    icon: "🎬",
    description: "Compress large MP4, MOV, and mobile videos directly in your browser for WhatsApp, Discord, and web uploads.",
    keywords: ["compress video", "reduce mp4 size", "shrink video for whatsapp", "video size reducer"],
    badge: "Free Tool"
  },
  {
    id: "audio-compressor",
    title: "Audio Compressor (MP3, WAV, OGG)",
    shortTitle: "Audio Compressor",
    category: "Audio",
    status: "live",
    url: "tools/audio-compressor.html",
    icon: "🎵",
    description: "Compress WAV, MP3, and voice recordings to lightweight MP3 files with adjustable bitrate (64–192 kbps).",
    keywords: ["compress audio", "mp3 reducer", "reduce wav file size", "audio bitrate compressor"],
    badge: "Free Tool"
  },
  {
    id: "text-code-minifier",
    title: "Text, JSON, HTML, CSS & JS Compressor",
    shortTitle: "Text & Code Compressor",
    category: "Text & Code",
    status: "live",
    url: "tools/text-code-minifier.html",
    icon: "🗜️",
    description: "Minify HTML, CSS, JavaScript, and JSON or compress plain text into GZIP / Base64 strings instantly.",
    keywords: ["minify json", "compress text", "html css js minifier", "gzip text compressor"],
    badge: "Free Tool"
  }
];
