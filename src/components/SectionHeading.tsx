import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading = ({ title, subtitle, light }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="text-center mb-10 md:mb-14"
  >
    <h2 className={`font-display text-3xl md:text-4xl font-bold mb-3 ${light ? "text-cream" : "text-foreground"}`}>
      {title}
    </h2>
    <div className="w-20 h-1 bg-gradient-gold mx-auto rounded-full mb-4" />
    {subtitle && (
      <p className={`text-base md:text-lg max-w-2xl mx-auto ${light ? "text-cream/70" : "text-muted-foreground"}`}>
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
