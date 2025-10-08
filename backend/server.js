import dotenv from "dotenv";

dotenv.config();

import express    from "express"                   ;
import authRoutes from "./src/routes/authRoutes.js";

const app = express();
app.use(express.json());

// rotas
app.use("/auth", authRoutes);

// rota teste
app.get("/", (req, res) => {
  res.json({ message: "API CarboRide rodando 🚗💨" });
});

// porta
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
