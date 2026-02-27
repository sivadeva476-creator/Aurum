import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check } from "lucide-react";
import { watches } from "@/data/watches";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";

const collections = ["all", "classic", "sport", "prestige"] as const;
const priceRanges = ["all", "under-10k", "10k-20k", "over-20k"] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const Shop = () => {
  const { addToCart } = useCart();
  const [collection, setCollection] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filtered = watches.filter((w) => {
    if (collection !== "all" && w.collection !== collection) return false;
    if (priceRange === "under-10k" && w.price >= 10000) return false;
    if (priceRange === "10k-20k" && (w.price < 10000 || w.price > 20000)) return false;
    if (priceRange === "over-20k" && w.price <= 20000) return false;
    return true;
  });

  const handleAdd = (watch: typeof watches[0]) => {
    addToCart(watch);
    setAddedId(watch.id);
    toast.success("Product Successfully Added to Cart");
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-12">
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-2">Our Collection</p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold">The AURUM Collection</h1>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {collections.map((c) => (
            <Button
              key={c}
              variant={collection === c ? "default" : "outline"}
              size="sm"
              onClick={() => setCollection(c)}
              className="capitalize text-xs tracking-wider"
            >
              {c}
            </Button>
          ))}
        </motion.div>
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {priceRanges.map((p) => (
            <Button
              key={p}
              variant={priceRange === p ? "default" : "outline"}
              size="sm"
              onClick={() => setPriceRange(p)}
              className="text-xs tracking-wider"
            >
              {p === "all" ? "All Prices" : p === "under-10k" ? "Under $10K" : p === "10k-20k" ? "$10K–$20K" : "Over $20K"}
            </Button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((watch, i) => (
              <motion.div
                key={watch.id}
                layout
                custom={i}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                variants={fadeUp}
              >
                <motion.div
                  className="glass rounded-xl overflow-hidden group"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link to={`/product/${watch.id}`}>
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={watch.image}
                        alt={watch.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </Link>
                  <div className="p-5">
                    <Link to={`/product/${watch.id}`}>
                      <h3 className="font-serif text-lg mb-1 hover:text-primary transition-colors">{watch.name}</h3>
                    </Link>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{watch.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-primary font-semibold text-lg">${watch.price.toLocaleString()}</p>
                      <motion.div whileTap={{ scale: 0.9 }}>
                        <Button
                          size="sm"
                          onClick={() => handleAdd(watch)}
                          className="gap-2"
                          disabled={addedId === watch.id}
                        >
                          {addedId === watch.id ? (
                            <><Check className="h-4 w-4" /> Added</>
                          ) : (
                            <><ShoppingBag className="h-4 w-4" /> Add to Cart</>
                          )}
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No watches match your filters.</p>
        )}
      </div>
    </PageTransition>
  );
};

export default Shop;
