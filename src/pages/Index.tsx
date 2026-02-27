import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Globe, Award, Users } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import heroImage from "@/assets/hero-watch.jpg";
import { watches } from "@/data/watches";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stats = [
  { icon: Award, value: "125+", label: "Years of Craftsmanship" },
  { icon: Users, value: "50K+", label: "Happy Clients" },
  { icon: Globe, value: "80+", label: "Countries Worldwide" },
];

const testimonials = [
  { name: "James Harrington", text: "The Royal Chronograph is the finest timepiece I've ever owned. The craftsmanship is simply extraordinary.", rating: 5 },
  { name: "Elena Marchetti", text: "AURUM watches are more than accessories — they are heirlooms. I purchased the Rosé Heritage and it takes my breath away.", rating: 5 },
  { name: "David Chen", text: "The Oceanic Explorer has been with me on every dive. Reliable, beautiful, and built to last a lifetime.", rating: 5 },
];

const Index = () => {
  const featured = watches.slice(0, 3);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden luxury-gradient-bg">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxury watch" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.p
              className="text-primary uppercase tracking-[0.3em] text-sm mb-4 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              AURUM Watches
            </motion.p>
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Timeless Precision.{" "}
              <span className="gold-text-gradient">Infinite Luxury.</span>
            </motion.h1>
            <motion.p
              className="text-lg text-muted-foreground mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Discover Swiss-crafted masterpieces that transcend time. Each AURUM watch is a testament to over a century of uncompromising excellence.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button asChild size="lg" className="gold-glow text-base px-8">
                <Link to="/shop">Shop Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8 border-primary/30 hover:border-primary">
                <Link to="/shop">Explore Collection</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container mx-auto px-4 py-20">
        <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={fadeUp} custom={0} className="text-primary uppercase tracking-[0.3em] text-sm mb-2">Curated Selection</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-serif font-bold">Featured Timepieces</motion.h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((watch, i) => (
            <motion.div
              key={watch.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link to={`/product/${watch.id}`}>
                <motion.div
                  className="glass rounded-xl overflow-hidden group cursor-pointer"
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={watch.image}
                      alt={watch.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl mb-1">{watch.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{watch.description}</p>
                    <p className="text-primary font-semibold text-lg">${watch.price.toLocaleString()}</p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 py-16 glass">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="text-3xl sm:text-4xl font-serif font-bold gold-text-gradient">{stat.value}</p>
                <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={fadeUp} custom={0} className="text-primary uppercase tracking-[0.3em] text-sm mb-2">Client Stories</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-serif font-bold">What Our Clients Say</motion.h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="glass rounded-xl p-6"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
              <p className="text-sm font-semibold">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default Index;
