import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getModuleById } from "@/lib/modules";
import { markModuleAsRead } from "@/lib/storage";
import { X, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Reader = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const module = id ? getModuleById(id) : null;

  useEffect(() => {
    if (!module) {
      navigate("/modules");
    }
  }, [module, navigate]);

  const handleMarkAsRead = () => {
    if (id) {
      markModuleAsRead(id);
      toast({
        title: "¡Módulo completado!",
        description: "Has marcado este módulo como leído",
      });
    }
  };

  if (!module) return null;

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Fixed Header */}
      <div className="bg-primary text-primary-foreground p-4 shadow-lg flex items-center justify-between flex-shrink-0 z-10">
        <h1 className="text-lg font-heading font-bold flex-1 pr-4 line-clamp-1">
          {module.title}
        </h1>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => navigate("/modules")}
          className="flex-shrink-0 text-primary-foreground hover:bg-primary-foreground/20"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 relative bg-muted overflow-hidden">
        <iframe
          src={module.pdfUrl}
          className="absolute inset-0 w-full h-full border-none"
          title={module.title}
          loading="lazy"
        />
      </div>

      {/* Fixed Bottom Bar */}
      <div className="bg-background border-t border-border p-4 shadow-lg flex-shrink-0">
        <div className="max-w-screen-sm mx-auto">
          <Button
            onClick={handleMarkAsRead}
            className="w-full h-12 text-base"
            size="lg"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Marcar como Leído
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Reader;
