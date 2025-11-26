import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { modules } from "@/lib/modules";
import { isModuleRead } from "@/lib/storage";
import BottomNav from "@/components/BottomNav";
import { BookOpen, CheckCircle2, Crown } from "lucide-react";

const Modules = () => {
  const navigate = useNavigate();

  const coreModules = modules.filter((m) => m.category === "core");
  const bonusModules = modules.filter((m) => m.category === "bonus");

  const ModuleCard = ({ module }: { module: typeof modules[0] }) => {
    const isRead = isModuleRead(module.id);

    return (
      <Card
        className="p-4 cursor-pointer hover:shadow-xl transition-all active:scale-98"
        onClick={() => navigate(`/reader/${module.id}`)}
      >
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-heading font-bold text-foreground text-sm leading-tight">
                {module.title}
              </h3>
              {isRead && (
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {module.description}
            </p>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="max-w-screen-sm mx-auto">
            <h1 className="text-2xl font-heading font-bold">
              Mis Guías y Manuales
            </h1>
            <p className="text-primary-foreground/80 text-sm mt-1">
              Tu biblioteca completa de transformación
            </p>
          </div>
        </div>

        <div className="max-w-screen-sm mx-auto px-4 py-6 space-y-8">
          {/* Core Modules */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-heading font-bold text-foreground">
                Protocolo Principal
              </h2>
              <Badge className="bg-primary text-primary-foreground">
                Esencial
              </Badge>
            </div>
            <div className="space-y-3">
              {coreModules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>
          </div>

          {/* Bonus Modules */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-heading font-bold text-foreground">
                Bonos Exclusivos
              </h2>
            </div>
            <div className="space-y-3">
              {bonusModules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>
          </div>

          {/* Info Card */}
          <Card className="p-4 bg-secondary border-secondary">
            <p className="text-sm text-foreground text-center">
              💡 Todos los módulos están disponibles offline después de la
              primera apertura
            </p>
          </Card>
        </div>
      </div>
      <BottomNav />
    </>
  );
};

export default Modules;
