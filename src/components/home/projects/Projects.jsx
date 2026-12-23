import ProjectsHeader from "./ProjectsHeader";
import ProjectsSlider from "./ProjectsSlider";
import { projects, projectsHeader } from "@/data/projectsData";
import styles from "./projects.module.css";

const Projects = () => (
  <section className={styles.section}>
    <ProjectsHeader {...projectsHeader} />
    <ProjectsSlider items={projects} />
  </section>
);

export default Projects;