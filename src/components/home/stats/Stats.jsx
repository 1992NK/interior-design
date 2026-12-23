import StatCard from "./StatCard";
import { statsData } from "@/data/statsData";
import styles from "./stats.module.css";

const Stats = () => {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {statsData.map((item) => (
            <StatCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;