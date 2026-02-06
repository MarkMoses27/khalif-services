import React, { useState, useEffect, useCallback } from "react";
import hero1 from "../../assets/hero1.png";
import hero2 from "../../assets/hero2.png";
import hero3 from "../../assets/hero3.png";

const slides = [
  {
    id: 1,
    image: hero1,
    title: "Professional Cleaning Services",
    description:
      "Reliable cleaning services for homes and businesses. Housekeeping, sanitization, and deep cleaning handled by experts.",
  },
  {
    id: 2,
    image: hero2,
    title: "Experienced Stewards & Housekeeping Staff",
    description:
      "Trained stewards, housemaids, and tea boys to take care of your hospitality and day-to-day household needs.",
  },
  {
    id: 3,
    image: hero3,
    title: "Building Maintenance Services",
    description:
      "Comprehensive maintenance services including repairs, general upkeep, and building management for businesses and homes.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Preload images on component mount
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
      img.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [slide.id]: true }));
      };
    });
  }, []);

  // Auto-play timer with pause functionality
  useEffect(() => {
    if (isPaused) return;

    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = (elapsed / 5000) * 100;
      setProgress(Math.min(newProgress, 100));

      if (elapsed >= 5000) {
        setCurrent((prev) => (prev + 1) % slides.length);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [current, isPaused]);

  // Reset progress when slide changes
  useEffect(() => {
    setProgress(0);
  }, [current]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "Home") goToSlide(0);
      if (e.key === "End") goToSlide(slides.length - 1);
      if (e.key === " ") setIsPaused((prev) => !prev); // Space to pause/resume
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  // Touch swipe handlers
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Contact button navigation: scroll to #contact if present, else navigate to /contact
  const handleContactClick = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // fallback to a dedicated contact route
      window.location.href = "/contact";
    }
  };

  return (
    <section
      className="relative w-full h-[80vh] md:h-screen overflow-hidden"
      aria-label="Image carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 z-30">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={index !== current}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              !loadedImages[slide.id] ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => handleImageLoad(slide.id)}
            loading={index === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-20 text-white z-20 max-w-4xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight drop-shadow-lg animate-fadeInUp">
          {slides[current].title}
        </h1>
        <p className="mb-8 text-base md:text-lg lg:text-xl drop-shadow-md animate-fadeInUp animation-delay-150">
          {slides[current].description}
        </p>

        {/* Contact Us button with improved hover/focus and navigation */}
        <button
          onClick={handleContactClick}
          aria-label="Contact us — go to contact page"
          className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-full text-white font-semibold text-base md:text-lg shadow-lg transition-transform duration-200 transform hover:scale-105 active:scale-100 focus:outline-none focus:ring-4 focus:ring-primary/40 hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-primary/40"
        >
          <span>Contact Us</span>
          <svg
            className="w-5 h-5 transform transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* Pagination dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current ? "bg-white w-8" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? "true" : "false"}
          />
        ))}
      </div>

      {/* Pause/Play indicator */}
      <div className="absolute top-4 right-4 z-20 hidden md:block">
        <button
          onClick={() => setIsPaused((prev) => !prev)}
          className="p-2 bg-black/30 hover:bg-black/50 rounded-full text-white transition-all duration-300 backdrop-blur-sm"
          aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
        >
          {isPaused ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Loading indicator for images */}
      {!loadedImages[slides[current].id] && (
        <div className="absolute inset-0 flex items-center justify-center z-30">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      )}
    </section>
  );
}
