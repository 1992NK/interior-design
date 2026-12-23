import Image from "next/image";
import { Outfit } from "next/font/google";
import AboutContent from "./AboutContent";
import { aboutSpacesData } from "@/data/aboutSpacesData";
import styles from "./aboutSpaces.module.css";

const outfit = Outfit({ subsets: ["latin"] });

const AboutSpaces = () => {
  const { background, watermark, image } = aboutSpacesData;

  return (
    <section className={`${styles.section} ${outfit.className} textLight`}>
      <Image src={background} alt="" fill sizes="100vw" className={styles.bg} />
      <div className={styles.overlay} />
      <span className={styles.watermark} aria-hidden="true">{watermark}</span>

      <div className="container">
        <div className={styles.grid}>
          <AboutContent data={aboutSpacesData} />
          <div className={styles.imageBox}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 992px) 100vw, 50vw"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpaces;