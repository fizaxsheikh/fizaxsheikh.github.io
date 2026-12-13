// Everything you'd want to edit (words, links, photos) lives in this file.
// Each photo/video is used in exactly one place on the site.
import coverCutout from "../assets/photos/cover-cutout-beauty.webp";
import digiHeadshot from "../assets/photos/digi-headshot.jpg";
import digiSmile from "../assets/photos/digi-smile.jpg";
import digiFront from "../assets/photos/digi-front.jpg";
import digiFull from "../assets/photos/digi-full.jpg";
import shootJacket from "../assets/photos/shoot/tailoring-jacket.jpg";
import shootKnit from "../assets/photos/shoot/tailoring-knit.jpg";
import shootRedArm from "../assets/photos/shoot/red-arm-up.jpg";
import shootRedHip from "../assets/photos/shoot/red-hip.jpg";
import shootLeather from "../assets/photos/shoot/leather-boots.jpg";
import shootWhiteSeated from "../assets/photos/shoot/white-seated.jpg";
import shootWhiteSmile from "../assets/photos/shoot/white-smile.jpg";
import alo from "../assets/photos/alo.jpg";
import igWalk from "../assets/photos/ig-walk.jpg";
import igLounge from "../assets/photos/ig-lounge.jpg";
import igSunset from "../assets/photos/ig-sunset.jpg";
import igHike from "../assets/photos/ig-hike.jpg";
import igDog from "../assets/photos/ig-dog.jpg";
import ig3am from "../assets/photos/ig-3am.jpg";
import onTheGo from "../assets/reels/on-the-go.mp4";
import onTheGoPoster from "../assets/reels/on-the-go-poster.jpg";

export const profile = {
  name: "Fiza Sheikh",
  first: "Fiza",
  titles: ["Model", "Creative", "Influencer"],
  city: "Los Angeles",
  instagram: "https://www.instagram.com/fizaxsheikh/",
  instagramHandle: "@fizaxsheikh",
  tiktok: "https://www.tiktok.com/@fizoliravioli",
  tiktokHandle: "@fizoliravioli",
  email: "fizaxsheikh@gmail.com",
  agency: "The Key Mgmt",
  agencyUrl: "https://www.thekeymgmt.com/models/women/3207110/fiza",
  compCard: "/fiza-sheikh-comp-card.pdf",
};

// Measurements, shown with the digis and on the comp card.
export const stats = [
  { label: "Height", value: `5'6"` },
  { label: "Bust", value: "32C" },
  { label: "Waist", value: `27"` },
  { label: "Hips", value: `38"` },
  { label: "Dress", value: "US 4/6" },
  { label: "Shoe", value: "7" },
  { label: "Hair", value: "Black" },
  { label: "Eyes", value: "Brown" },
];

// "The Feature": the test shoot. The beauty shot is the cover and the
// laughing white-linen shot is in About, so they aren't repeated here.
export const shoot = {
  credit: "Photographed by Alanna Gilbert",
  date: "Los Angeles · August 2026",
  lead: { src: shootRedArm, caption: "Look 02 · Red" },
  grid: [
    { src: shootJacket, caption: "Look 01 · Tailoring" },
    { src: shootKnit, caption: "Look 01 · Tailoring" },
    { src: shootRedHip, caption: "Look 02 · Red" },
    { src: shootLeather, caption: "Look 03 · Leather" },
  ],
  last: { src: shootWhiteSeated, caption: "Look 04 · White linen" },
  looks: ["Tailoring", "Red", "Leather", "White linen"],
};

export const issue = { number: "02", season: "Winter 2026" };

export const cover = {
  cutout: coverCutout,
  alt: "Fiza Sheikh, cover portrait in a white shirt",
  // Clickable cover lines on the right (desktop)
  lines: [
    { text: "Inside: the new shoot", href: "#portfolio" },
    { text: "Digis & stats", href: "#digis" },
    { text: "Off duty", href: "#offduty" },
  ],
  headline: "The one to watch",
  sub: "Model · Creative · Influencer",
};

export const ticker = ["Remember the name", "Model", "Creative", "Influencer"];

// About: an editorial profile in Fiza's voice (copy approved by Fiza).
export const about = {
  quote: "Discipline is my favorite accessory.",
  paragraphs: [
    "Hi, I'm Fiza, a signed model based in Downtown Los Angeles. I graduated from UCLA and work as a financial analyst by day, so I bring the same focus to set that I bring to a spreadsheet.",
    "Fitness is the through-line. It keeps me grounded, and it shows in how I move in front of the camera. I'm building toward campaigns, editorial and fitness work, one frame at a time.",
  ],
  credentials: [
    { title: "Signed model", detail: "Represented by The Key Mgmt" },
    { title: "UCLA alumna", detail: "Financial analyst by day" },
    { title: "Fitness", detail: "Model · fitness · fashion" },
  ],
  photo: { src: shootWhiteSmile, caption: "Between frames, August 2026" },
};

// "Off Duty": the reel that plays next to the Instagram grid.
export const reel = { src: onTheGo, poster: onTheGoPoster, caption: "On the go, Los Angeles" };

// Digitals in the order agencies expect (headshot, smile, waist up, full length).
// Only real, unretouched photos belong here; add profile and back shots when you have them.
export const digis: { src: string; caption: string }[] = [
  { src: digiHeadshot, caption: "Headshot" },
  { src: digiSmile, caption: "Smile" },
  { src: digiFront, caption: "Waist up" },
  { src: digiFull, caption: "Full length" },
];

// Brands worked with, shown in About. `src` opens a photo; `href` links to the post.
export const workedWith: { brand: string; src?: string; href?: string }[] = [
  { brand: "Alo Wellness Club", src: alo },
  { brand: "Kreation Organic", href: "https://www.instagram.com/p/DZ-1sRnEkXK/" },
  { brand: "Facecard", href: "https://www.instagram.com/p/DXKxR1UEkKe/" },
];

// "On Instagram": recent posts, each linking to the original.
export const instagramPosts = [
  { src: igWalk, caption: "walk with me ☀️", href: "https://www.instagram.com/p/DZ-1sRnEkXK/" },
  { src: igLounge, caption: "live laugh lounge", href: "https://www.instagram.com/p/DXKxR1UEkKe/" },
  { src: igSunset, caption: "am i tan yet 🌞", href: "https://www.instagram.com/p/DPpV8iAkomx/" },
  { src: igHike, caption: "keep up slowpoke", href: "https://www.instagram.com/p/DKawADlyq59/" },
  { src: igDog, caption: "momma's girl 🐶", href: "https://www.instagram.com/p/C5AVKRFuTAQ/" },
  { src: ig3am, caption: "for ur 3am scenarios", href: "https://www.instagram.com/p/CudaJxCRXln/" },
];
