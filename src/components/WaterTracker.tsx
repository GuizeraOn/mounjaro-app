import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Plus, Minus } from "lucide-react";
import { getWaterIntake, updateWaterIntake } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";

const WaterTracker = () => {
    const [count, setCount] = useState(0);
    const { toast } = useToast();
    const GOAL = 8;

    useEffect(() => {
        setCount(getWaterIntake());
    }, []);

    const handleUpdate = (newCount: number) => {
        if (newCount < 0) return;
        setCount(newCount);
        updateWaterIntake(newCount);

        if (newCount === GOAL) {
            toast({
                title: "¡Objetivo cumplido! 💧",
                description: "Has alcanzado tu meta de hidratación diaria.",
            });
        }
    };

    const percentage = Math.min((count / GOAL) * 100, 100);

    return (
        <Card className="p-6 bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/50">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-full">
                        <Droplets className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                        <h3 className="font-heading font-bold text-foreground">Hidratación</h3>
                        <p className="text-xs text-muted-foreground">Meta: {GOAL} vasos</p>
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{count}</span>
                    <span className="text-sm text-muted-foreground">/{GOAL}</span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-3 w-full bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden mb-4">
                <div
                    className="h-full bg-blue-500 transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>

            <div className="flex gap-3">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleUpdate(count - 1)}
                    className="h-10 w-10 border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-blue-800 dark:hover:bg-blue-900/50"
                    disabled={count === 0}
                >
                    <Minus className="w-4 h-4" />
                </Button>
                <Button
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                    onClick={() => handleUpdate(count + 1)}
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Registrar Vaso
                </Button>
            </div>
        </Card>
    );
};

export default WaterTracker;
