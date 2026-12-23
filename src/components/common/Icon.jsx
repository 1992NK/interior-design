const paths = {
  chevron: "M6 9l6 6 6-6",
  arrow: "M7 17L17 7M8 7h9v9",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2",
  dots: "M8 8h.01M16 8h.01M8 16h.01M16 16h.01",
  close: "M6 6l12 12M18 6L6 18",
};

const Icon = ({ name, size = 18, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={name === "dots" ? 4 : 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
);

export default Icon;