import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import weddingImg from "@/assets/wedding-catering.jpg";
import corporateImg from "@/assets/corporate-catering.jpg";
import birthdayImg from "@/assets/birthday-catering.jpg";
import outdoorImg from "@/assets/outdoor-catering.jpg";
import buffetImg from "@/assets/buffet-catering.jpg";
import heroBg from "@/assets/hero-catering.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const services = [
  { img: weddingImg, title: "Wedding Catering", desc: "Make your special day unforgettable with our grand wedding catering. We offer traditional South Indian banana leaf meals, elaborate multi-cuisine buffets, and customized menus to suit every taste and budget." },
  { img: corporateImg, title: "Corporate Event Catering", desc: "Professional catering solutions for corporate meetings, conferences, seminars, and office celebrations. We deliver punctual, hygienic, and delicious food that impresses your guests." },
  { img: birthdayImg, title: "Birthday & Family Functions", desc: "Celebrate birthdays, anniversaries, and family get-togethers with our specially curated menus. From kids' favorites to traditional feasts, we make every celebration special." },
  { img: outdoorImg, title: "Outdoor Catering", desc: "Whether it's a garden party, temple event, or community gathering, our outdoor catering service provides complete setup including food, serving equipment, and professional staff." },
  { img: buffetImg, title: "Buffet Catering", desc: "Our elaborate buffet setups feature a wide variety of starters, main courses, desserts, and live counters. Perfect for large gatherings where guests can enjoy unlimited food choices." },
];

const Services = () => (
  <div>
    <section className="relative py-32 md:py-40">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Catering services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero opacity-85" />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">Our Services</motion.h1>
        <p className="text-cream/70 text-lg max-w-xl mx-auto">Complete catering solutions for every occasion</p>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="What We Offer" subtitle="From intimate dinners to grand celebrations, we have you covered." />
        <div className="space-y-12">
          {services.map((s, i) => (
            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}
              className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <img src={s.img} alt={s.title} className="rounded-xl shadow-elegant w-full aspect-[4/3] object-cover" loading="lazy" />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <Button asChild className="bg-primary hover:bg-red-light text-primary-foreground">
                  <Link to="/contact">Enquire Now</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;
