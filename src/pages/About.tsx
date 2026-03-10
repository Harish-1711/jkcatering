import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import aboutTeam from "@/assets/about-team.jpg";
import galleryWedding from "@/assets/gallery-wedding.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const values = [
  { icon: Heart, title: "Passion for Food", desc: "Every dish is prepared with love, using authentic recipes passed down through generations." },
  { icon: Shield, title: "Hygiene First", desc: "We maintain the highest standards of cleanliness in food preparation and service." },
  { icon: Award, title: "Quality Ingredients", desc: "Only the freshest, premium ingredients are used to ensure exceptional taste." },
  { icon: Users, title: "Customer Satisfaction", desc: "Your happiness is our priority. We go above and beyond for every event." },
];

const About = () => (
  <div>
    <section className="relative py-32 md:py-40 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">About Us</motion.h1>
        <p className="text-cream/70 text-lg max-w-xl mx-auto">Delivering exceptional catering experiences in Chennai since years</p>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp}>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Chennai's Trusted <span className="text-primary">Catering Partner</span>
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              New JK Caterers And Contractors has been serving the people of Chennai with premium catering services for weddings, corporate events, birthday parties, and family functions. Located in the heart of Thousand Lights, we have built a reputation for delicious food, impeccable service, and attention to detail.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Our team of experienced chefs specializes in both South Indian and North Indian cuisines, offering a wide variety of vegetarian and non-vegetarian dishes. From traditional banana leaf meals to elaborate buffet setups, we cater to all tastes and preferences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a 4.7-star rating from 54+ reviews, our commitment to quality, hygiene, and customer satisfaction speaks for itself.
            </p>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
            <img src={aboutTeam} alt="Our catering team at work" className="rounded-xl shadow-elegant w-full" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <SectionHeading title="Our Core Values" subtitle="What makes us the preferred choice for catering in Chennai" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 text-center shadow-elegant hover:shadow-card-hover transition-shadow">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <v.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp}>
            <img src={galleryWedding} alt="Wedding catering event" className="rounded-xl shadow-elegant w-full" loading="lazy" />
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
            <h2 className="font-display text-3xl font-bold mb-6">Experience That <span className="text-primary">Matters</span></h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Over the years, we have successfully catered for over 1000+ events across Chennai, ranging from intimate family gatherings to grand wedding receptions with thousands of guests.</p>
              <p>Our dedicated team ensures every detail is taken care of — from menu planning and food preparation to table setup and service. We work closely with our clients to customize menus that suit their budget and preferences.</p>
              <p>Whether it's a traditional South Indian wedding feast or a modern corporate lunch, New JK Caterers delivers a memorable dining experience every time.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
