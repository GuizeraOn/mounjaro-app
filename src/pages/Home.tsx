import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getUserData,
  isTodayDoseComplete,
  markDoseComplete,
  calculateStreak,
  getDoseHistory,
} from "@/lib/storage";
import { modules } from "@/lib/modules";
import BottomNav from "@/components/BottomNav";
import CelebrationOverlay from "@/components/CelebrationOverlay";
import WaterTracker from "@/components/WaterTracker";
import EmotionDiary from "@/components/EmotionDiary";
import { CheckCircle2, Flame, BookOpen, Sparkles } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(getUserData());
  const [isDoseComplete, setIsDoseComplete] = useState(isTodayDoseComplete());
  const [streak, setStreak] = useState(calculateStreak());
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    // Redirect to login if no user data
    if (!userData) {
      navigate("/login");
    }
  }, [userData, navigate]);

  const handleDoseComplete = () => {
    if (!isDoseComplete) {
      markDoseComplete();
      setIsDoseComplete(true);
      setStreak(calculateStreak());
      setShowCelebration(true);
    }
  };

  const segmentTips: Record<string, string> = {
    perder_10kg: "💡 Tip del día: Toma tu dosis 30 minutos antes del desayuno para maximizar la quema de grasa",
    menopausia: "💡 Tip del día: Este protocolo ayuda a equilibrar tus hormonas naturalmente durante la menopausia",
    retencion_liquidos: "💡 Tip del día: Complementa con 2L de agua al día para eliminar la retención de líquidos",
    default: "💡 Tip del día: La consistencia es la clave del éxito. ¡Un día a la vez!",
  };

  const tipMessage = userData?.userSegment
    ? segmentTips[userData.userSegment] || segmentTips.default
    : segmentTips.default;

  const totalDoses = getDoseHistory().filter(d => d.completed).length;

  if (!userData) return null;

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="max-w-screen-sm mx-auto">
            <h1 className="text-2xl font-heading font-bold">
              Hola, {userData.userName}
            </h1>
            <p className="text-primary-foreground/80 text-sm">
              {new Date().toLocaleDateString("es-ES", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
          </div>
        </div>

        <div className="max-w-screen-sm mx-auto px-4 space-y-6 -mt-4">
          {/* Hero Card - Dose Tracker */}
          <Card
            className={`p-6 shadow-xl border-2 transition-all ${isDoseComplete
              ? "bg-success border-success-foreground"
              : "bg-card border-primary"
              }`}
          >
            <div className="text-center space-y-4">
              <h2 className="text-xl font-heading font-bold text-foreground">
                TU PROGRESO HOY
              </h2>

              {isDoseComplete ? (
                <div className="space-y-3 animate-fade-in-up">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
                  <p className="text-lg font-semibold text-foreground">
                    ¡Dosis Completada! 🌿
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Tu cuerpo está quemando grasa. Sigue así 🔥
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-20 h-20 rounded-full border-4 border-primary/20 bg-primary/10 flex items-center justify-center mx-auto">
                    <Sparkles className="w-10 h-10 text-primary" />
                  </div>
                  <Button
                    size="lg"
                    onClick={handleDoseComplete}
                    className="w-full h-16 text-xl font-heading shadow-lg"
                  >
                    ¡YA TOMÉ MI DOSIS! ✅
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Marca cuando hayas tomado tu protocolo del día
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Streak Card */}
          <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mi Racha</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-heading font-bold text-accent">
                    {streak}
                  </p>
                  <span className="text-lg text-muted-foreground">días</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {totalDoses} dosis totales completadas
                </p>
              </div>
              <Flame className="w-16 h-16 text-accent animate-pulse-glow" />
            </div>
          </Card>

          {/* Daily Tip */}
          <Card className="p-4 bg-secondary border-secondary">
            <p className="text-sm text-foreground">{tipMessage}</p>
          </Card>

          {/* New Features Grid */}
          <div className="space-y-4">
            <WaterTracker />
            <EmotionDiary />
          </div>

          {/* Quick Access Modules */}
          <div className="space-y-3">
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Acceso Rápido
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {modules.slice(0, 4).map((module) => (
                <Card
                  key={module.id}
                  className="p-4 cursor-pointer hover:shadow-lg transition-all active:scale-95"
                  onClick={() => navigate(`/reader/${module.id}`)}
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-foreground line-clamp-2">
                      {module.title}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/modules")}
            >
              Ver Todos los Módulos
            </Button>
          </div>
        </div>
      </div>

      <CelebrationOverlay
        show={showCelebration}
        onComplete={() => setShowCelebration(false)}
      />
      <BottomNav />
    </>
  );
};

export default Home;
