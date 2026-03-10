import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ChefHat, Users, Utensils, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-catering.jpg";
import weddingImg from "@/assets/wedding-catering.jpg";
import corporateImg from "@/assets/corporate-catering.jpg";
import buffetImg from "@/assets/buffet-catering.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import sweetsImg from "@/assets/sweets-desserts.jpg";
import southIndianImg from "@/assets/south-indian-meals.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const highlights = [
  { icon: ChefHat, title: "Expert Chefs", desc: "Experienced culinary team crafting authentic flavors" },
  { icon: Utensils, title: "200+ Dishes", desc: "Wide variety of South Indian & North Indian cuisines" },
  { icon: Users, title: "1000+ Events", desc: "Successfully catered weddings and corporate events" },
  { icon: Award, title: "Premium Quality", desc: "Fresh ingredients with strict hygiene standards" },
];

const services = [
  { img: weddingImg, title: "Wedding Catering", desc: "Grand wedding feasts with traditional & modern menus" },
  { img: corporateImg, title: "Corporate Events", desc: "Professional catering for meetings and conferences" },
  { img: buffetImg, title: "Buffet Catering", desc: "Lavish buffet setups with wide food variety" },
];

const foodPreviews = [
  { img: southIndianImg, title: "South Indian Meals" },
  { img: biryaniImg, title: "Biryani Varieties" },
  { img: sweetsImg, title: "Sweets & Desserts" },
];

const reviews = [
  { name: "Ravi Kumar", text: "Best taste and super quality food with good service. Highly recommend for weddings!", rating: 5 },
  { name: "Priya Lakshmi", text: "Very tasty food with ample varieties. Our guests loved every dish.", rating: 5 },
  { name: "Suresh M.", text: "Best price and quality catering with clean food preparation. Will order again!", rating: 4 },
];

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Premium catering spread" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-4 h-4 text-gold fill-gold" />
              <span className="text-gold text-sm font-medium">4.7 Stars · 54 Reviews</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
              Premium Catering<br />Services in <span className="text-gradient-gold">Chennai</span>
            </h1>
            <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Serving delicious, hygienic food for weddings, corporate events, and family functions with love and tradition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-red-light text-primary-foreground px-8 py-6 text-base font-semibold rounded-md">
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button asChild variant="outline" className="border-gold text-gold hover:bg-gold/10 px-8 py-6 text-base font-semibold rounded-md">
                <Link to="/contact">Book Catering</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 md:py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-lg p-6 text-center shadow-elegant hover:shadow-card-hover transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Services" subtitle="From intimate gatherings to grand celebrations, we cater to all occasions." />
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group rounded-xl overflow-hidden shadow-elegant hover:shadow-card-hover transition-all">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5 bg-card">
                  <h3 className="font-display text-xl font-semibold mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5">
              <Link to="/services" className="flex items-center gap-2">View All Services <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Food Preview */}
      <section className="py-16 md:py-20 bg-brown">
        <div className="container mx-auto px-4">
          <SectionHeading light title="Our Specialties" subtitle="Explore our wide range of authentic Indian cuisines prepared by expert chefs." />
          <div className="grid md:grid-cols-3 gap-6">
            {foodPreviews.map((f, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer">
                <img src={f.img} alt={f.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-xl font-semibold text-cream">{f.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild className="bg-gold hover:bg-gold-light text-brown font-semibold px-8">
              <Link to="/menu">Explore Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <SectionHeading title="What Our Clients Say" subtitle="Trusted by thousands of happy customers across Chennai." />
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-card rounded-xl p-6 shadow-elegant">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < r.rating ? "text-gold fill-gold" : "text-muted"}`} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{r.text}"</p>
                <p className="font-semibold text-sm">{r.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Plan Your Event?</h2>
            <p className="text-primary-foreground/80 text-lg mb-6 max-w-xl mx-auto">
              Contact us today for a customized catering package that suits your budget and taste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-gold hover:bg-gold-light text-brown font-semibold px-8 py-6 text-base">
                <Link to="/contact">Get a Quote</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-base">
                <a href="tel:+919840045414">Call: 98400 45414</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
