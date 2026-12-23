export const headerData = {
  logo: { src: "/images/logo.png", alt: "Antra" },
  phone: { label: "Call Us Phone", number: "(+480) 123 678 900", href: "tel:+480123678900" },
  cta: { label: "Get In Touch", href: "/contact" },
  menu: [
    { label: "Home", href: "/", children: [{ label: "Home One", href: "/" }, { label: "Home Two", href: "/home-two" }] },
    { label: "Services", href: "/services", children: [{ label: "All Services", href: "/services" }] },
    { label: "Portfolio", href: "/portfolio", children: [{ label: "All Projects", href: "/portfolio" }] },
    { label: "Pages", href: "/about", children: [{ label: "About Us", href: "/about" }, { label: "Team", href: "/team" }] },
    { label: "Blog", href: "/blog", children: [{ label: "Latest Posts", href: "/blog" }] },
    { label: "Contact", href: "/contact" },
  ],
};