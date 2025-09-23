import bcrypt from "bcryptjs";
import jwt    from "jsonwebtoken";
import User   from "../models/userModel.js";

export const register = (req, res) => {

  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "Todos os campos são obrigatórios" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  User.create(name, email, hashedPassword, role, (err, userId) => {

    if (err) {
      return res.status(500).json({ error: "Erro ao registrar usuário", details: err.message });
    }

    const token = jwt.sign(
      { id: userId, role }, 
      process.env.JWT_SECRET, 
      { expiresIn: "1h" }
    );

    res.status(201).json({ id: userId, name, email, role, token });
  });

};
