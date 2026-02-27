import { useParams, Link } from "react-router-dom";
import { watches } from "@/data/watches";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ShoppingBag, Check, Minus, Plus, ArrowLeft, Shield, Droplets, Award } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const watch = watches.find((w) => w.id === id);

  if (!watch) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-serif mb-4">Product Not Found</h1>
          <Button asChild variant="outline"><Link to="/shop">Back to Shop</Link></Button>
        </div>
      </PageTransition>
    );
  }

  const handleAdd = () => {
    addToCart(watch, quantity);
    setAdded(true);
    toast.success("Product Successfully Added to Cart");
    setTimeout(() => setAdded(false), 2000);
  };

  const specs = [
    { icon: Shield, label: "Warranty", value: watch.warranty },
    { icon: Droplets, label: "Water Resistance", value: watch.waterResistance },
    { icon: Award, label: "Movement", value: watch.movement },
  ];

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to Shop
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            className="glass rounded-2xl overflow-hidden group"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square overflow-hidden cursor-zoom-in">
              <img
                src={watch.image}
                alt={watch.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-150"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-primary uppercase tracking-[0.3em] text-xs mb-2">{watch.collection} Collection</p>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-2">{watch.name}</h1>
            <p className="text-3xl gold-text-gradient font-bold mb-6">${watch.price.toLocaleString()}</p>
            <p className="text-muted-foreground mb-6 leading-relaxed">{watch.longDescription}</p>

            {/* Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {specs.map((s) => (
                <div key={s.label} className="glass rounded-lg p-4 text-center">
                  <s.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-sm font-medium">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="glass rounded-lg p-4 mb-6">
              <p className="text-xs text-muted-foreground mb-1">Materials</p>
              <p className="text-sm">{watch.materials}</p>
              <p className="text-xs text-muted-foreground mb-1 mt-3">Case Diameter</p>
              <p className="text-sm">{watch.caseDiameter}</p>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 glass rounded-lg px-3 py-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                <Button size="lg" className="w-full gold-glow gap-2" onClick={handleAdd} disabled={added}>
                  {added ? <><Check className="h-5 w-5" /> Added to Cart</> : <><ShoppingBag className="h-5 w-5" /> Add to Cart</>}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProductDetails;
