export const meta = {
  productName: "Zone",
  tagline: "Your Mac. Organized by project.",
  description:
    "A menu-bar app for people who live in context. Turn messy Spaces into productive work contexts.",
  version: "0.1.3",
  price: "$9 one-time",
  trial: "14-day free trial",
  requirements: "macOS 14 Sonoma · Apple Silicon · 2 MB",
  downloadUrl: "/Zone.dmg",
} as const;

export const nav = {
  links: [
    { label: "Engineering", href: "/engineering" },
    { label: "Changelog", href: "/changelog" },
    { label: "Pricing", href: "/pricing" },
  ],
  cta: { label: "Download", href: "/#download" },
} as const;

export const hero = {
  headline: "Your Mac. Organized by project.",
  subhead:
    "Zone turns messy Spaces into productive work contexts. Each desktop gets a name, a color, a purpose — so you always know where you are and what you're there to do.",
  primaryCta: { label: "Download for macOS →", href: "/#download" },
  meta: "Watch 56-sec demo · 14-day free trial · 2 MB",
} as const;

export const demo = {
  heading: "See Zone in action",
  description:
    "A 56-sec walkthrough of labeled Mission Control, Quick Switcher, and Focus Mode.",
  src: "/demo.mp4",
  poster: "/poster.jpg",
  duration: "0:56",
} as const;

export const featuresHeader = {
  eyebrow: "Features",
  heading: "A menu-bar app for people who live in context.",
} as const;

export const features = [
  {
    id: "name",
    accent: "purple",
    icon: "Palette",
    title: "Name your Spaces",
    description:
      "Every virtual desktop gets a real identity. Color, glyph, purpose. No more counting dots.",
    fullWidth: false as const,
    cols: { lg: 6 as const },
  },
  {
    id: "switch",
    accent: "orange",
    icon: "Zap",
    title: "Instant switching",
    description:
      "Hit ⌘0 anywhere. Arrow keys, numbers, or click — jump without leaving the keyboard.",
    fullWidth: false as const,
    cols: { lg: 6 as const },
  },
  {
    id: "focus",
    accent: "green",
    icon: "Moon",
    title: "Focus per Space",
    description:
      "Enter your Code Space, Do Not Disturb turns on. Leave it, it turns off. Wired through Shortcuts.",
    fullWidth: false as const,
    cols: { lg: 5 as const },
  },
  {
    id: "time",
    accent: "pink",
    icon: "Clock",
    title: "Time tracking",
    description:
      "Zone quietly measures how long you spend in each Space today. See where your hours actually go.",
    fullWidth: false as const,
    cols: { lg: 7 as const },
  },
  {
    id: "mission",
    accent: "teal",
    icon: "LayoutGrid",
    title: "Mission Control, but labeled",
    description:
      "Swipe up with three fingers and every desktop has a name, a color, a glyph — not a numbered blur. Pick the one you meant, not the one you think you meant.",
    fullWidth: true as const,
    cols: { lg: 12 as const },
  },
  {
    id: "wallpaper",
    accent: "blue",
    icon: "Image",
    title: "Per-Space wallpaper",
    description:
      "Pick a background for each Space and Zone swaps it on entry — a visual anchor that your context changed.",
    fullWidth: false as const,
    cols: { lg: 7 as const },
  },
  {
    id: "menubar",
    accent: "amber",
    icon: "Minus",
    title: "Stays out of the way",
    description:
      "No Dock icon. No windowed clutter. A single menu-bar glyph whose color tells you exactly where you are.",
    fullWidth: false as const,
    cols: { lg: 5 as const },
  },
] as const;

export const spaces = [
  {
    id: "dreaming",
    name: "Dreaming",
    glyph: "Sparkles",
    color: "--space-dreaming",
  },
  {
    id: "code",
    name: "Code",
    glyph: "Code2",
    color: "--space-code",
  },
  {
    id: "writing",
    name: "Writing",
    glyph: "Feather",
    color: "--space-writing",
  },
  {
    id: "illustration",
    name: "Illustration",
    glyph: "Palette",
    color: "--space-illustration",
  },
  {
    id: "personal",
    name: "Personal",
    glyph: "User",
    color: "--space-personal",
  },
] as const;

export const timeData = [
  { label: "Code", minutes: 258, color: "from-orange-500 to-amber-400" },
  { label: "Illustration", minutes: 234, color: "from-amber-400 to-yellow-300" },
  { label: "Writing", minutes: 126, color: "from-pink-500 to-fuchsia-500" },
  { label: "Dreaming", minutes: 102, color: "from-violet-500 to-purple-500" },
  { label: "Personal", minutes: 36, color: "from-green-500 to-lime-400" },
] as const;

export const fmtDuration = (m: number) =>
  `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;

export const heroMockup = {
  menuBar: {
    apps: ["Zone", "File", "Edit", "View", "Window", "Help"],
    time: "8:24 PM",
  },
  messages: {
    sidebar: [
      { name: "Mum", snippet: "dinner on sunday?", active: true },
      { name: "Sam", snippet: "sent you a reel", active: false },
      { name: "Jordan", snippet: "🎵", active: false },
    ],
    conversation: {
      with: "Mum",
      bubbles: [
        { from: "them" as const, text: "dinner on sunday?" },
        { from: "them" as const, text: "mum's making lamb 😋" },
        { from: "me" as const, text: "yes !! i'll bring wine" },
        { from: "them" as const, text: "perfect. 6-ish?" },
      ],
    },
    currentSpace: "Personal",
  },
  switcher: ["⌘0", "⌘1", "⌘2", "⌘3", "⌘4", "⌘5"],
} as const;

export const finalCta = {
  eyebrow: "The Zone",
  tagline: "You can't be productive. You can only be in the zone.",
  cta: { label: "Download Zone 0.1.3", href: "/Zone.dmg" },
  meta: "14-day free trial · $9 one-time · macOS 14 Sonoma · Apple Silicon · 2 MB",
} as const;

export const footer = {
  meta: "Zone v0.1.3 · © 2026 · Made for focus",
  links: [
    { label: "Changelog", href: "/changelog" },
    { label: "Pricing", href: "/pricing" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Refunds", href: "/refund" },
  ],
} as const;

export const seo = {
  title: "Zone — A menu-bar app for people who live in context",
  description:
    "Turn messy Spaces into productive work contexts. Each macOS desktop gets a name, a color, a purpose. $9 one-time. 14-day free trial.",
  ogImage: "/og.png",
  themeColor: "#000000",
} as const;

export type Accent = (typeof features)[number]["accent"];
