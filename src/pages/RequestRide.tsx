import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Navigation, DollarSign, Car } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const RequestRide = () => {
  const navigate = useNavigate();

  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const [destination, setDestination] = useState<{ x: number; y: number } | null>(null);
  const [selectingOrigin, setSelectingOrigin] = useState(true);
  const [ridePrice, setRidePrice] = useState<number | null>(null);
  const [distance, setDistance] = useState<number | null>(null);

  const PRICE_PER_KM = 2.5;
  const BASE_FARE = 5.0;

  const calculateDistance = (
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): number => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    return pixelDistance * 0.05; // Convert to fake km
  };

  const calculatePrice = () => {
    if (origin && destination) {
      const dist = calculateDistance(origin.x, origin.y, destination.x, destination.y);
      setDistance(dist);
      const price = BASE_FARE + dist * PRICE_PER_KM;
      setRidePrice(price);
    }
  };

  useEffect(() => {
    if (origin && destination) {
      calculatePrice();
    }
  }, [origin, destination]);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (selectingOrigin) {
      setOrigin({ x, y });
      setSelectingOrigin(false);
      toast({
        title: "Origem definida!",
        description: "Agora clique no mapa para definir o destino.",
      });
    } else {
      setDestination({ x, y });
      toast({
        title: "Destino definido!",
        description: "O valor da corrida foi calculado.",
      });
    }
  };

  const handleReset = () => {
    setOrigin(null);
    setDestination(null);
    setRidePrice(null);
    setDistance(null);
    setSelectingOrigin(true);
  };

  const handleConfirmRide = () => {
    toast({
      title: "Corrida solicitada!",
      description: "Procurando motoristas disponíveis...",
    });
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          Solicitar Corrida
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div
                onClick={handleMapClick}
                className="h-[400px] lg:h-[500px] bg-gradient-to-br from-primary/10 via-secondary to-primary/5 relative cursor-crosshair select-none"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                    linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              >
                {/* Fake map elements */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Roads */}
                  <div className="absolute top-1/2 left-0 right-0 h-3 bg-muted-foreground/20 transform -translate-y-1/2" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-3 bg-muted-foreground/20" />
                  <div className="absolute top-0 bottom-0 right-1/4 w-2 bg-muted-foreground/15" />
                  <div className="absolute top-1/4 left-0 right-0 h-2 bg-muted-foreground/15" />
                  
                  {/* Buildings */}
                  <div className="absolute top-20 left-20 w-16 h-12 bg-muted rounded-sm opacity-60" />
                  <div className="absolute top-32 right-32 w-20 h-14 bg-muted rounded-sm opacity-50" />
                  <div className="absolute bottom-24 left-1/4 w-24 h-16 bg-muted rounded-sm opacity-40" />
                  <div className="absolute top-1/3 right-1/3 w-14 h-10 bg-muted rounded-sm opacity-50" />
                  
                  {/* Park area */}
                  <div className="absolute bottom-16 right-16 w-32 h-24 bg-primary/20 rounded-lg" />
                </div>

                {/* Origin marker */}
                {origin && (
                  <div
                    className="absolute w-6 h-6 transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{ left: origin.x, top: origin.y }}
                  >
                    <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                )}

                {/* Destination marker */}
                {destination && (
                  <div
                    className="absolute w-6 h-6 transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{ left: destination.x, top: destination.y }}
                  >
                    <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                )}

                {/* Route line */}
                {origin && destination && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
                    <line
                      x1={origin.x}
                      y1={origin.y}
                      x2={destination.x}
                      y2={destination.y}
                      stroke="hsl(var(--primary))"
                      strokeWidth="3"
                      strokeDasharray="8,4"
                    />
                  </svg>
                )}

                {/* Map label */}
                <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-md text-xs text-muted-foreground">
                  Mapa Interativo
                </div>
              </div>
            </Card>

            <p className="text-sm text-muted-foreground mt-2">
              {selectingOrigin
                ? "🟢 Clique no mapa para definir a ORIGEM"
                : origin && !destination
                ? "🔴 Clique no mapa para definir o DESTINO"
                : "✅ Origem e destino definidos"}
            </p>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" />
                  Detalhes da Corrida
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Origem</p>
                    <p className="text-sm font-medium text-foreground">
                      {origin ? "Ponto selecionado" : "Não definida"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Destino</p>
                    <p className="text-sm font-medium text-foreground">
                      {destination ? "Ponto selecionado" : "Não definido"}
                    </p>
                  </div>
                </div>

                {distance !== null && (
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <Car className="w-5 h-5 text-primary" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">Distância</p>
                      <p className="text-sm font-medium text-foreground">
                        {distance.toFixed(2)} km
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {ridePrice !== null && (
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2 text-primary">
                    <DollarSign className="w-5 h-5" />
                    Valor Estimado
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">
                    R$ {ridePrice.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Tarifa base: R$ {BASE_FARE.toFixed(2)} + R$ {PRICE_PER_KM.toFixed(2)}/km
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex-1"
                disabled={!origin && !destination}
              >
                Limpar
              </Button>
              <Button
                onClick={handleConfirmRide}
                className="flex-1"
                disabled={!origin || !destination}
              >
                Confirmar Corrida
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RequestRide;
