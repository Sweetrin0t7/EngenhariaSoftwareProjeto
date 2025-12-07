import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="bg-secondary border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight">
            CARBORIDE
          </h1>
          <nav>
            <a 
              href="#" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Voltar
            </a>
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
