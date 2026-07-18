import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const BASE_URL = import.meta.env.VITE_BASE_URL_ADMIN;

const Milestones = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    const fetchMilestones = async () => {
      try {
        const response = await fetch(`${BASE_URL}/upload/milestones`);
        console.log(response)
        const result = await response.json();
        if (response.ok && result.data) {
          // Only pull the image url + id out of each record -- title,
          // description, and metric are intentionally ignored here.
          const onlyImages = result.data.map((m) => ({
            id: m._id,
            url: m.url,
          }));
          setImages(onlyImages);
        }
      } catch (err) {
        console.error("Failed to load milestones:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMilestones();
  }, []);
 

  return (
    <>
    <Navbar/>
     <section className="relative w-full pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-white min-h-screen" 
     style={{ backgroundImage: 'url("/src/assets/hero-sections-contact/contactsectionbgc-1.png")' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl"><span style={{color:"#b50b0b"}}>Our </span>Milestones</h1>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 py-16 text-center">
            <p className="text-sm text-gray-400">No milestones available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img) => (
              <button
                key={img.id}
                onClick={() => setViewer(img.url)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100"
              >
                <img
                  src={img.url}
                  alt="Milestone"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {viewer && (
        <div
          onClick={() => setViewer(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <button
            onClick={() => setViewer(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={viewer}
            alt="Milestone"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </section>
    <Footer/>
    </>
   
  );
};

export default Milestones;