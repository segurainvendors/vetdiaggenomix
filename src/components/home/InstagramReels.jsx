import { useRef, useState, useEffect } from "react";
import { FaInstagram, FaChevronLeft, FaChevronRight, FaPlay } from "react-icons/fa";

/* ───────────────────────────────────────────────────────────
   🔧  REEL CONFIGURATION  — Edit this array to add / remove reels.
       Each entry needs:
         • url       → full Instagram reel link
         • thumbnail → (optional) custom thumbnail image URL
         • caption   → short label shown on hover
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

/* ── helper: Instagram embed thumbnail URL ── */
const getThumbnail = (url) => {
  const id = getReelId(url);
  // Instagram oEmbed thumbnail — works for public reels
  return `https://www.instagram.com/p/${id}/media/?size=l`;
};

/* ================================================================
   COMPONENT
   ================================================================ */
const InstagramReels = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Duplicate the reels for seamless infinite marquee
  const duplicatedReels = [...REELS, ...REELS];

  /* ── auto-scroll (right-to-left marquee) ── */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animId;
    const speed = 0.8; // px per frame

    const step = () => {
      if (!isPaused && container) {
        container.scrollLeft += speed;

        // Reset scroll when we've scrolled through the first set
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
    const cardWidth = 280 + 24; // card width + gap
    container.scrollBy({ left: dir * cardWidth * 2, behavior: "smooth" });
  };

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (!container) return;
    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", updateScrollButtons, { passive: true });
    updateScrollButtons();
    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, []);

  return (
    <section
      id="instagram-testimonials"
      className="relative w-full py-16 md:py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f0c29 0%, #1a1035 40%, #24243e 100%)",
      }}
    >
      {/* ── decorative gradient blurs ── */}
      <div
        className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #833ab4 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #fd1d1d 0%, transparent 70%)",
        }}
      />

      {/* ── header ── */}
      <div className="relative z-10 text-center mb-12 px-4">
        {/* Instagram badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm font-medium tracking-wide"
          style={{
            background:
              "linear-gradient(135deg, rgba(131,58,180,0.25), rgba(253,29,29,0.25), rgba(252,176,69,0.25))",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "#e1bee7",
          }}
        >
          <FaInstagram className="text-base" />
          Instagram Reels
        </div>

        <h2
          className="text-3xl md:text-5xl font-extrabold mb-4"
          style={{
            background:
              "linear-gradient(135deg, #ffffff 30%, #e1bee7 60%, #f48fb1 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Testimonials
        </h2>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Our client testimonials with{" "}
          <span
            style={{
              background:
                "linear-gradient(90deg, #833ab4, #fd1d1d, #fcb045)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
            }}
          >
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
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full shadow-lg transition-all duration-300"
          style={{
            background: canScrollLeft
              ? "linear-gradient(135deg, #833ab4, #fd1d1d)"
              : "rgba(255,255,255,0.08)",
            color: "#fff",
            cursor: canScrollLeft ? "pointer" : "default",
            opacity: canScrollLeft ? 1 : 0.4,
            backdropFilter: "blur(12px)",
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
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full shadow-lg transition-all duration-300"
          style={{
            background: canScrollRight
              ? "linear-gradient(135deg, #833ab4, #fd1d1d)"
              : "rgba(255,255,255,0.08)",
            color: "#fff",
            cursor: canScrollRight ? "pointer" : "default",
            opacity: canScrollRight ? 1 : 0.4,
            backdropFilter: "blur(12px)",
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
            <a
              key={idx}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0"
              style={{ width: 280 }}
            >
              {/* ── reel card ── */}
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_0_40px_rgba(131,58,180,0.3)]"
                style={{
                  aspectRatio: "9/16",
                  background:
                    "linear-gradient(180deg, #1a1035 0%, #24243e 100%)",
                }}
              >
                {/* thumbnail / embed placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      background:
                        "linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)",
                    }}
                  />
                  {/* Instagram icon watermark */}
                  <FaInstagram
                    className="relative z-10 text-white/20"
                    size={72}
                  />
                </div>

                {/* play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(12px)",
                      border: "2px solid rgba(255,255,255,0.3)",
                    }}
                  >
                    <FaPlay className="text-white ml-1" size={22} />
                  </div>
                </div>

                {/* gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-32 z-10"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                  }}
                />

                {/* caption + IG link badge */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <p className="text-white text-sm font-semibold mb-2 drop-shadow-lg">
                    {reel.caption}
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(131,58,180,0.6), rgba(253,29,29,0.6))",
                        backdropFilter: "blur(8px)",
                        color: "#fff",
                      }}
                    >
                      <FaInstagram size={12} />
                      Watch on Instagram
                    </div>
                  </div>
                </div>

                {/* top-right IG badge */}
                <div className="absolute top-3 right-3 z-20">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <FaInstagram className="text-white" size={16} />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* ── bottom CTA ── */}
      <div className="relative z-10 text-center mt-10">
        <a
          href="https://www.instagram.com/vetdiaggenomix/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(131,58,180,0.4)]"
          style={{
            background:
              "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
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
