import DriverCard from "./DriverCard";
import { toast } from "@/hooks/use-toast";

const mockDrivers = [
  { id: 1, name: "Fulano", rating: 5, distance: "A 5 minutos de você" },
  { id: 2, name: "Fulano", rating: 5, distance: "A 5 minutos de você" },
  { id: 3, name: "Fulano", rating: 5, distance: "A 5 minutos de você" },
  { id: 4, name: "Fulano", rating: 5, distance: "A 5 minutos de você" },
];

const DriverList = () => {
  const handleRequestRide = (driverName: string) => {
    toast({
      title: "Corrida solicitada!",
      description: `Você solicitou uma corrida com ${driverName}.`,
    });
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-primary">
          Busca de Corrida
        </h2>
        <p className="text-foreground font-semibold mt-1">
          Motoristas Disponíveis
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        {mockDrivers.map((driver, index) => (
          <div 
            key={driver.id} 
            style={{ animationDelay: `${index * 100}ms` }}
            className="opacity-0 animate-fade-in"
          >
            <DriverCard
              name={driver.name}
              rating={driver.rating}
              distance={driver.distance}
              onRequestRide={() => handleRequestRide(driver.name)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default DriverList;
