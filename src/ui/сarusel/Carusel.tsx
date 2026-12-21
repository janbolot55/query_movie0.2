import { useState, useEffect } from "react";
import type { FC, ReactNode } from "react"; // ✅ Type-only import

import scss from "./Carousel.module.scss";

interface CarouselProps {
  children: ReactNode[];
  interval?: number;
}

const Carousel: FC<CarouselProps> = ({ children, interval = 5000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % children.length);
    }, interval);

    return () => clearInterval(timer);
  }, [children.length, interval]);

  return (
    <div className={scss.carouselWrapper}>
      <div className={scss.carouselInner}>
        {children.map((child, index) => (
          <div
            key={index}
            className={`${scss.carouselItem} ${
              index === activeIndex ? scss.active : ""
            }`}
          >
            {child}
          </div>
        ))}
      </div>

      <div className={scss.dots}>
        {children.map((_, idx) => (
          <span
            key={idx}
            className={idx === activeIndex ? scss.active : ""}
            onClick={() => setActiveIndex(idx)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
