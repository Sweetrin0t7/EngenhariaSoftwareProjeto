import { criarCorrida } from "../api";

async function enviar() {
  const resultado = await criarCorrida({
    passenger_id: 1,
    driver_id: 2,
    origin: "Rua A",
    destination: "Centro",
    price: 50
  });

  console.log(resultado);
}
