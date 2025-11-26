import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { saveUserData } from "@/lib/storage";
import { Leaf, Sparkles, ArrowRight } from "lucide-react";

const Welcome = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Usuaria");
  const [userSegment, setUserSegment] = useState("");

  useEffect(() => {
    // Parse URL parameters
    const email = searchParams.get("email") || "";
    const plan = searchParams.get("plan") || "completo";
    const segment = searchParams.get("segment") || "";

    if (email) {
      // Extract name from email
      const name = email.split("@")[0];
      const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
      setUserName(formattedName);

      // Save to localStorage
      saveUserData({
        userEmail: email,
        userPlan: plan,
        userSegment: segment,
        userName: formattedName,
      });
    }

    setUserSegment(segment);
  }, [searchParams]);

  const handleActivateApp = () => {
    // Trigger PWA install prompt
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        navigate("/home");
      });
    } else {
      navigate("/home");
    }
  };

  const segmentMessages: Record<string, string> = {
    perder_10kg: "Tu Protocolo para Perder 10kg",
    menopausia: "Tu Protocolo para la Menopausia",
    retencion_liquidos: "Tu Protocolo Anti-Retención",
    default: "Tu Protocolo Personalizado",
  };

  const segmentMessage = segmentMessages[userSegment] || segmentMessages.default;

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-background flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6 animate-fade-in-up">
        {/* Logo/Icon */}
        <div className="flex justify-center">
          <div className="bg-primary rounded-full p-6 shadow-lg">
            <Leaf className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>

        {/* Welcome Card */}
        <Card className="p-8 text-center space-y-6 shadow-xl">
          <div className="space-y-2">
            <h1 className="text-3xl font-heading font-bold text-foreground">
              ¡Bienvenida, {userName}!
            </h1>
            <div className="flex items-center justify-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" />
              <p className="text-lg font-semibold">{segmentMessage}</p>
            </div>
          </div>

          <div className="bg-secondary rounded-lg p-4 space-y-2">
            <p className="text-foreground font-medium">
              Tu clínica de salud natural está lista 🌿
            </p>
            <p className="text-sm text-muted-foreground">
              Acceso inmediato a tu protocolo completo + 9 guías exclusivas
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-4">
            <Button
              onClick={handleActivateApp}
              size="lg"
              className="w-full text-lg h-14 shadow-lg"
            >
              ¡ACTIVAR MI APP AHORA!
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              onClick={() => navigate("/home")}
              variant="outline"
              size="lg"
              className="w-full"
            >
              Ir al Inicio
            </Button>
          </div>
        </Card>

        {/* Trust Badge */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            ✓ 100% Natural • ✓ Sin Inyecciones • ✓ Resultados Comprobados
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
