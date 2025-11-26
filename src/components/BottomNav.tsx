import { Home, BookOpen, User } from "lucide-react";
import { NavLink } from "./NavLink";

const BottomNav = () => {
  const navItems = [
    { to: "/home", icon: Home, label: "Hoy" },
    { to: "/modules", icon: BookOpen, label: "Módulos" },
    { to: "/profile", icon: User, label: "Perfil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-foreground border-t border-border z-50 safe-area-inset-bottom">
      <div className="max-w-screen-sm mx-auto flex items-center justify-around h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className="flex flex-col items-center justify-center flex-1 h-full text-background transition-colors"
            activeClassName="text-primary"
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
