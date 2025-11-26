import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface CelebrationOverlayProps {
  show: boolean;
  onComplete: () => void;
}

const CelebrationOverlay = ({ show, onComplete }: CelebrationOverlayProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in-up">
      <div className="bg-primary rounded-3xl p-12 shadow-2xl animate-celebration">
        <Sparkles className="w-24 h-24 text-primary-foreground mx-auto mb-4" strokeWidth={2} />
        <h2 className="text-3xl font-heading font-bold text-primary-foreground text-center">
          ¡Excelente!
        </h2>
        <p className="text-primary-foreground/90 text-center mt-2 text-lg">
          Tu cuerpo está quemando grasa 🔥
        </p>
      </div>
    </div>
  );
};

export default CelebrationOverlay;
