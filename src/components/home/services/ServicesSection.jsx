"use client";

import { useState } from "react";
import { services, servicesHeader } from "@/data/servicesData";
import ServicesHeader from "./ServicesHeader";
import ServiceImage from "./ServiceImage";
import ServiceItem from "./ServiceItem";
import styles from "./servicesSection.module.css";

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.section}>
      <div className="container">
        <ServicesHeader {...servicesHeader} />

        <div className={styles.content}>
          <ServiceImage services={services} activeIndex={activeIndex} />

          <ul className={styles.list}>
            {services.map((service, index) => (
              <ServiceItem
                key={service.id}
                id={service.id}
                name={service.name}
                isActive={index === activeIndex}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;