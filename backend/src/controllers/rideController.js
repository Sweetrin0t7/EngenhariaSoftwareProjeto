import Ride from "../models/rideModel.js";

export const confirmRide = (req, res) => {
  const { ride_id } = req.params;
  const { action } = req.body;

  if (action !== "ACCEPT" && action !== "REJECT") {
    return res.status(400).json({ 
      error: "Ação inválida. Use 'ACCEPT' ou 'REJECT'." 
    });
  }

  const statusMap = {
    "ACCEPT": "accepted",
    "REJECT": "canceled"
  };

  const newStatus = statusMap[action];

  Ride.updateStatus(ride_id, newStatus, (err, changes) => {
    if (err) {
      console.error("Erro ao atualizar corrida:", err.message);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }

    if (changes === 0) {
      return res.status(404).json({ error: "Corrida não encontrada" });
    }

    res.status(204).send();
  });
};

export const finishRide = (req, res) => {
  const { ride_id } = req.params;

  Ride.updateStatus(ride_id, "finished", (err, changes) => {
    if (err) {
      console.error("Erro ao finalizar corrida:", err.message);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }

    if (changes === 0) {
      return res.status(404).json({ error: "Corrida não encontrada" });
    }

    res.status(204).send();
  });
};