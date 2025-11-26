import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BottomNav from "@/components/BottomNav";
import { CheckCircle, XCircle, Leaf } from "lucide-react";

interface Food {
  id: string;
  name: string;
  type: "allowed" | "prohibited";
  description: string;
  benefits?: string;
}

const foods: Food[] = [
  {
    id: "1",
    name: "Té Verde",
    type: "allowed",
    description: "Acelera el metabolismo y ayuda a quemar grasa",
    benefits: "Rico en antioxidantes, mejora la termogénesis",
  },
  {
    id: "2",
    name: "Jengibre",
    type: "allowed",
    description: "Antiinflamatorio natural y quemador de grasa",
    benefits: "Reduce la inflamación, mejora la digestión",
  },
  {
    id: "3",
    name: "Limón",
    type: "allowed",
    description: "Desintoxica el hígado y alcaliniza el cuerpo",
    benefits: "Alto en vitamina C, apoya la desintoxicación",
  },
  {
    id: "4",
    name: "Canela",
    type: "allowed",
    description: "Regula el azúcar en sangre y acelera el metabolismo",
    benefits: "Controla antojos, mejora sensibilidad a insulina",
  },
  {
    id: "5",
    name: "Azúcar Refinada",
    type: "prohibited",
    description: "Causa picos de insulina y almacenamiento de grasa",
    benefits: "Evitar completamente durante el protocolo",
  },
  {
    id: "6",
    name: "Harinas Blancas",
    type: "prohibited",
    description: "Se convierten rápidamente en azúcar en el cuerpo",
    benefits: "Reemplazar con harinas integrales o de almendra",
  },
  {
    id: "7",
    name: "Bebidas Gaseosas",
    type: "prohibited",
    description: "Alto contenido de azúcar y químicos artificiales",
    benefits: "Optar por agua con limón o infusiones",
  },
  {
    id: "8",
    name: "Alimentos Procesados",
    type: "prohibited",
    description: "Contienen grasas trans y conservantes dañinos",
    benefits: "Elegir alimentos frescos y naturales",
  },
];

const Nutrition = () => {
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  const allowedFoods = foods.filter((f) => f.type === "allowed");
  const prohibitedFoods = foods.filter((f) => f.type === "prohibited");

  const FoodCard = ({ food }: { food: Food }) => (
    <Card
      className="p-4 cursor-pointer hover:shadow-lg transition-all active:scale-98"
      onClick={() => setSelectedFood(food)}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
            food.type === "allowed"
              ? "bg-primary/10"
              : "bg-destructive/10"
          }`}
        >
          {food.type === "allowed" ? (
            <CheckCircle className="w-6 h-6 text-primary" />
          ) : (
            <XCircle className="w-6 h-6 text-destructive" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{food.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {food.description}
          </p>
        </div>
      </div>
    </Card>
  );

  return (
    <>
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="max-w-screen-sm mx-auto">
            <h1 className="text-2xl font-heading font-bold">
              Nutrición y Recetas
            </h1>
            <p className="text-primary-foreground/80 text-sm mt-1">
              Tu guía de alimentación natural
            </p>
          </div>
        </div>

        <div className="max-w-screen-sm mx-auto px-4 py-6 space-y-8">
          {/* Allowed Foods */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-heading font-bold text-foreground">
                Alimentos Permitidos
              </h2>
              <Badge className="bg-primary text-primary-foreground">
                {allowedFoods.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {allowedFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>

          {/* Prohibited Foods */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" />
              <h2 className="text-lg font-heading font-bold text-foreground">
                Alimentos a Evitar
              </h2>
              <Badge variant="destructive">{prohibitedFoods.length}</Badge>
            </div>
            <div className="space-y-3">
              {prohibitedFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>

          {/* Info Card */}
          <Card className="p-4 bg-secondary border-secondary">
            <p className="text-sm text-foreground text-center">
              💡 Para recetas detalladas, consulta los módulos "Guía Oficial" y
              "5 Tés Nocturnos"
            </p>
          </Card>
        </div>
      </div>

      {/* Food Detail Dialog */}
      <Dialog open={!!selectedFood} onOpenChange={() => setSelectedFood(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedFood?.type === "allowed" ? (
                <CheckCircle className="w-6 h-6 text-primary" />
              ) : (
                <XCircle className="w-6 h-6 text-destructive" />
              )}
              {selectedFood?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                Descripción
              </h4>
              <p className="text-foreground">{selectedFood?.description}</p>
            </div>
            {selectedFood?.benefits && (
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                  {selectedFood.type === "allowed" ? "Beneficios" : "Alternativa"}
                </h4>
                <p className="text-foreground">{selectedFood.benefits}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </>
  );
};

export default Nutrition;
