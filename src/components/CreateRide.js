import { useState } from "react";
import api from "../services/api";

export default function CreateRide() {
  const [ride, setRide] = useState({
    passenger_id: "",
    driver_id: "",
    origin: "",
    destination: "",
    price: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setRide({ ...ride, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const response = await api.post("/rides", ride);
      setMsg(response.data.message + " | ID: " + response.data.rideId);
    } catch (err) {
      if (err.response) {
        setMsg(err.response.data.message);
      } else {
        setMsg("Erro ao conectar com o servidor");
      }
    }
  };

  return (
    <div>
      <h2>Criar corrida</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="passenger_id"
          placeholder="ID do passageiro"
          onChange={handleChange}
        />
        <input
          type="number"
          name="driver_id"
          placeholder="ID do motorista"
          onChange={handleChange}
        />
        <input
          type="text"
          name="origin"
          placeholder="Origem"
          onChange={handleChange}
        />
        <input
          type="text"
          name="destination"
          placeholder="Destino"
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Preço"
          onChange={handleChange}
        />

        <button type="submit">Enviar corrida</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}
