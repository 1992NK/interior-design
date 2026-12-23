import { useState } from "react";
import Image from "next/image";
import styles from "./serviceImage.module.css";

const SIZES = "(max-width: 992px) 100vw, 50vw";

const ServiceImage = ({ services, activeIndex }) => {
  const [layers, setLayers] = useState([{ key: 0, index: activeIndex }]);
  const lastLayer = layers[layers.length - 1];

  if (lastLayer.index !== activeIndex) {
    setLayers([...layers.slice(-4), { key: lastLayer.key + 1, index: activeIndex }]);
  }

  return (
    <div className={styles.wrapper}>
      {services.map((service) => (
        <Image
          key={service.id}
          src={service.image}
          alt=""
          fill
          sizes={SIZES}
          loading="eager"
          className={styles.preload}
        />
      ))}

      {layers.map((layer) => (
        <div
          key={layer.key}
          className={`${styles.layer} ${layer.key > 0 ? styles.animate : ""}`}
        >
          <div className={styles.slide}>
            <Image
              src={services[layer.index].image}
              alt={services[layer.index].name}
              fill
              sizes={SIZES}
              className={styles.image}
            />
          </div>
        </div>
      ))}

      <div className={styles.caption}>
        <p key={activeIndex} className={`${styles.text} svc-white`}>
          {services[activeIndex].text}
        </p>
      </div>
    </div>
  );
};

export default ServiceImage;