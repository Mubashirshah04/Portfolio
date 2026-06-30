import { AppItem } from "@/types/app";

/* ══════════════════════════════════════════════════════════════
   HIGH-FIDELITY BRAND SVG PATHS
   Zero external DNS requests — rendered entirely offline as SVG Data URIs
   ══════════════════════════════════════════════════════════════ */

const svgVlc = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#E65100"/>
  <path d="M50 15 L25 80 L75 80 Z" fill="#FF8F00"/>
  <path d="M43 35 L35 60 L65 60 L57 35 Z" fill="#FFFFFF"/>
  <path d="M40 45 L32 70 L68 70 L60 45 Z" fill="#FF8F00"/>
  <path d="M38 52 L30 78 L70 78 L62 52 Z" fill="#FFFFFF"/>
  <rect x="20" y="78" width="60" height="7" rx="3" fill="#FF8F00"/>
  <rect x="15" y="83" width="70" height="5" rx="2" fill="#FF6F00"/>
</svg>`;

const svgVSCode = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1E1E24"/>
  <path d="M22 68 L70 85 L78 79 L22 21 L14 27 Z" fill="#007ACC"/>
  <path d="M78 21 L70 15 L22 32 L14 73 L22 79 Z" fill="#0098FF"/>
  <path d="M78 21 L48 50 L78 79 L88 71 V29 Z" fill="#1F9CFC"/>
  <path d="M22 32 L48 50 L22 68 V32 Z" fill="#0066B3"/>
</svg>`;

const svgOBS = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1F2937"/>
  <circle cx="50" cy="50" r="38" fill="#FFFFFF" stroke="#000" stroke-width="2"/>
  <circle cx="50" cy="50" r="28" fill="#000000"/>
  <path d="M50 22 C65 22 78 35 78 50 C78 58 70 65 65 65 C60 65 50 55 50 50 C50 45 45 40 40 40 C35 40 22 53 22 50 C22 35 35 22 50 22 Z" fill="#FFFFFF"/>
  <circle cx="50" cy="50" r="14" fill="#3B82F6"/>
</svg>`;

const svgBrave = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#FF4500"/>
  <path d="M50 15 C40 18 35 25 35 35 C35 40 32 45 30 50 C28 55 25 60 30 70 C35 80 40 85 50 85 C60 85 65 80 70 70 C75 60 72 55 70 50 C68 45 65 40 65 35 C65 25 60 18 50 15 Z" fill="#FFFFFF"/>
  <path d="M50 25 L45 35 H55 Z M42 42 L48 55 L38 52 Z M58 42 L62 52 L52 55 Z" fill="#FF4500"/>
  <circle cx="43" cy="48" r="2.5" fill="#FF4500"/>
  <circle cx="57" cy="48" r="2.5" fill="#FF4500"/>
</svg>`;

const svg7Zip = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#2D3748"/>
  <path d="M25 25 H75 L45 75 H30 L55 35 H25 Z" fill="#48BB78"/>
  <rect x="25" y="65" width="20" height="10" fill="#38A169"/>
  <rect x="55" y="65" width="20" height="10" fill="#38A169"/>
</svg>`;

const svgFirefox = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0A192F"/>
  <circle cx="50" cy="50" r="32" fill="#2563EB"/>
  <path d="M50 18 C30 18 20 35 20 50 C20 68 35 82 50 82 C68 82 80 68 80 50 C80 32 60 25 55 35 C55 25 45 20 40 28 C45 28 50 32 50 38" fill="#F97316"/>
  <path d="M55 30 C75 35 82 55 75 70 C70 80 55 85 45 80 C32 75 28 58 35 48 C38 45 42 42 45 46" fill="#EF4444"/>
  <path d="M60 55 C60 62 52 68 45 65 C40 63 38 58 42 54 C45 52 48 55 52 52" fill="#FFD700"/>
</svg>`;

const svgGimp = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#5A4A42"/>
  <path d="M30 45 C20 40 22 25 35 30 C40 32 45 35 50 35 C55 35 60 32 65 30 C78 25 80 40 70 45 L75 55 C70 58 60 60 50 60 C40 60 30 58 25 55 Z" fill="#8D7A6F"/>
  <circle cx="42" cy="42" r="5" fill="#FFFFFF"/>
  <circle cx="42" cy="42" r="2" fill="#000000"/>
  <circle cx="58" cy="42" r="5" fill="#FFFFFF"/>
  <circle cx="58" cy="42" r="2" fill="#000000"/>
  <path d="M45 52 C45 52 48 55 50 55 C52 55 55 52 55 52 Z" fill="#CC3333"/>
  <path d="M68 50 L85 68 L78 75 L62 58 Z" fill="#D97706"/>
