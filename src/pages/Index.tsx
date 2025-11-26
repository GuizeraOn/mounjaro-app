import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserData } from "@/lib/storage";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userData = getUserData();
    if (userData) {
      navigate("/home");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
};

export default Index;
