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