</svg>`;

const svgAudacity = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0F172A"/>
  <path d="M50 20 C32 20 20 32 20 50 V70 H30 V50 C30 38 38 30 50 30 C62 30 70 38 70 50 V70 H80 V50 C80 32 68 20 50 20 Z" fill="#3B82F6"/>
  <rect x="15" y="55" width="12" height="20" rx="4" fill="#1D4ED8"/>
  <rect x="73" y="55" width="12" height="20" rx="4" fill="#1D4ED8"/>
  <path d="M30 50 L40 35 L50 65 L60 35 L70 50" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;

const svgHandBrake = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#FEF3C7"/>
  <path d="M35 30 L50 60 L65 30 Z" fill="#EF4444"/>
  <line x1="50" y1="60" x2="50" y2="80" stroke="#B45309" stroke-width="5"/>
  <rect x="40" y="80" width="20" height="5" rx="2" fill="#B45309"/>
  <circle cx="42" cy="40" r="8" fill="#FBBF24"/>
  <circle cx="58" cy="35" r="5" fill="#10B981"/>
</svg>`;

const svgQBittorrent = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1E3A8A"/>
  <circle cx="50" cy="50" r="35" fill="#3B82F6"/>
  <text x="50" y="62" font-size="34" font-family="Arial Black, sans-serif" font-weight="900" text-anchor="middle" fill="#FFFFFF">qB</text>
</svg>`;

const svgNotepadPP = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#111827"/>
  <path d="M30 20 H70 V80 H30 Z" fill="#FFFFFF"/>
  <path d="M40 35 H60 M40 50 H60 M40 65 H52" stroke="#9CA3AF" stroke-width="4" stroke-linecap="round"/>
  <path d="M60 62 L75 80 L70 85 L55 68 Z" fill="#10B981"/>
  <circle cx="72" cy="80" r="3" fill="#34D399"/>
</svg>`;

const svgWinRar = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#6B21A8"/>
  <rect x="25" y="25" width="50" height="12" rx="2" fill="#EF4444"/>
  <rect x="25" y="39" width="50" height="12" rx="2" fill="#10B981"/>
  <rect x="25" y="53" width="50" height="12" rx="2" fill="#3B82F6"/>
  <rect x="44" y="20" width="12" height="52" fill="#F59E0B" opacity="0.9"/>
  <rect x="42" y="44" width="16" height="6" fill="#000000"/>
</svg>`;

const svgTelegram = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#229ED9"/>
  <path d="M25 50 L75 25 L65 75 L52 62 L43 70 L45 57 Z" fill="#FFFFFF"/>
  <path d="M43 70 L48 57 L52 62 Z" fill="#B0BEC5"/>
</svg>`;

const svgWhatsApp = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#25D366"/>
  <path d="M50 20 C33 20 20 33 20 50 C20 56 22 62 25 67 L21 79 L34 75 C39 78 44 80 50 80 C67 80 80 67 80 50 C80 33 67 20 50 20 Z" fill="#FFFFFF"/>
  <path d="M50 24 C36 24 24 36 24 50 C24 55 26 60 29 64 L26 74 L37 71 C41 73 45 75 50 75 C64 75 76 64 76 50 C76 36 64 24 50 24 Z" fill="#25D366"/>
  <path d="M40 38 C38 38 36 40 36 42 C36 46 40 54 46 60 C52 66 60 70 64 70 C66 70 68 68 68 66 L64 60 C63 59 61 59 60 60 L57 63 C52 60 48 56 45 51 L48 48 C49 47 49 45 48 44 Z" fill="#FFFFFF"/>
</svg>`;

const svgYouTube = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#FF0000"/>
  <path d="M25 35 C25 30 30 25 38 25 H62 C70 25 75 30 75 35 V65 C75 70 70 75 62 75 H38 C30 75 25 70 25 65 Z" fill="#FF0000"/>
  <path d="M25 35 C25 30 30 28 38 28 H62 C70 28 75 30 75 35 V65 C75 70 70 72 62 72 H38 C30 72 25 70 25 65 Z" fill="#E50914"/>
  <path d="M43 38 L63 50 L43 62 Z" fill="#FFFFFF"/>
</svg>`;

