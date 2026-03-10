import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

import heroBg from "@/assets/hero-catering.jpg";
import weddingImg from "@/assets/wedding-catering.jpg";
import corporateImg from "@/assets/corporate-catering.jpg";
import birthdayImg from "@/assets/birthday-catering.jpg";
import outdoorImg from "@/assets/outdoor-catering.jpg";
import buffetImg from "@/assets/buffet-catering.jpg";
import southIndianImg from "@/assets/south-indian-meals.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import vegImg from "@/assets/vegetarian-dishes.jpg";
import nonVegImg from "@/assets/non-veg-dishes.jpg";
import sweetsImg from "@/assets/sweets-desserts.jpg";
import liveCounterImg from "@/assets/live-counter.jpg";
import galleryWeddingImg from "@/assets/gallery-wedding.jpg";
import aboutTeamImg from "@/assets/about-team.jpg";

const images = [
  { src: galleryWeddingImg, alt: "Traditional wedding feast" },
  { src: weddingImg, alt: "Wedding catering setup" },
  { src: buffetImg, alt: "Grand buffet arrangement" },
  { src: heroBg, alt: "Catering spread" },
  { src: southIndianImg, alt: "South Indian meals" },
  { src: biryaniImg, alt: "Biryani varieties" },
  { src: outdoorImg, alt: "Outdoor catering" },
  { src: corporateImg, alt: "Corporate event catering" },
  { src: birthdayImg, alt: "Birthday celebrations" },
  { src: vegImg, alt: "Vegetarian dishes" },
  { src: nonVegImg, alt: "Non-vegetarian feast" },
  { src: sweetsImg, alt: "Sweets and desserts" },
  { src: liveCounterImg, alt: "Live cooking counter" },
  { src: aboutTeamImg, alt: "Our catering team" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div>
      <section className="relative py-32 md:py-40 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">Gallery</motion.h1>
          <p className="text-cream/70 text-lg">A glimpse of our catering events and food presentations</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Work" subtitle="Browse through our collection of catering events and food setups." />
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="break-inside-avoid cursor-pointer group"
                onClick={() => setSelected(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full rounded-lg shadow-elegant group-hover:shadow-card-hover transition-shadow duration-300"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brown/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-cream/80 hover:text-cream z-10"
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
