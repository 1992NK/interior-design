"use client";
import ProjectCard from "./ProjectCard";
import useCarousel from "./useCarousel";
import styles from "./projectsSlider.module.css";

const offsets = [-3, -2, -1, 0, 1, 2, 3];

const ProjectsSlider = ({ items }) => {
  const { active, handlers } = useCarousel();
  const total = items.length;

  return (
    <div className={styles.slider} {...handlers}>
      {offsets.map((offset) => {
        const position = active + offset;
        const item = items[((position % total) + total) % total];
        const lowered = Math.abs(position % 2) === 1;

        return (
          <div
            key={position}
            className={styles.slide}
            style={{ "--offset": offset, "--lowered": lowered ? 1 : 0 }}
          >
            <ProjectCard {...item} />
          </div>
        );
      })}
    </div>
  );
};

export default ProjectsSlider;