const svgTikTok = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#000000"/>
  <path d="M65 30 C58 30 52 35 52 42 V65 C52 70 48 75 42 75 C36 75 32 70 32 65 C32 60 36 55 42 55 V45 C30 45 22 54 22 65 C22 76 31 85 42 85 C53 85 62 76 62 65 V45 C67 50 72 52 78 52 V42 C72 42 67 38 65 30 Z" fill="#FFFFFF"/>
  <path d="M65 30 C58 30 52 35 52 42 V65 C52 70 48 75 42 75 C36 75 32 70 32 65 C32 60 36 55 42 55 V45 C30 45 22 54 22 65 C22 76 31 85 42 85 C53 85 62 76 62 65 V45 C67 50 72 52 78 52 V42 C72 42 67 38 65 30 Z" fill="#25F4EE" transform="translate(-2, -2)" opacity="0.7"/>
  <path d="M65 30 C58 30 52 35 52 42 V65 C52 70 48 75 42 75 C36 75 32 70 32 65 C32 60 36 55 42 55 V45 C30 45 22 54 22 65 C22 76 31 85 42 85 C53 85 62 76 62 65 V45 C67 50 72 52 78 52 V42 C72 42 67 38 65 30 Z" fill="#FE2C55" transform="translate(2, 2)" opacity="0.7"/>
</svg>`;

const svgCapCut = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0A0F1D"/>
  <circle cx="50" cy="50" r="28" fill="#1F2937" stroke="#FFFFFF" stroke-width="4"/>
  <rect x="42" y="32" width="16" height="6" fill="#3B82F6"/>
  <circle cx="50" cy="50" r="14" fill="#3B82F6"/>
  <circle cx="46" cy="46" r="3" fill="#FFFFFF"/>
</svg>`;

const svgInstagram = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="igG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="50%" stop-color="#EC4899"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="22" fill="url(#igG)"/>
  <rect x="25" y="25" width="50" height="50" rx="14" fill="none" stroke="#FFFFFF" stroke-width="6"/>
  <circle cx="50" cy="50" r="13" fill="none" stroke="#FFFFFF" stroke-width="6"/>
  <circle cx="65" cy="35" r="4.5" fill="#FFFFFF"/>
</svg>`;

const svgFDroid = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1976D2"/>
  <path d="M30 65 V50 C30 38 38 30 50 30 C62 30 70 38 70 50 V65 Z" fill="#FFFFFF"/>
  <circle cx="42" cy="46" r="4.5" fill="#1976D2"/>
  <circle cx="58" cy="46" r="4.5" fill="#1976D2"/>
  <line x1="38" y1="32" x2="32" y2="22" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
  <line x1="62" y1="32" x2="68" y2="22" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
</svg>`;

const svgKiwi = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0D9488"/>
  <path d="M40 70 C30 70 25 60 25 50 C25 35 40 25 55 25 C65 25 75 32 75 42 C75 48 70 55 60 55 C52 55 48 50 48 45" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
  <circle cx="55" cy="40" r="4.5" fill="#FFFFFF"/>
</svg>`;

const svgSubway = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#FBBF24"/>
  <path d="M30 45 L50 25 L70 45 L50 65 Z" fill="#EF4444"/>
  <rect x="42" y="60" width="16" height="22" rx="4" fill="#3B82F6"/>
  <text x="50" y="52" font-size="28" font-family="Arial Black" font-weight="900" text-anchor="middle" fill="#FFFFFF">S</text>
</svg>`;

const svgFreeFire = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#ea580c"/>
  <path d="M25 25 H75 V38 H40 V48 H68 V60 H40 V80 H25 Z" fill="#FFFFFF"/>
  <path d="M68 60 L78 72 L85 62 Z" fill="#FBBF24"/>
</svg>`;

const svgPUBG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1C1917"/>
  <path d="M30 50 C30 35 40 25 50 25 C60 25 70 35 70 50 V65 H30 Z" fill="#D97706"/>
  <rect x="35" y="48" width="30" height="8" fill="#1C1917" rx="1"/>
  <rect x="48" y="65" width="4" height="10" fill="#D97706"/>
</svg>`;

const svgCoC = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#B45309"/>
  <path d="M30 25 H70 V52 C70 65 60 75 50 78 C40 75 30 65 30 52 Z" fill="#F59E0B"/>
  <path d="M50 30 V72 M35 48 H65" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
</svg>`;

const svgCR = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1E3A8A"/>
  <path d="M25 70 L30 40 L42 55 L50 30 L58 55 L70 40 L75 70 Z" fill="#FBBF24" stroke="#D97706" stroke-width="3"/>
  <rect x="25" y="68" width="50" height="6" fill="#EF4444"/>
</svg>`;

const svgFortnite = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0EA5E9"/>
  <text x="50" y="70" font-size="64" font-family="Impact, Arial Black" font-weight="900" text-anchor="middle" fill="#FFFFFF">F</text>
</svg>`;

const svgValorant = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#0F1923"/>
  <path d="M30 30 H48 L65 60 L58 70 Z" fill="#FF4655"/>
  <path d="M70 30 H52 L35 60 L42 70 Z" fill="#FF4655"/>
</svg>`;

const svgLoL = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#111827"/>
  <path d="M30 25 H45 V65 H70 V75 H30 Z" fill="#D97706" stroke="#F59E0B" stroke-width="2"/>
