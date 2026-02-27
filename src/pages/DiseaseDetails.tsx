import { useParams, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { diseases } from "@/data/diseases";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft, Volume2, VolumeX, Droplets, Heart, Bean, HeartPulse, Wind,
  AlertTriangle, ShieldCheck, Stethoscope, Video, Zap, Bug, Activity, Shield,
} from "lucide-react";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

import diabetesImg from "@/assets/disease-diabetes.jpg";
import bpImg from "@/assets/disease-blood-pressure.jpg";
import kidneyImg from "@/assets/disease-kidney-stone.jpg";
import heartImg from "@/assets/disease-heart-attack.jpg";
import asthmaImg from "@/assets/disease-asthma.jpg";
import thyroidImg from "@/assets/disease-thyroid.jpg";
import dengueImg from "@/assets/disease-dengue.jpg";
import cholesterolImg from "@/assets/disease-cholesterol.jpg";
import tbImg from "@/assets/disease-tuberculosis.jpg";

const iconMap: Record<string, React.ReactNode> = {
  Droplets: <Droplets className="h-12 w-12" />,
  Heart: <Heart className="h-12 w-12" />,
  Bean: <Bean className="h-12 w-12" />,
  HeartPulse: <HeartPulse className="h-12 w-12" />,
  Wind: <Wind className="h-12 w-12" />,
  Zap: <Zap className="h-12 w-12" />,
  Bug: <Bug className="h-12 w-12" />,
  Activity: <Activity className="h-12 w-12" />,
  Shield: <Shield className="h-12 w-12" />,
};

const diseaseImageMap: Record<string, string> = {
  diabetes: diabetesImg,
  "blood-pressure": bpImg,
  "kidney-stone": kidneyImg,
  "heart-attack": heartImg,
  asthma: asthmaImg,
  thyroid: thyroidImg,
  dengue: dengueImg,
  cholesterol: cholesterolImg,
  tuberculosis: tbImg,
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const DiseaseDetails = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const disease = diseases.find((d) => d.id === id);

  if (!disease) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">{t("Disease not found", "நோய் கிடைக்கவில்லை")}</h1>
          <Link to="/"><Button><ArrowLeft className="mr-2 h-4 w-4" />{t("Go Home", "முகப்பு")}</Button></Link>
        </div>
      </PageTransition>
    );
  }

  const speakText = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = [
      disease.name[language], disease.explanation[language],
      t("Causes:", "காரணங்கள்:"), ...disease.causes[language],
      t("Symptoms:", "அறிகுறிகள்:"), ...disease.symptoms[language],
      t("Prevention:", "தடுப்பு முறைகள்:"), ...disease.prevention[language],
      t("When to see a doctor:", "மருத்துவரை எப்போது பார்க்க வேண்டும்:"), disease.whenToSeeDoctor[language],
    ].join(". ");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "en" ? "en-US" : "ta-IN";
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back + Title */}
        <motion.div className="mb-8" custom={0} variants={sectionVariants} initial="hidden" animate="visible">
          <Link to="/"><Button variant="ghost" className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" />{t("Back to Diseases", "நோய் பட்டியலுக்கு")}</Button></Link>
          <div className="flex items-center gap-4 mb-4">
            <motion.div className="text-primary" animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
              {iconMap[disease.icon]}
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold">{disease.name[language]}</h1>
          </div>
          <Button onClick={speakText} variant={isSpeaking ? "destructive" : "secondary"} size="lg">
            {isSpeaking ? <VolumeX className="mr-2 h-5 w-5" /> : <Volume2 className="mr-2 h-5 w-5" />}
            {isSpeaking ? t("Stop Reading", "படிப்பதை நிறுத்து") : t("Read Aloud", "சத்தமாக படி")}
          </Button>
        </motion.div>

        {/* Explanation */}
        <motion.div custom={1} variants={sectionVariants} initial="hidden" animate="visible">
          <Card className="mb-6 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><Stethoscope className="h-5 w-5 text-primary" />{t("What is it?", "இது என்ன?")}</h2>
              <p className="text-lg leading-relaxed">{disease.explanation[language]}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Disease Image */}
        <motion.div custom={2} variants={sectionVariants} initial="hidden" animate="visible">
          <Card className="mb-6 overflow-hidden">
            <div className="rounded-lg overflow-hidden">
              <img
                src={diseaseImageMap[disease.image]}
                alt={disease.name[language]}
                className="w-full h-48 md:h-72 object-cover"
              />
            </div>
          </Card>
        </motion.div>

        {/* Causes + Symptoms */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <motion.div custom={3} variants={sectionVariants} initial="hidden" animate="visible">
            <Card className="h-full overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-destructive to-destructive/40" />
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" />{t("Causes", "காரணங்கள்")}</h2>
                <ul className="space-y-2">
                  {disease.causes[language].map((c, i) => (
                    <motion.li key={i} className="flex items-start gap-2" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }}>
                      <span className="text-destructive mt-1.5 text-xs">●</span><span>{c}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={4} variants={sectionVariants} initial="hidden" animate="visible">
            <Card className="h-full overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary to-primary/40" />
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><Stethoscope className="h-5 w-5 text-primary" />{t("Symptoms", "அறிகுறிகள்")}</h2>
                <ul className="space-y-2">
                  {disease.symptoms[language].map((s, i) => (
                    <motion.li key={i} className="flex items-start gap-2" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }}>
                      <span className="text-primary mt-1.5 text-xs">●</span><span>{s}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Prevention */}
        <motion.div custom={5} variants={sectionVariants} initial="hidden" animate="visible">
          <Card className="mb-6 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-accent to-accent/40" />
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-accent" />{t("Prevention Tips", "தடுப்பு குறிப்புகள்")}</h2>
              <ul className="space-y-2">
                {disease.prevention[language].map((p, i) => (
                  <motion.li key={i} className="flex items-start gap-2" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }}>
                    <span className="text-accent mt-1.5 text-xs">●</span><span>{p}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* When to See Doctor */}
        <motion.div custom={6} variants={sectionVariants} initial="hidden" animate="visible">
          <Card className="mb-6 border-destructive/30 bg-destructive/5 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-destructive via-destructive/60 to-destructive/20" />
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2 text-destructive"><AlertTriangle className="h-5 w-5" />{t("When to See a Doctor", "மருத்துவரை எப்போது பார்க்க வேண்டும்")}</h2>
              <p className="text-lg">{disease.whenToSeeDoctor[language]}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Video */}
        <motion.div custom={7} variants={sectionVariants} initial="hidden" animate="visible">
          <Card className="mb-6 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><Video className="h-5 w-5 text-primary" />{t("Watch Explainer Video", "விளக்க வீடியோ பாருங்கள்")}</h2>
              <div className="bg-gradient-to-br from-secondary to-accent/10 rounded-lg flex items-center justify-center h-48 md:h-72">
                <motion.div className="text-center text-muted-foreground" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
                  <Video className="h-12 w-12 mx-auto mb-2 text-primary" />
                  <p>{t("Video coming soon", "வீடியோ விரைவில் வரும்")}</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default DiseaseDetails;
