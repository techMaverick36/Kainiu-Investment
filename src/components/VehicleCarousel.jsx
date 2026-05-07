import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Carousel({
  items = [],
  renderItem,
  autoSlideInterval = 3000,
}) {
  const [curr, setCurr] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const hasMultipleItems = items.length > 1;
  const shouldAutoSlide = items.length > (isMobile ? 1 : 3);

  const prev = () =>
    setCurr((curr) => (curr === 0 ? items.length - 1 : curr - 1));
  const next = () =>
    setCurr((curr) => (curr === items.length - 1 ? 0 : curr + 1));

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
    };
    handleResize(); // check initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!shouldAutoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, [shouldAutoSlide, autoSlideInterval, isMobile]);

  if (!items.length) return null;

  const itemWidth = isMobile ? 100 : 33.3333; // 100% on mobile, 1/3 on desktop

  return (
    <div className="relative w-full overflow-hidden">
      {/* Slides Container */}
      <div
        className="flex transition-transform ease-in-out duration-700"
        style={{ transform: `translateX(-${curr * itemWidth}%)` }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex-shrink-0 ${isMobile ? "w-full" : "w-1/3"} p-2`}
          >
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
              {renderItem(item, index)}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      {hasMultipleItems && (
        <>
          <button
            onClick={prev}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 shadow-md transition"
          >
            <FaChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 shadow-md transition"
          >
            <FaChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}
