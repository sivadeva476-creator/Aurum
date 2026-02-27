import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send, CheckCircle, MapPin, Phone, Building2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    toast.success("Thank you for contacting us. We will get back to you shortly.");
  };

  if (submitted) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-20 text-center max-w-lg">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
          </motion.div>
          <motion.h1 className="text-3xl font-serif font-bold mb-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Thank You!
          </motion.h1>
          <motion.p className="text-muted-foreground mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Thank you for contacting us. We will get back to you shortly.
          </motion.p>
          <Button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}>
            Send Another Message
          </Button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-2">Get In Touch</p>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">Contact Us</h1>
          <p className="text-muted-foreground">We'd love to hear from you. Reach out for inquiries, appointments, or bespoke requests.</p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {[
            { icon: Building2, title: "Business", text: "Aurum Watches" },
            { icon: MapPin, title: "Location", text: "Coimbatore, Tamil Nadu, India" },
            {
              icon: Mail,
              title: "Email",
              text: "aurum@gmail.com",
              href: "mailto:aurum@gmail.com",
            },
            {
              icon: Phone,
              title: "Phone",
              text: "+91 9360456670",
              href: "tel:+919360456670",
            },
          ].map((info) => (
            <div key={info.title} className="glass rounded-xl p-5 flex gap-3 items-start">
              <info.icon className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-serif font-semibold text-sm mb-0.5">{info.title}</h3>
                {info.href ? (
                  <a href={info.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                    {info.text}
                  </a>
                ) : (
                  <p className="text-muted-foreground text-sm">{info.text}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass border-border/50 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary via-primary/50 to-primary" />
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name" className="text-sm">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      className="mt-1 h-11 bg-secondary/50 border-border/50 focus:border-primary transition-colors"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      className="mt-1 h-11 bg-secondary/50 border-border/50 focus:border-primary transition-colors"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-sm">Message</Label>
                    <Textarea
                      id="message"
                      className="mt-1 min-h-[120px] bg-secondary/50 border-border/50 focus:border-primary transition-colors"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                    {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" size="lg" className="w-full gold-glow gap-2">
                      <Send className="h-4 w-4" /> Send Message
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Google Map Embed */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="glass rounded-xl overflow-hidden h-full min-h-[400px]">
              <iframe
                title="Aurum Watches - Coimbatore Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.40216807721!2d76.88554559453123!3d11.01455330000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f461b59%3A0x5d0b6bbd18711a04!2sCoimbatore%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
