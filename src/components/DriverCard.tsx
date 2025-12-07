import { User, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DriverCardProps {
  name: string;
  rating: number;
  distance: string;
  onRequestRide: () => void;
}

const DriverCard = ({ name, rating, distance, onRequestRide }: DriverCardProps) => {
  return (
    <div className="driver-card animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-full flex items-center justify-center">
          <User className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-primary truncate">{name}</h3>
          <div className="flex items-center gap-1.5 text-sm text-foreground">
            <span className="font-medium">Nota: {rating} ESTRELAS</span>
            <Star className="w-4 h-4 fill-star text-star" />
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">{distance}</p>
          <Button 
            onClick={onRequestRide}
            size="sm"
            className="mt-3 font-medium"
          >
            Solicitar Corrida
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DriverCard;