</svg>`;

const svgRoblox = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#000000"/>
  <rect x="30" y="30" width="40" height="40" rx="6" transform="rotate(15 50 50)" fill="#FFFFFF"/>
  <rect x="42" y="42" width="16" height="16" rx="2" transform="rotate(15 50 50)" fill="#000000"/>
</svg>`;

function getSvgDataUri(svgXml: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgXml.trim().replace(/\s+/g, " "))}`;
}

const reviewsText = {
  vlc: `### Professional Review of VLC Media Player
VLC Media Player is a highly portable multimedia player for various audio and video formats. It requires no external codec packs or filters to play media files safely and cleanly.

### Key Features
- **Broad Format Support**: Plays files, discs, webcams, devices, and streams.
- **No Ads or Spyware**: 100% free, non-commercial, open-source software.
- **Fast Performance**: Lightweight playback engine utilizing hardware decoding.

### Frequently Asked Questions
#### Is VLC media player completely free?
Yes. VLC is an open-source media player developed by the non-profit organization VideoLAN. It is 100% free to download.
#### Does VLC support 4K video?
Yes, the latest version of VLC supports full 4K and 8K video playback with hardware acceleration.`,
  vscode: `### VS Code Editor Review
Visual Studio Code is a lightweight but powerful source code editor that runs on your desktop. It comes with built-in support for JavaScript, TypeScript, and Node.js.

### Core Strengths
- **IntelliSense**: Smart completions based on variable types, function definitions, and imported modules.
- **Git Integration**: Review diffs, stage files, and commit directly from the editor workspace.
- **Extension Marketplace**: Install languages, themes, debuggers, and additional tools easily.

### Frequently Asked Questions
#### Is VS Code open source?
Yes, the VS Code codebase is open-source under the MIT License. Microsoft releases the official compiled binary for free.
#### Can I run extensions on VS Code?
Yes, you can browse and install thousands of extensions from the VS Code Marketplace.`,
  obs: `### OBS Studio Review
Open Broadcaster Software (OBS) Studio is a free and open-source program for video recording and live streaming. 

### Why Choose OBS Studio?
- **High Performance**: Real-time video/audio capturing and mixing. Create scenes made up of multiple sources.
- **Intuitive Audio Mixer**: Per-source filters such as noise gate, suppression, and gain control.
- **Broadcasting Engine**: Stream directly to Twitch, YouTube, and Facebook Live.

### Frequently Asked Questions
#### Does OBS Studio contain watermark?
No. OBS Studio is open-source and has no watermarks or limits. You can record or stream as long as you want.
#### Can I use OBS Studio for screen recording?
Yes. You can record your desktop, specific game windows, or external capture cards.`,
  generic: `### Overview Review
This is a fully verified, official, and 100% free release version. Download safely from our verified fast redirect mirrors.

### How to Install
1. Click the download link to open the redirection page.
2. The download will start automatically after the safety verification.
3. Open the installer package and follow the setup instructions.

