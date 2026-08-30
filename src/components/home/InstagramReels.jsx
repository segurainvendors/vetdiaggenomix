import { useRef, useState, useEffect, useCallback } from "react";
import {
  FaInstagram,
  FaChevronLeft,
  FaChevronRight,
  FaVolumeMute,
  FaVolumeUp,
} from "react-icons/fa";

/* ───────────────────────────────────────────────────────────
   🔧  REEL CONFIGURATION  — Edit this array to add / remove reels.
       Each entry needs:
         • url       → full Instagram reel link
         • caption   → short label shown on the card
   ─────────────────────────────────────────────────────────── */
const REELS = [
  {
    url: "https://www.instagram.com/reel/DVNf8aIjn6y/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #1",
  },
  {
    url: "https://www.instagram.com/reel/DVSrE49CmNU/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #2",
  },
  {
    url: "https://www.instagram.com/reel/DVUIm8kk-_Q/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #3",
  },
  {
    url: "https://www.instagram.com/reel/DVV2Bm4ih2d/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #4",
  },
  {
    url: "https://www.instagram.com/reel/DVZKAfpDoD7/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #5",
  },
  {
    url: "https://www.instagram.com/reel/DVkmuZQihfF/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #6",
  },
  {
    url: "https://www.instagram.com/reel/DV1V2FRihA3/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #7",
  },
  {
    url: "https://www.instagram.com/reel/DWj7x9uz3jr/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
    caption: "Client Testimonial #8",
  },
];

/* ── helper: extract the reel shortcode from a URL ── */
const getReelId = (url) => {
  const match = url.match(/\/reel\/([^/?]+)/);
  return match ? match[1] : "";
};

/* ── helper: build an embed URL for the reel ── */
const getEmbedUrl = (url) => {
  const id = getReelId(url);
  // Instagram embed URL — autoplay is controlled via the embed itself
  return `https://www.instagram.com/reel/${id}/embed/`;
};

/* ================================================================
   REEL CARD — each reel is an embedded Instagram iframe
   ================================================================ */
const ReelCard = ({ reel, index }) => {
  const embedUrl = getEmbedUrl(reel.url);

  return (
    <div
      className="flex-shrink-0 group"
      style={{ width: 280 }}
    >
      <div
        className="relative rounded-2xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
        style={{
          aspectRatio: "9/16",
          background: "#f5f5f5",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)",
        }}
      >
        {/* Instagram embed iframe */}
        <iframe
          src={embedUrl}
          title={reel.caption}
          frameBorder="0"
          allowFullScreen
          allow="autoplay; encrypted-media"
          loading={index < 4 ? "eager" : "lazy"}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
          }}
        />

        {/* Click-through overlay to Instagram */}
        <a
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-30"
          aria-label={`Watch ${reel.caption} on Instagram`}
          style={{ background: "transparent" }}
        />

        {/* Bottom gradient + caption */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
            padding: "48px 16px 16px",
          }}
        >
          <p className="text-white text-sm font-semibold drop-shadow-lg">
            {reel.caption}
          </p>
          <div className="flex items-center gap-1.5 mt-2">
            <FaInstagram className="text-white" size={12} />
            <span className="text-white/80 text-xs font-medium">
              Watch on Instagram
            </span>
          </div>
        </div>

        {/* Top-right Instagram badge */}
        <div className="absolute top-3 right-3 z-20 pointer-events-none">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "rgba(181,11,11,0.85)",
              backdropFilter: "blur(8px)",
            }}
          >
            <FaInstagram className="text-white" size={14} />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
const InstagramReels = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Duplicate for infinite marquee
  const duplicatedReels = [...REELS, ...REELS];

  /* ── auto-scroll (right-to-left marquee) ── */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animId;
    const speed = 0.6; // px per frame

    const step = () => {
      if (!isPaused && container) {
        container.scrollLeft += speed;
        const halfScroll = container.scrollWidth / 2;
        if (container.scrollLeft >= halfScroll) {
          container.scrollLeft = 0;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  /* ── manual nav ── */
  const scroll = (dir) => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = 280 + 24;
    container.scrollBy({ left: dir * cardWidth * 2, behavior: "smooth" });
  };

  const updateScrollButtons = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", updateScrollButtons, { passive: true });
    updateScrollButtons();
    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, [updateScrollButtons]);

  return (
    <section
      id="instagram-testimonials"
      className="relative w-full py-16 md:py-24 overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      {/* ── header ── */}
      <div className="relative z-10 text-center mb-12 px-4">
        {/* Instagram badge */}
        <div
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5 text-sm font-semibold tracking-wide"
          style={{
            background: "linear-gradient(135deg, #b50b0b, #d4342a)",
            color: "#fff",
          }}
        >
          <FaInstagram className="text-base" />
          Instagram Reels
        </div>

        <h2
          className="text-3xl md:text-5xl font-extrabold mb-4"
          style={{ color: "#1a1a1a" }}
        >
          Testimonials
        </h2>
        <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Our client testimonials with{" "}
          <span style={{ color: "#b50b0b", fontWeight: 700 }}>
            VetDiagGenomix
          </span>
        </p>
      </div>

      {/* ── navigation arrows ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* left arrow */}
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: canScrollLeft ? "#b50b0b" : "#e5e5e5",
            color: canScrollLeft ? "#fff" : "#999",
            cursor: canScrollLeft ? "pointer" : "default",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <FaChevronLeft size={16} />
        </button>

        {/* right arrow */}
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: canScrollRight ? "#b50b0b" : "#e5e5e5",
            color: canScrollRight ? "#fff" : "#999",
            cursor: canScrollRight ? "pointer" : "default",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <FaChevronRight size={16} />
        </button>

        {/* ── scrolling reel strip ── */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {duplicatedReels.map((reel, idx) => (
            <ReelCard key={idx} reel={reel} index={idx} />
          ))}
        </div>
      </div>

      {/* ── bottom CTA ── */}
      <div className="relative z-10 text-center mt-10">
        <a
          href="https://www.instagram.com/vetdiaggenomix/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105"
          style={{
            background: "#b50b0b",
            boxShadow: "0 4px 20px rgba(181,11,11,0.3)",
          }}
        >
          <FaInstagram size={18} />
          Follow us on Instagram
        </a>
      </div>

      {/* ── hide scrollbar ── */}
      <style>{`
        #instagram-testimonials div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default InstagramReels;
