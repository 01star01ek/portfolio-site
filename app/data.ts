export type Project = {
  slug: string;
  num: string;
  name: string;
  tagline: string;
  year: string;
  type: string;
  award?: string;
  // Hero image — put your screenshot in /public/images/<slug>.jpg
  image: string;
  // Context
  background: string;
  role: string[];
  stack: string[];
  outcome?: string;
  // Extra screens — /public/images/<slug>-2.jpg etc
  screens?: string[];
};

export const projects: Project[] = [
  {
    slug: "hacking-defense",
    num: "01",
    name: "Gangwon Youth Hacking Defense",
    tagline: "Official competition website — end-to-end UX to deployment",
    year: "2025",
    type: "Web / UX",
    image: "/images/hacking-defense.jpg",
    background:
      "KNU, Gangwon Province, and KISA co-organized a cybersecurity competition for middle & high schoolers across Gangwon. No website existed — I designed and shipped the entire thing from scratch, including registration flow, FAQ, and schedule pages.",
    role: [
      "UI/UX design system in Figma (dark theme)",
      "Next.js frontend development",
      "Naver Cloud platform deployment",
      "AI-assisted development with Claude",
    ],
    stack: ["Next.js", "Naver Cloud", "Figma", "Claude AI"],
    outcome: "Live service used by actual competition participants. End-to-end ownership from first wireframe to production deploy.",
  },
  {
    slug: "mwo-eotteo",
    num: "02",
    name: "Mwo Eotteo",
    tagline: "Lease fraud prevention service",
    year: "2024",
    type: "UX / Web",
    award: "🥇 Grand Prize — ART-AWS Hackathon",
    image: "/images/mwo-eotteo.jpg",
    background:
      "Jeonse (lease-deposit) fraud surged across Korea. Tenants had no quick way to verify contract safety before signing. We built an AI-powered platform that scans contracts via photo upload and guides users through a before/during/after checklist.",
    role: [
      "Service planning — full user flow & IA",
      "Figma UX/UI design — 7 desktop screens",
      "React frontend development",
      "Photo-based AI contract risk detection",
    ],
    stack: ["React", "Figma", "AWS"],
    outcome: "Grand Prize at ART-AWS Living Lab Global Hackathon 2024.",
    screens: ["/images/mwo-eotteo-2.jpg", "/images/mwo-eotteo-3.jpg"],
  },
  {
    slug: "voice-phishing",
    num: "03",
    name: "Voice Phishing Detector",
    tagline: "Blockchain-backed scam reporting + AI call analysis",
    year: "2024",
    type: "UX / Web",
    award: "🏆 Minister of Education Award",
    image: "/images/voice-phishing.jpg",
    background:
      "Voice phishing reports were fragmented with no tamper-proof record system. I built a service where users look up suspicious numbers, submit reports stored on Ethereum for data integrity, and get AI-powered call content analysis.",
    role: [
      "Full Figma UI/UX design",
      "React frontend — query, report, analysis pages",
      "Blockchain data flow UI integration",
      "User testing and design iteration",
    ],
    stack: ["React", "Flask", "Ethereum", "Figma"],
    outcome: "Minister of Education Award at WE-MEET Project 2024.",
    screens: ["/images/voice-phishing-2.jpg", "/images/voice-phishing-3.jpg"],
  },
  {
    slug: "dongse-gwon",
    num: "04",
    name: "Dongse-gwon",
    tagline: "Location-based meetup platform — LCP 5.3s → 3.3s",
    year: "2023",
    type: "Web App",
    image: "/images/dongse-gwon.jpg",
    background:
      "Built at Smilegate Winter Dev Camp. The app matches users around real-world hotspots using live location. Kakao Map SDK was loaded globally and killing performance. I led frontend and zeroed in on the LCP problem.",
    role: [
      "Frontend development lead (React + Redux)",
      "Kakao Map API — radius calc, live markers",
      "Dynamic SDK loading — LCP 5.3s → 3.3s (−37%)",
      "UI design (Figma)",
    ],
    stack: ["React.js", "SCSS", "Redux", "Kakao Map API", "Figma"],
    outcome: "Shipped within Dev Camp timeline. LCP performance target met.",
    screens: ["/images/dongse-gwon-2.jpg"],
  },
  {
    slug: "grad-calculator",
    num: "05",
    name: "Graduation Calculator",
    tagline: "Mobile-first credit checker for KNU students",
    year: "2022",
    type: "Web App",
    image: "/images/grad-calculator.jpg",
    background:
      "Checking graduation eligibility meant visiting the registrar or doing manual calculations. I built a mobile-first web app (LIKELION bootcamp, 4-person team) that instantly calculates remaining credits and missing requirements from course input.",
    role: [
      "UI design (shared planning, solo execution)",
      "HTML/CSS/JS frontend — main, calc, detail pages",
      "Responsive layout built from scratch",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    outcome: "Launched and used by students during the bootcamp demo.",
  },
  {
    slug: "ongrowth",
    num: "06",
    name: "OnGrowth",
    tagline: "Brand identity & trademark design",
    year: "2025",
    type: "Branding",
    image: "/images/ongrowth.jpg",
    background:
      "Designed a complete brand identity for a sustainable food supplement company. The challenge: feel trustworthy and natural without being cliché. I combined a plant-growth icon mark with a classic serif wordmark and filed the trademark officially.",
    role: [
      "Brand concept & identity direction",
      "Logo design — plant icon + serif wordmark",
      "Trademark application & filing",
    ],
    stack: ["Illustrator", "Figma"],
    outcome: "Trademark filed and registered — Reg. No. 40-2025-0200269, Class 35.",
  },
];