### Frequently Asked Questions
#### Is this file safe?
Yes, all applications and games listed are fetched from official GitHub or developer repositories and verified virus-free.
#### Do I need to pay?
No, we only list officially free, open-source, or free-to-play versions.`
};

/* ══════════════════════════════════════════════════════════════
   EXPORTS FOR LOCAL PORTAL REGISTRY (Using Mock UUID Formats)
   ══════════════════════════════════════════════════════════════ */

export const WIN_SOFTWARE: AppItem[] = [
  {
    id: "00000000-0000-0000-0000-100000000001",
    title: "VLC Media Player",
    slug: "vlc-media-player",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "3.0.21",
    developer: "VideoLAN",
    developer_slug: "videolan",
    file_size: "40 MB",
    download_url: "https://get.videolan.org/vlc/3.0.21/win64/vlc-3.0.21-win64.exe",
    icon_url: getSvgDataUri(svgVlc),
    rating: 4.8,
    downloads_count: 8450391,
    excerpt: "Play any video or audio — no codecs needed.",
    description: reviewsText.vlc
  },
  {
    id: "00000000-0000-0000-0000-100000000002",
    title: "VS Code",
    slug: "visual-studio-code",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Free",
    version: "1.90.2",
    developer: "Microsoft",
    developer_slug: "microsoft",
    file_size: "93 MB",
    download_url: "https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user",
    icon_url: getSvgDataUri(svgVSCode),
    rating: 4.9,
    downloads_count: 6823902,
    excerpt: "Powerful lightweight code editor by Microsoft.",
    description: reviewsText.vscode
  },
  {
    id: "00000000-0000-0000-0000-100000000003",
    title: "OBS Studio",
    slug: "obs-studio",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "30.1.2",
    developer: "OBS Project",
    developer_slug: "obs-project",
    file_size: "128 MB",
    download_url: "https://github.com/obsproject/obs-studio/releases/download/30.1.2/OBS-Studio-30.1.2-Full-Installer-x64.exe",
    icon_url: getSvgDataUri(svgOBS),
    rating: 4.7,
    downloads_count: 2948301,
    excerpt: "Free live streaming and screen recording software.",
    description: reviewsText.obs
  },
  {
    id: "00000000-0000-0000-0000-100000000004",
    title: "Brave Browser",
    slug: "brave-browser",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Free",
    version: "1.67.119",
    developer: "Brave Software",
    developer_slug: "brave-software",
    file_size: "105 MB",
    download_url: "https://laptop-updates.brave.com/latest/winx64",
    icon_url: getSvgDataUri(svgBrave),
    rating: 4.6,
    downloads_count: 3739281,
    excerpt: "Fast, private browser with built-in ad blocking.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000005",
    title: "7-Zip",
    slug: "7-zip",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "24.07",
    developer: "Igor Pavlov",
    developer_slug: "7zip",
    file_size: "1.5 MB",
    download_url: "https://www.7-zip.org/a/7z2407-x64.exe",
    icon_url: getSvgDataUri(svg7Zip),
    rating: 4.7,
    downloads_count: 5891234,
    excerpt: "High compression ratio archiver, completely free.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000006",
    title: "Firefox",
    slug: "firefox-windows",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "127.0",
    developer: "Mozilla",
    developer_slug: "mozilla",
    file_size: "55 MB",
    download_url: "https://download.mozilla.org/?product=firefox-latest&os=win64&lang=en-US",
    icon_url: getSvgDataUri(svgFirefox),
    rating: 4.7,
    downloads_count: 4521938,
    excerpt: "Fast, private browser. Browse freely.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000007",
    title: "GIMP",
    slug: "gimp-image-editor",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "2.10.38",
    developer: "GIMP Team",
    developer_slug: "gimp",
    file_size: "260 MB",
    download_url: "https://download.gimp.org/gimp/v2.10/windows/gimp-2.10.38-setup.exe",
    icon_url: getSvgDataUri(svgGimp),
    rating: 4.5,
    downloads_count: 1823991,
    excerpt: "Free Photoshop alternative — open source image editor.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000008",
    title: "Audacity",
    slug: "audacity",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "3.5.1",
    developer: "Audacity Team",
    developer_slug: "audacity",
    file_size: "37 MB",
    download_url: "https://github.com/audacity/audacity/releases/download/Audacity-3.5.1/audacity-win-3.5.1-64bit.exe",
    icon_url: getSvgDataUri(svgAudacity),
    rating: 4.6,
    downloads_count: 2103456,
    excerpt: "Free multi-track audio editor and recorder.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000009",
    title: "HandBrake",
    slug: "handbrake",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "1.7.3",
    developer: "HandBrake Team",
    developer_slug: "handbrake",
    file_size: "14 MB",
    download_url: "https://github.com/HandBrake/HandBrake/releases/download/1.7.3/HandBrake-1.7.3-x86_64-Win_GUI.exe",
    icon_url: getSvgDataUri(svgHandBrake),
    rating: 4.6,
    downloads_count: 1293847,
    excerpt: "Convert video from nearly any format to modern codecs.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000010",
    title: "qBittorrent",
    slug: "qbittorrent",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "4.6.5",
    developer: "qBittorrent Team",
    developer_slug: "qbittorrent",
    file_size: "31 MB",
    download_url: "https://github.com/qbittorrent/qBittorrent/releases/download/release-4.6.5/qbittorrent_4.6.5_x64_setup.exe",
    icon_url: getSvgDataUri(svgQBittorrent),
    rating: 4.7,
    downloads_count: 3198234,
    excerpt: "Free BitTorrent client — no ads or tracking.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000011",
    title: "Notepad++",
    slug: "notepad-plus-plus",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Open Source",
    version: "8.6.7",
    developer: "Don Ho",
    developer_slug: "donho",
    file_size: "4.5 MB",
    download_url: "https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v8.6.7/npp.8.6.7.Installer.x64.exe",
    icon_url: getSvgDataUri(svgNotepadPP),
    rating: 4.8,
    downloads_count: 4583920,
    excerpt: "Free source code editor and Notepad replacement.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-100000000012",
    title: "WinRAR",
    slug: "winrar-64-bit",
    app_type: "software",
    platform: "windows",
    status: "published",
    license: "Free (Trialware)",
    version: "7.00",
    developer: "win.rar GmbH",
    developer_slug: "winrar",
    file_size: "3.5 MB",
    download_url: "https://www.win-rar.com/fileadmin/winrar-beta/winrar-x64-700.exe",
    icon_url: getSvgDataUri(svgWinRar),
    rating: 4.8,
    downloads_count: 7105492,
    excerpt: "Compress and extract ZIP, RAR and 7z archives.",
    description: reviewsText.generic
  }
];

/* ─── ANDROID APPS ─── */
export const ANDROID_APPS: AppItem[] = [
  {
    id: "00000000-0000-0000-0000-200000000001",
    title: "Telegram",
    slug: "telegram-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "10.14.5",
    developer: "Telegram FZ-LLC",
    developer_slug: "telegram",
    file_size: "55 MB",
    download_url: "https://telegram.org/dl/android",
    icon_url: getSvgDataUri(svgTelegram),
    rating: 4.9,
    downloads_count: 12000000,
    excerpt: "Fast, secure & private messaging app.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000002",
    title: "WhatsApp",
    slug: "whatsapp-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "2.24.12.78",
    developer: "Meta",
    developer_slug: "meta",
    file_size: "60 MB",
    download_url: "https://www.whatsapp.com/android/current/WhatsApp.apk",
    icon_url: getSvgDataUri(svgWhatsApp),
    rating: 4.7,
    downloads_count: 15000000,
    excerpt: "Chat, call, and video call for free.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000003",
    title: "YouTube",
    slug: "youtube-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "19.22.34",
    developer: "Google LLC",
    developer_slug: "google",
    file_size: "62 MB",
    download_url: "https://www.apkmirror.com/apk/google-inc/youtube/",
    icon_url: getSvgDataUri(svgYouTube),
    rating: 4.8,
    downloads_count: 20000000,
    excerpt: "Watch, share, and discover videos.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000004",
    title: "TikTok",
    slug: "tiktok-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "35.1.4",
    developer: "TikTok Pte. Ltd.",
    developer_slug: "tiktok",
    file_size: "85 MB",
    download_url: "https://www.tiktok.com/download/",
    icon_url: getSvgDataUri(svgTikTok),
    rating: 4.6,
    downloads_count: 13000000,
    excerpt: "Short-form videos. Create and discover.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000005",
    title: "CapCut",
    slug: "capcut-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "12.4.0",
    developer: "Bytedance",
    developer_slug: "bytedance",
    file_size: "110 MB",
    download_url: "https://www.capcut.com/download",
    icon_url: getSvgDataUri(svgCapCut),
    rating: 4.7,
    downloads_count: 8000000,
    excerpt: "Free, easy-to-use video editor for mobile.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000006",
    title: "Instagram",
    slug: "instagram-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Free",
    version: "334.0.0",
    developer: "Meta",
    developer_slug: "meta",
    file_size: "80 MB",
    download_url: "https://www.apkmirror.com/apk/instagram/instagram-instagram/",
    icon_url: getSvgDataUri(svgInstagram),
    rating: 4.6,
    downloads_count: 14000000,
    excerpt: "Share photos, stories, and videos.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000007",
    title: "VLC for Android",
    slug: "vlc-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Open Source",
    version: "3.5.4",
    developer: "VideoLAN",
    developer_slug: "videolan",
    file_size: "20 MB",
    download_url: "https://get.videolan.org/vlc-android/3.5.4/VLC-Android-3.5.4-arm64-v8a.apk",
    icon_url: getSvgDataUri(svgVlc),
    rating: 4.7,
    downloads_count: 5000000,
    excerpt: "Free and open source media player for Android.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000008",
    title: "NewPipe",
    slug: "newpipe-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Open Source",
    version: "0.27.2",
    developer: "Team NewPipe",
    developer_slug: "newpipe",
    file_size: "8 MB",
    download_url: "https://github.com/TeamNewPipe/NewPipe/releases/download/v0.27.2/NewPipe_v0.27.2.apk",
    icon_url: getSvgDataUri(svgAudacity),
    rating: 4.9,
    downloads_count: 3000000,
    excerpt: "Lightweight YouTube client — no ads or tracking.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000009",
    title: "F-Droid",
    slug: "fdroid-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Open Source",
    version: "1.19.2",
    developer: "F-Droid Limited",
    developer_slug: "fdroid",
    file_size: "12 MB",
    download_url: "https://f-droid.org/F-Droid.apk",
    icon_url: getSvgDataUri(svgFDroid),
    rating: 4.8,
    downloads_count: 2000000,
    excerpt: "Open source Android app store — all apps free.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-200000000010",
    title: "Kiwi Browser",
    slug: "kiwi-browser-android",
    app_type: "app",
    platform: "android",
    status: "published",
    license: "Open Source",
    version: "122.0.6261.90",
    developer: "Geometry OU",
    developer_slug: "geometry-ou",
    file_size: "140 MB",
    download_url: "https://github.com/kiwibrowser/src.next/releases/download/1742697437424/com.kiwibrowser.browser-arm64-v8a-github.apk",
    icon_url: getSvgDataUri(svgKiwi),
    rating: 4.6,
    downloads_count: 1500000,
    excerpt: "Chromium browser with Chrome extension support on Android.",
    description: reviewsText.generic
  }
];

/* ─── ANDROID GAMES ─── */
export const ANDROID_GAMES: AppItem[] = [
  {
    id: "00000000-0000-0000-0000-300000000001",
    title: "Subway Surfers",
    slug: "subway-surfers-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "3.28.1",
    developer: "Sybo Games",
    developer_slug: "sybo",
    file_size: "120 MB",
    download_url: "https://play.google.com/store/apps/details?id=com.kiloo.subwaysurf",
    icon_url: getSvgDataUri(svgSubway),
    rating: 4.5,
    downloads_count: 10000000,
    excerpt: "Run, dodge and surf — endless runner hit.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-300000000002",
    title: "Free Fire",
    slug: "free-fire-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "1.103.1",
    developer: "Garena Online",
    developer_slug: "garena",
    file_size: "650 MB",
    download_url: "https://ff.garena.com/en/download/",
    icon_url: getSvgDataUri(svgFreeFire),
    rating: 4.3,
    downloads_count: 9000000,
    excerpt: "Ultimate battle royale for mobile.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-300000000003",
    title: "PUBG Mobile",
    slug: "pubg-mobile-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "3.2.0",
    developer: "KRAFTON Inc.",
    developer_slug: "krafton",
    file_size: "800 MB",
    download_url: "https://www.pubgmobile.com/en-US/download.shtml",
    icon_url: getSvgDataUri(svgPUBG),
    rating: 4.5,
    downloads_count: 11000000,
    excerpt: "Battle royale on mobile — 100 players, 1 winner.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-300000000004",
    title: "Roblox",
    slug: "roblox-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "2.625.476",
    developer: "Roblox Corporation",
    developer_slug: "roblox",
    file_size: "190 MB",
    download_url: "https://www.roblox.com/download",
    icon_url: getSvgDataUri(svgRoblox),
    rating: 4.4,
    downloads_count: 12000000,
    excerpt: "Imagine, play and create together with friends.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-300000000005",
    title: "Clash of Clans",
    slug: "clash-of-clans-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "16.386.23",
    developer: "Supercell",
    developer_slug: "supercell",
    file_size: "280 MB",
    download_url: "https://play.google.com/store/apps/details?id=com.supercell.clashofclans",
    icon_url: getSvgDataUri(svgCoC),
    rating: 4.6,
    downloads_count: 10000000,
    excerpt: "Build your village and clash with millions.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-300000000006",
    title: "Clash Royale",
    slug: "clash-royale-android",
    app_type: "game",
    platform: "android",
    status: "published",
    license: "Free",
    version: "3.6.1",
    developer: "Supercell",
    developer_slug: "supercell",
    file_size: "165 MB",
    download_url: "https://play.google.com/store/apps/details?id=com.supercell.clashroyale",
    icon_url: getSvgDataUri(svgCR),
    rating: 4.3,
    downloads_count: 8000000,
    excerpt: "Real-time 1v1 card battle strategy game.",
    description: reviewsText.generic
  }
];

/* ─── PC GAMES ─── */
export const PC_GAMES: AppItem[] = [
  {
    id: "00000000-0000-0000-0000-400000000001",
    title: "Fortnite",
    slug: "fortnite-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "Latest",
    developer: "Epic Games",
    developer_slug: "epic-games",
    file_size: "35 GB",
    download_url: "https://www.epicgames.com/fortnite/download",
    icon_url: getSvgDataUri(svgFortnite),
    rating: 4.6,
    downloads_count: 8000000,
    excerpt: "Battle Royale — drop in and fight to win.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-400000000002",
    title: "Valorant",
    slug: "valorant-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "9.0",
    developer: "Riot Games",
    developer_slug: "riot-games",
    file_size: "26 GB",
    download_url: "https://playvalorant.com/en-us/download/",
    icon_url: getSvgDataUri(svgValorant),
    rating: 4.7,
    downloads_count: 7000000,
    excerpt: "5v5 tactical shooter. Sharp minds win.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-400000000003",
    title: "Warzone 2.0",
    slug: "warzone-2-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "Latest",
    developer: "Activision",
    developer_slug: "activision",
    file_size: "100 GB",
    download_url: "https://www.callofduty.com/warzone/download",
    icon_url: getSvgDataUri(svgPUBG),
    rating: 4.5,
    downloads_count: 6500000,
    excerpt: "Free, massive all-action battle royale.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-400000000004",
    title: "Apex Legends",
    slug: "apex-legends-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "S21",
    developer: "Respawn",
    developer_slug: "respawn",
    file_size: "75 GB",
    download_url: "https://www.ea.com/games/apex-legends/download",
    icon_url: getSvgDataUri(svgFortnite),
    rating: 4.5,
    downloads_count: 5500000,
    excerpt: "Legendary squad-based battle royale.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-400000000005",
    title: "League of Legends",
    slug: "league-of-legends-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "14.13",
    developer: "Riot Games",
    developer_slug: "riot-games",
    file_size: "22 GB",
    download_url: "https://signup.leagueoflegends.com/en-us/signup/download",
    icon_url: getSvgDataUri(svgLoL),
    rating: 4.5,
    downloads_count: 9000000,
    excerpt: "Team strategy MOBA played by millions.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-400000000006",
    title: "Dota 2",
    slug: "dota-2-pc",
    app_type: "game",
    platform: "windows",
    status: "published",
    license: "Free-to-Play",
    version: "7.36b",
    developer: "Valve Corporation",
    developer_slug: "valve",
    file_size: "50 GB",
    download_url: "https://store.steampowered.com/app/570/Dota_2/",
    icon_url: getSvgDataUri(svgAudacity),
    rating: 4.6,
    downloads_count: 7000000,
    excerpt: "The definitive competitive MOBA game.",
    description: reviewsText.generic
  }
];

/* ─── MAC APPS ─── */
export const MAC_APPS: AppItem[] = [
  {
    id: "00000000-0000-0000-0000-500000000001",
    title: "VLC for Mac",
    slug: "vlc-mac",
    app_type: "software",
    platform: "mac",
    status: "published",
    license: "Open Source",
    version: "3.0.21",
    developer: "VideoLAN",
    developer_slug: "videolan",
    file_size: "45 MB",
    download_url: "https://get.videolan.org/vlc/3.0.21/macosx/vlc-3.0.21-arm64.dmg",
    icon_url: getSvgDataUri(svgVlc),
    rating: 4.8,
    downloads_count: 3000000,
    excerpt: "Play any video or audio on macOS.",
    description: reviewsText.vlc
  },
  {
    id: "00000000-0000-0000-0000-500000000002",
    title: "Brave Browser",
    slug: "brave-browser-mac",
    app_type: "software",
    platform: "mac",
    status: "published",
    license: "Free",
    version: "1.67",
    developer: "Brave Software",
    developer_slug: "brave-software",
    file_size: "200 MB",
    download_url: "https://laptop-updates.brave.com/latest/osx",
    icon_url: getSvgDataUri(svgBrave),
    rating: 4.7,
    downloads_count: 1500000,
    excerpt: "Fast, private browser for Mac.",
    description: reviewsText.generic
  },
  {
    id: "00000000-0000-0000-0000-500000000003",
    title: "OBS Studio",
    slug: "obs-studio-mac",
    app_type: "software",
    platform: "mac",
    status: "published",
    license: "Open Source",
    version: "30.1.2",
    developer: "OBS Project",
    developer_slug: "obs-project",
    file_size: "80 MB",
    download_url: "https://github.com/obsproject/obs-studio/releases/download/30.1.2/obs-studio-30.1.2-macos-apple.dmg",
    icon_url: getSvgDataUri(svgOBS),
    rating: 4.6,
    downloads_count: 800000,
    excerpt: "Free streaming and recording for Mac.",
    description: reviewsText.obs
  },
  {
    id: "00000000-0000-0000-0000-500000000004",
    title: "GIMP",
    slug: "gimp-mac",
    app_type: "software",
    platform: "mac",
    status: "published",
    license: "Open Source",
    version: "2.10.38",
    developer: "GIMP Team",
    developer_slug: "gimp",
    file_size: "260 MB",
    download_url: "https://download.gimp.org/gimp/v2.10/macos/gimp-2.10.38.dmg",
    icon_url: getSvgDataUri(svgGimp),
    rating: 4.4,
    downloads_count: 700000,
    excerpt: "Free Photoshop alternative for macOS.",
    description: reviewsText.generic
  }
];

export const ALL_CURATED_APPS = [
  ...WIN_SOFTWARE,
  ...ANDROID_APPS,
  ...ANDROID_GAMES,
  ...PC_GAMES,
  ...MAC_APPS
];

export function getCuratedApp(slug: string): AppItem | null {
  const found = ALL_CURATED_APPS.find(app => app.slug === slug);
  return found || null;
}

export function searchCuratedApps(query: string): AppItem[] {
  const q = query.toLowerCase();
  return ALL_CURATED_APPS.filter(app => 
    app.title.toLowerCase().includes(q) ||
    app.developer.toLowerCase().includes(q) ||
    app.excerpt?.toLowerCase().includes(q)
  );
}
