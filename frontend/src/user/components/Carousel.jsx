import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "./carousel.css";

const Carousel = ({ images }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  // Gérer l'index courant
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  const scrollTo = (index) => emblaApi && emblaApi.scrollTo(index);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <>
      {/* Carrousel d'images */}
      {images?.length > 0 && (
        <>
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container">
              {images.map((url, index) => (
                <div className="embla__slide" key={index}>
                  <img
                    src={url}
                    alt={`Slide ${index}`}
                    className="rounded-lg shadow w-full h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center mt-2">
            <button
              onClick={scrollPrev}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex justify-center mt-2 space-x-2">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition ${
                    index === selectedIndex
                      ? "bg-[var(--text-color)]"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                  onClick={() => scrollTo(index)}
                ></button>
              ))}
            </div>
            <button
              onClick={scrollNext}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Carousel;
