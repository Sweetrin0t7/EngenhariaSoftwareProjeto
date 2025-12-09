import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="bg-secondary border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/">
            <h1 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight">
              CARBORIDE
            </h1>
          </Link>
          <nav className="flex gap-4">
            <Link 
              to="/" 
              className={`transition-colors font-medium ${location.pathname === "/" ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Motoristas
            </Link>
            <Link 
              to="/request-ride" 
              className={`transition-colors font-medium ${location.pathname === "/request-ride" ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Solicitar Corrida
            </Link>
          </nav>
        </div>
        <Button className="font-semibold">
          Bem-vindo!
        </Button>
      </div>
    </header>
  );
};

export default Header;
