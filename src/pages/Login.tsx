import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { saveUserData, getUserData } from "@/lib/storage";
import { Leaf, Mail, Share, Menu, PlusSquare, Smartphone, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple validation
    if (!validateEmail(email)) {
      toast({
        title: "Email inválido",
        description: "Por favor, ingresa un email válido",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    // Extract name from email
    const name = email.split("@")[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

    // Save to localStorage (fake login - no backend check)
    saveUserData({
      userEmail: email,
      userPlan: "completo",
      userSegment: "",
      userName: formattedName,
    });

    toast({
      title: "¡Acceso concedido!",
      description: "Bienvenida de vuelta a tu protocolo",
    });

    setTimeout(() => {
      navigate("/home");
    }, 500);
  };

  // Check if user already has data
  const existingUser = getUserData();
  if (existingUser) {
    navigate("/home");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 to-background flex flex-col items-center justify-center p-4 md:p-6">
      <div className="max-w-md w-full space-y-8 animate-fade-in-up">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-primary/10 rounded-full p-4 shadow-sm backdrop-blur-sm">
            <Leaf className="w-10 h-10 text-primary" />
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-heading font-bold text-foreground">
              Mounjaro Casero
            </h1>
            <p className="text-sm text-muted-foreground">
              Tu espacio seguro de transformación
            </p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-6 md:p-8 space-y-6 shadow-xl border-primary/10 bg-card/80 backdrop-blur-sm">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">
              Ingresar a mi cuenta
            </h2>
            <p className="text-sm text-muted-foreground">
              Usa el email con el que realizaste tu compra
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" />
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-background/50 border-input/50 focus:border-primary transition-colors"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
              disabled={isLoading}
            >
              {isLoading ? "Verificando..." : "Acceder al Protocolo"}
              {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </form>
        </Card>

        {/* PWA Installation Tutorial */}
        <div className="space-y-4 pt-4">
          <div className="text-center space-y-1">
            <h3 className="text-sm font-medium text-foreground">
              ¿Quieres instalar la App?
            </h3>
            <p className="text-xs text-muted-foreground">
              Accede más rápido desde tu pantalla de inicio
            </p>
          </div>

          <Card className="p-1 overflow-hidden bg-muted/30 border-none shadow-inner">
            <Tabs defaultValue="iphone" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-transparent">
                <TabsTrigger
                  value="iphone"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md transition-all"
                >
                  iPhone (iOS)
                </TabsTrigger>
                <TabsTrigger
                  value="android"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md transition-all"
                >
                  Android
                </TabsTrigger>
              </TabsList>

              <div className="p-4 bg-background/50 rounded-b-lg mt-1">
                <TabsContent value="iphone" className="mt-0 space-y-4 animate-in fade-in-50 slide-in-from-bottom-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg shrink-0">
                      <Share className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Paso 1</p>
                      <p className="text-xs text-muted-foreground">
                        Toca el botón <span className="font-semibold text-foreground">Compartir</span> en la barra inferior de Safari.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg shrink-0">
                      <PlusSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Paso 2</p>
                      <p className="text-xs text-muted-foreground">
                        Busca y selecciona <span className="font-semibold text-foreground">"Agregar a Inicio"</span>.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="android" className="mt-0 space-y-4 animate-in fade-in-50 slide-in-from-bottom-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg shrink-0">
                      <Menu className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Paso 1</p>
                      <p className="text-xs text-muted-foreground">
                        Toca los <span className="font-semibold text-foreground">3 puntos</span> en la esquina superior derecha de Chrome.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg shrink-0">
                      <Smartphone className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Paso 2</p>
                      <p className="text-xs text-muted-foreground">
                        Selecciona <span className="font-semibold text-foreground">"Instalar aplicación"</span> o "Agregar a pantalla principal".
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-xs text-muted-foreground/60">
            Tu información está encriptada y segura 🔒
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
