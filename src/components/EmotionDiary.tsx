import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Smile, Meh, Frown, Zap, Battery, AlertCircle } from "lucide-react";
import { saveEmotionLog, EmotionLog } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOODS: { id: EmotionLog['mood']; icon: any; label: string; color: string }[] = [
    { id: 'happy', icon: Smile, label: 'Feliz', color: 'text-green-500 bg-green-50' },
    { id: 'neutral', icon: Meh, label: 'Normal', color: 'text-gray-500 bg-gray-50' },
    { id: 'sad', icon: Frown, label: 'Triste', color: 'text-blue-500 bg-blue-50' },
    { id: 'energetic', icon: Zap, label: 'Con Energía', color: 'text-yellow-500 bg-yellow-50' },
    { id: 'tired', icon: Battery, label: 'Cansada', color: 'text-orange-500 bg-orange-50' },
    { id: 'anxious', icon: AlertCircle, label: 'Ansiosa', color: 'text-purple-500 bg-purple-50' },
];

const EmotionDiary = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedMood, setSelectedMood] = useState<EmotionLog['mood'] | null>(null);
    const [note, setNote] = useState("");
    const { toast } = useToast();

    const handleSave = () => {
        if (!selectedMood) return;

        saveEmotionLog({
            mood: selectedMood,
            note,
        });

        toast({
            title: "Registro guardado 📝",
            description: "Tu estado de ánimo ha sido registrado.",
        });

        setIsOpen(false);
        setSelectedMood(null);
        setNote("");
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    className="w-full h-14 justify-between px-4 border-2 hover:border-primary/50 hover:bg-primary/5 group transition-all"
                >
                    <span className="font-medium text-muted-foreground group-hover:text-primary transition-colors">
                        ¿Cómo te sientes hoy?
                    </span>
                    <Smile className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-center text-xl font-heading">Diario de Bienestar</DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">
                            Selecciona tu estado actual
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                            {MOODS.map((mood) => (
                                <button
                                    key={mood.id}
                                    onClick={() => setSelectedMood(mood.id)}
                                    className={cn(
                                        "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                                        selectedMood === mood.id
                                            ? "border-primary bg-primary/5 scale-105"
                                            : "border-transparent hover:bg-secondary scale-100"
                                    )}
                                >
                                    <div className={cn("p-2 rounded-full", mood.color)}>
                                        <mood.icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-medium">{mood.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">
                            Notas adicionales (opcional)
                        </label>
                        <Textarea
                            placeholder="¿Notaste algún síntoma? ¿Tuviste antojos?"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="resize-none h-24"
                        />
                    </div>

                    <Button
                        className="w-full h-12 text-lg"
                        onClick={handleSave}
                        disabled={!selectedMood}
                    >
                        Guardar Registro
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default EmotionDiary;
