import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import southIndianImg from "@/assets/south-indian-meals.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import vegImg from "@/assets/vegetarian-dishes.jpg";
import nonVegImg from "@/assets/non-veg-dishes.jpg";
import sweetsImg from "@/assets/sweets-desserts.jpg";
import liveCounterImg from "@/assets/live-counter.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const categories = [
  { img: southIndianImg, title: "South Indian Meals", desc: "Traditional banana leaf meals with sambar, rasam, curries, papad, pickles, and payasam. Authentic Tamil Nadu flavors." },
  { img: biryaniImg, title: "Biryani Varieties", desc: "Fragrant Hyderabadi, Chennai-style, and Ambur biryanis with tender meat, aromatic spices, and saffron rice." },
  { img: vegImg, title: "Vegetarian Dishes", desc: "Paneer butter masala, dal makhani, aloo gobi, palak paneer, and many more rich vegetarian curries." },
  { img: nonVegImg, title: "Non-Vegetarian Dishes", desc: "Chicken tikka, mutton curry, fish fry, prawn masala, and a variety of kebabs and tandoori items." },
  { img: sweetsImg, title: "Sweets & Desserts", desc: "Gulab jamun, jalebi, rasmalai, kheer, ladoo, mysore pak, and a variety of traditional Indian sweets." },
  { img: liveCounterImg, title: "Live Counters", desc: "Interactive dosa station, pasta counter, chaat counter, and freshly prepared items right in front of your guests." },
];

const MenuPage = () => (
  <div>
    <section className="relative py-32 md:py-40 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">Our Menu</motion.h1>
        <p className="text-cream/70 text-lg max-w-xl mx-auto">Explore our wide range of delicious food categories</p>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Food Categories" subtitle="We offer an extensive menu with authentic Indian cuisines for every palate." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-xl overflow-hidden shadow-elegant hover:shadow-card-hover transition-all bg-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 bg-card rounded-xl p-8 shadow-elegant">
          <h3 className="font-display text-2xl font-bold mb-3">Want a Customized Menu?</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Contact us to discuss your specific requirements. We can customize menus based on your event, budget, and dietary preferences.</p>
          <Button asChild className="bg-primary hover:bg-red-light text-primary-foreground px-8">
            <Link to="/contact">Request Custom Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  </div>
);

export default MenuPage;
