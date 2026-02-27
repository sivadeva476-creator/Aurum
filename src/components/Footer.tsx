import { Link } from "react-router-dom";
import { Watch, Instagram, Twitter, Facebook } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Watch className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold font-serif gold-text-gradient">AURUM</span>
          </Link>
          <p className="text-muted-foreground text-sm">Timeless precision. Infinite luxury. Crafted for those who demand the extraordinary.</p>
        </div>
        <div>
          <h4 className="font-serif text-primary mb-3 text-sm uppercase tracking-widest">Navigation</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
            <Link to="/cart" className="text-muted-foreground hover:text-primary transition-colors">Cart</Link>
            <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-serif text-primary mb-3 text-sm uppercase tracking-widest">Collections</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">Classic</Link>
            <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">Sport</Link>
            <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">Prestige</Link>
          </div>
        </div>
        <div>
          <h4 className="font-serif text-primary mb-3 text-sm uppercase tracking-widest">Follow Us</h4>
          <div className="flex gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 mt-8 pt-6 text-center text-xs text-muted-foreground">
        © 2026 AURUM Watches. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
