import Image from "next/image";
import SectionIntro from "./SectionIntro";
import ServiceCard from "./ServiceCard";
import { intro, services } from "@/data/whoWeAreData";
import styles from "./WhoWeAre.module.css";

const WhoWeAre = () => {
  return (
    <section className={styles.section}>
      <Image
        src="/images/whoWeAre/building.png"
        alt=""
        width={800}
        height={650}
        className={styles.background}
      />

      <div className={`container ${styles.content}`}>
        <SectionIntro {...intro} />

        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;