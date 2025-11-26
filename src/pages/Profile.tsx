import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getUserData, getDoseHistory, calculateStreak } from "@/lib/storage";
import BottomNav from "@/components/BottomNav";
import { User, Mail, Award, Flame, Calendar, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const userData = getUserData();
  const navigate = useNavigate();

  if (!userData) {
    navigate("/login");
    return null;
  }

  const doseHistory = getDoseHistory();
  const totalDoses = doseHistory.filter((d) => d.completed).length;
  const currentStreak = calculateStreak();
  const startDate = doseHistory.length > 0 
    ? new Date(doseHistory[doseHistory.length - 1].date).toLocaleDateString("es-ES")
    : "Hoy";

  return (
    <>
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="max-w-screen-sm mx-auto text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-primary-foreground/20 border-4 border-primary-foreground/30 flex items-center justify-center mx-auto">
              <User className="w-10 h-10 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold">
                {userData.userName}
              </h1>
              <p className="text-primary-foreground/80 text-sm">
                {userData.userEmail}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-screen-sm mx-auto px-4 py-6 space-y-6">
          {/* User Info */}
          <Card className="p-4 space-y-3">
            <h2 className="font-heading font-bold text-foreground flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              Información de Cuenta
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium text-foreground">
                  {userData.userEmail}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Plan:</span>
                <span className="font-medium text-foreground capitalize">
                  {userData.userPlan}
                </span>
              </div>
              {userData.userSegment && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Objetivo:</span>
                  <span className="font-medium text-foreground">
                    {userData.userSegment.replace(/_/g, " ")}
                  </span>
                </div>
              )}
            </div>
          </Card>

          {/* Statistics */}
          <Card className="p-4 space-y-4">
            <h2 className="font-heading font-bold text-foreground flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              Mis Estadísticas
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent/10 rounded-lg p-4 text-center">
                <Flame className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-3xl font-heading font-bold text-accent">
                  {currentStreak}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Días de racha
                </p>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-3xl font-heading font-bold text-primary">
                  {totalDoses}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Dosis completadas
                </p>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground pt-2 border-t border-border">
              Comenzaste el {startDate}
            </div>
          </Card>

          {/* Security Section */}
          <Card className="p-4 space-y-3">
            <h2 className="font-heading font-bold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Protege tu Compra
            </h2>
            <p className="text-sm text-muted-foreground">
              Crea una contraseña para mayor seguridad y poder recuperar tu
              acceso desde cualquier dispositivo
            </p>
            <Button variant="outline" className="w-full" disabled>
              CREAR CONTRASEÑA (Próximamente)
            </Button>
          </Card>

          {/* Support */}
          <Card className="p-4 bg-secondary border-secondary text-center">
            <p className="text-sm text-foreground">
              ¿Necesitas ayuda? Contáctanos a{" "}
              <a
                href="mailto:soporte@mounjarocasero.com"
                className="text-primary font-semibold underline"
              >
                soporte@mounjarocasero.com
              </a>
            </p>
          </Card>
        </div>
      </div>
      <BottomNav />
    </>
  );
};

export default Profile;
