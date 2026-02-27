import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import PageTransition from "@/components/PageTransition";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    setOrdered(true);
    clearCart();
  };

  if (ordered) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-20 text-center max-w-lg">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
            <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
          </motion.div>
          <motion.h1 className="text-3xl font-serif font-bold mb-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Order Submitted Successfully!
          </motion.h1>
          <motion.p className="text-muted-foreground mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Thank you for choosing AURUM. Your timepiece will be on its way shortly.
          </motion.p>
          <Button asChild size="lg" className="gold-glow">
            <Link to="/shop">Continue Shopping <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </PageTransition>
    );
  }

  if (items.length === 0) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-20 text-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-serif mb-3">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">Discover our exquisite collection of luxury timepieces.</p>
          <Button asChild size="lg"><Link to="/shop">Browse Collection</Link></Button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.h1
          className="text-3xl sm:text-4xl font-serif font-bold mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Cart
        </motion.h1>

        <div className="space-y-4 mb-8">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.watch.id}
                className="glass rounded-xl p-4 flex gap-4 items-center"
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
              >
                <Link to={`/product/${item.watch.id}`}>
                  <img src={item.watch.image} alt={item.watch.name} className="w-20 h-20 rounded-lg object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.watch.id}`} className="font-serif hover:text-primary transition-colors">{item.watch.name}</Link>
                  <p className="text-primary font-semibold">${item.watch.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.watch.id, item.quantity - 1)}>
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-6 text-center text-sm">{item.quantity}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.watch.id, item.quantity + 1)}>
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                <p className="font-semibold w-24 text-right">${(item.watch.price * item.quantity).toLocaleString()}</p>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeFromCart(item.watch.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          className="glass rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <span className="text-lg font-serif">Total</span>
            <span className="text-2xl font-bold gold-text-gradient">${totalPrice.toLocaleString()}</span>
          </div>
          <motion.div whileTap={{ scale: 0.98 }}>
            <Button size="lg" className="w-full gold-glow text-base" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Cart;
