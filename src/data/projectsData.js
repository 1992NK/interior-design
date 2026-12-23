        const tags = ["Residential", "Single Home"];
const base = { location: "Berlin, Germany", year: "2025", tags };

export const projectsHeader = {
  badge: "Our Projects",
  titleStart: "Creative",
  highlightTop: "Projects That",
  highlightBottom: "Define",
  titleEnd: "Our Style",
  description:
    "Our portfolio showcases a diverse range of projects, from beautifully crafted residential spaces functional and stylish commercial interiors",
};

export const projects = [
  { ...base, id: 1, title: "Luxury Skyline", image: "/images/homeproject/project-1.png" },
  { ...base, id: 2, title: "Bohemian Rhapsody", image: "/images/homeproject/project-2.png" },
  { ...base, id: 3, title: "Vintage Glamour", image: "/images/homeproject/project-3.png" },
  { ...base, id: 4, title: "Urban Retreat", image: "/images/homeproject/project-4.png" },
  { ...base, id: 5, title: "Modern Interior", image: "/images/homeproject/project-5.png" },
  { ...base, id: 6, title: "Living Innovation", image: "/images/homeproject/project-6.png" },
];