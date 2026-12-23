export const processHeader = {
  watermark: "antra",
  badge: "How It Works",
  title: [
    { text: "Description " },
    { text: "Architecture Process", highlight: true },
    { text: " For Exceptional Results." },
  ],
  description: [
    "Our process is alive - adapting, refining, and growing with your vision. Always.",
    "Like artists with a blank canvas, we transform rooms into living works of art.",
  ],
};

export const floorPlan = {
  src: "/images/homeprocess/floor-plan.png",
  alt: "3D floor plan of an apartment",
  width: 996,
  height: 540,
};

export const processSteps = [
  { id: "01", title: "Initial Consultation", image: "/images/homeprocess/step-1.png" },
  { id: "02", title: "Design & Planning", image: "/images/homeprocess/step-2.png" },
  { id: "03", title: "Implementation", image: "/images/homeprocess/step-3.png" },
  { id: "04", title: "Project Handover", image: "/images/homeprocess/step-4.png" },
].map((step) => ({
  ...step,
  text: "We begin by understanding your vision, goals, and needs, followed Antra.",
}));

export const processFooter = {
  text: "We’ve been working hard to impress you.",
  linkText: "Start your’s today",
  href: "/contact",
};