import Image from "next/image";
import { floorPlan } from "@/data/processData";
import styles from "./floorPlan.module.css";

const FloorPlan = () => (
  <div className={styles.wrapper}>
    <Image
      src={floorPlan.src}
      alt={floorPlan.alt}
      width={floorPlan.width}
      height={floorPlan.height}
      className={styles.image}
    />
  </div>
);

export default FloorPlan;