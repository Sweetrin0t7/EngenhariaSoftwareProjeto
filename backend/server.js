import dotenv from "dotenv";

dotenv.config();

import express    from "express"                   ;
import authRoutes from "./src/routes/authRoutes.js";
import driverRoutes from "./src/routes/driverRoutes.js";
import rideRoutes from "./src/routes/rideRoutes.js";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/rides", rideRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API CarboRide rodando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
