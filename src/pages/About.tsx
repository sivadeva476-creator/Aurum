import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, Globe, Smartphone, Bot, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import aboutImage from "@/assets/about-healthcare.jpg";

const About = () => {
  const { t } = useLanguage();

  const futureItems = [
    { icon: <Bot className="h-8 w-8" />, title: t("AI Health Chatbot", "AI உடல்நலம் சாட்பாட்"), desc: t("An intelligent chatbot that answers patient questions about diseases in simple language.", "நோய்களைப் பற்றிய நோயாளி கேள்விகளுக்கு எளிய மொழியில் பதிலளிக்கும் AI சாட்பாட்.") },
    { icon: <Globe className="h-8 w-8" />, title: t("More Languages", "மேலும் மொழிகள்"), desc: t("Support for Hindi, Telugu, Kannada, Malayalam, and more regional languages.", "ஹிந்தி, தெலுங்கு, கன்னடம், மலையாளம் மற்றும் பிற மொழிகள் சேர்க்கப்படும்.") },
    { icon: <Smartphone className="h-8 w-8" />, title: t("Mobile App", "மொபைல் ஆப்"), desc: t("A dedicated mobile application for doctors and patients with offline access.", "ஆஃப்லைன் அணுகலுடன் மருத்துவர்கள் மற்றும் நோயாளிகளுக்கான மொபைல் ஆப்.") },
  ];

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Hero Image */}
        <motion.div className="rounded-xl overflow-hidden mb-10 shadow-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <img src={aboutImage} alt="Healthcare team" className="w-full h-48 md:h-64 object-cover" />
        </motion.div>

        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Stethoscope className="h-14 w-14 mx-auto mb-4 text-primary" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("About This Portal", "இந்தத் தளத்தைப் பற்றி")}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("We believe every patient deserves to understand their health condition in simple, clear language — no medical jargon, no confusion.", "ஒவ்வொரு நோயாளியும் தங்கள் உடல்நிலையை எளிமையான, தெளிவான மொழியில் புரிந்துகொள்ள தகுதியானவர்கள் — மருத்துவ கலைச்சொற்கள் இல்லை, குழப்பம் இல்லை.")}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          <Card className="mb-8 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2"><BookOpen className="h-6 w-6 text-primary" />{t("Our Mission", "எங்கள் நோக்கம்")}</h2>
              <p className="text-lg leading-relaxed mb-4">{t("Doctors often struggle to explain complex diseases in simple words during busy consultations. This portal provides ready-made, patient-friendly explanations in multiple languages that doctors can share with their patients — saving time and improving understanding.", "பரபரப்பான ஆலோசனையின் போது சிக்கலான நோய்களை எளிய வார்த்தைகளில் விளக்குவது மருத்துவர்களுக்கு கடினமாக இருக்கும். இந்தத் தளம் பல மொழிகளில் நோயாளிகளுக்கு ஏற்ற தயாராக உள்ள விளக்கங்களை வழங்குகிறது — நேரத்தை மிச்சப்படுத்தி புரிதலை மேம்படுத்துகிறது.")}</p>
              <p className="text-lg leading-relaxed">{t("Currently, we cover 9 common diseases in English and Tamil. Our content is written in simple, spoken-style language that even non-medical people can understand easily.", "தற்போது, 9 பொதுவான நோய்களை ஆங்கிலம் மற்றும் தமிழில் வழங்குகிறோம். எங்கள் உள்ளடக்கம் மருத்துவம் தெரியாதவர்களும் எளிதாக புரிந்துகொள்ளும் வகையில் எளிய, பேச்சு நடையில் எழுதப்பட்டுள்ளது.")}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.h2 className="text-2xl font-bold mb-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          {t("Future Scope", "எதிர்கால திட்டங்கள்")}
        </motion.h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {futureItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.03 }}
            >
              <Card className="text-center h-full overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-primary/60 to-accent/60" />
                <CardContent className="pt-6">
                  <motion.div className="text-primary mx-auto mb-3" whileHover={{ rotate: 12, scale: 1.15 }} transition={{ type: "spring", stiffness: 300 }}>
                    {item.icon}
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
