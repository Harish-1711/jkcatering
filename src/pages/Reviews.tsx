import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const reviews = [
  { name: "Ravi Kumar", text: "Best taste and super quality food with good service. We hired them for our daughter's wedding and every guest praised the food. Highly recommend!", rating: 5 },
  { name: "Priya Lakshmi", text: "Very tasty food with ample varieties. The biryani and South Indian meals were outstanding. Professional staff and timely service.", rating: 5 },
  { name: "Suresh M.", text: "Best price and quality catering with clean food preparation. They offered great value for our corporate event. Will definitely order again!", rating: 5 },
  { name: "Lakshmi Narayan", text: "We ordered catering for our family function. The food quality was excellent and the team was very cooperative. Good variety of vegetarian dishes.", rating: 4 },
  { name: "Arun Prasad", text: "Excellent outdoor catering service. They set up everything perfectly for our temple event. Food was hot, fresh, and delicious.", rating: 5 },
  { name: "Meena Devi", text: "The sweets and desserts were amazing. Gulab jamun and payasam were the highlight of our celebration. Great catering service!", rating: 5 },
  { name: "Karthik S.", text: "Used their buffet catering for our office annual day. Wide variety of dishes and the live counter was a huge hit among colleagues.", rating: 4 },
  { name: "Divya Raghavan", text: "Wonderful catering experience for my son's birthday party. The team was friendly, food was delicious, and everything was well organized.", rating: 5 },
  { name: "Mohamed Irfan", text: "One of the best caterers in Chennai. Authentic biryani and non-veg dishes. Reasonable pricing for the quality they deliver.", rating: 5 },
];

const Reviews = () => (
  <div>
    <section className="relative py-32 md:py-40 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">Reviews</motion.h1>
        <p className="text-cream/70 text-lg">Hear what our happy customers have to say</p>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* Rating summary */}
        <motion.div {...fadeUp} className="text-center mb-12 bg-card rounded-xl p-8 shadow-elegant max-w-md mx-auto">
          <div className="text-5xl font-display font-bold text-primary mb-2">4.7</div>
          <div className="flex gap-1 justify-center mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-6 h-6 ${i < 5 ? "text-gold fill-gold" : "text-muted"}`} />
            ))}
          </div>
          <p className="text-muted-foreground">Based on 54 reviews</p>
        </motion.div>

        <SectionHeading title="Customer Testimonials" subtitle="Real feedback from real customers" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card rounded-xl p-6 shadow-elegant hover:shadow-card-hover transition-shadow">
              <Quote className="w-8 h-8 text-gold/30 mb-3" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`w-4 h-4 ${j < r.rating ? "text-gold fill-gold" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 italic leading-relaxed">"{r.text}"</p>
              <p className="font-semibold text-sm">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Reviews;
