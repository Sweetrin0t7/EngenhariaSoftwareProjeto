import Driver from "../models/driverModel.js";

export const getAvailableDrivers = (req, res) => {
  Driver.findAvailable((err, rows) => {
    if (err) {
      console.error("Erro ao buscar motoristas:", err.message);
      return res.status(500).json({ error: "Erro interno no servidor" });
    }

    res.status(200).json(rows || []);
  });
};

export const getPendingRides = (req, res) => {
  const { driver_id } = req.params;

  Driver.getPendingRides(driver_id, (err, rows) => {
    if (err) {
      console.error("Erro ao buscar corridas pendentes:", err.message);
      return res.status(500).json({ error: "Erro ao buscar corridas" });
    }

    // Critério de aceite: Retorno vazio [] com status 200 se não houver pedidos
    res.status(200).json(rows || []);
  });
};